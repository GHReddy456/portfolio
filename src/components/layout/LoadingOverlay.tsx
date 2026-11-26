import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface LoadingOverlayProps {
  ready: boolean;
}

export function LoadingOverlay({ ready }: LoadingOverlayProps) {
  const [progress, setProgress] = useState(18);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (ready) {
      setProgress(100);
      const timer = window.setTimeout(() => setDismissed(true), 420);
      return () => window.clearTimeout(timer);
    }

    const tick = window.setInterval(() => {
      setProgress((prev) => (prev < 88 ? prev + 14 : prev));
    }, 120);

    // Non-blocking safeguard so slow GPUs never trap the visitor
    const safeguard = window.setTimeout(() => {
      setProgress(100);
      setDismissed(true);
    }, 1400);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(safeguard);
    };
  }, [ready]);

  return (
    <AnimatePresence>
      {!dismissed ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading interactive portfolio environment"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#000000] px-6"
        >
          <div className="flex w-full max-w-xs flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="title-4 tracking-widest text-white">HARI.</span>
              <span className="caption-4 font-mono text-[#A3A3A3]">
                {progress}%
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#1F1F1F]">
              <div
                style={{
                  transform: `scaleX(${progress / 100})`,
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="h-full w-full origin-left bg-white transition-transform duration-300"
              />
            </div>
            <p className="caption-5 text-[#A3A3A3]">
              Preparing interactive 3D surfaces
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
