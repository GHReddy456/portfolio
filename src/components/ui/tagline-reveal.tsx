import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TaglineRevealProps {
  lines: string[];
  eyebrow?: string;
  className?: string;
}

/**
 * Mandatory word-by-word scroll reveal section (B11).
 * Uses IntersectionObserver + requestAnimationFrame-throttled progress,
 * animating only opacity on the B7 weighted deceleration curve.
 */
export function TaglineReveal({ lines, eyebrow, className }: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const allWords = lines.map((line) => line.split(" "));
  const totalWords = allWords.reduce((acc, words) => acc + words.length, 0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setRevealedCount(totalWords);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [totalWords]);

  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let isVisible = false;

    const updateWords = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.72;
      let count = 0;

      for (let i = 0; i < totalWords; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          count = i + 1;
        }
      }
      setRevealedCount((prev) => (prev === count ? prev : count));
    };

    const scheduleUpdate = () => {
      if (!isVisible || rafId) return;
      rafId = requestAnimationFrame(updateWords);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          updateWords();
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );
    io.observe(container);

    // Also observe individual words for progressive IntersectionObserver activation
    const wordObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            scheduleUpdate();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -28% 0px", threshold: 0.1 }
    );

    wordRefs.current.forEach((el) => {
      if (el) wordObserver.observe(el);
    });

    const onScrollRaf = () => scheduleUpdate();
    window.addEventListener("scroll", onScrollRaf, { passive: true });
    window.addEventListener("resize", onScrollRaf, { passive: true });
    updateWords();

    return () => {
      io.disconnect();
      wordObserver.disconnect();
      window.removeEventListener("scroll", onScrollRaf);
      window.removeEventListener("resize", onScrollRaf);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, totalWords]);

  let runningIndex = 0;

  return (
    <section
      ref={containerRef}
      aria-label="Core engineering philosophy"
      className={cn(
        "relative mx-auto w-full max-w-[680px] px-4 py-20 sm:px-6 md:py-24",
        className
      )}
    >
      {eyebrow ? (
        <p className="caption-4 mb-4 uppercase tracking-widest text-[#A3A3A3]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="heading-3 sm:heading-2 flex flex-col gap-3">
        {allWords.map((words, lineIndex) => (
          <span key={lineIndex} className="block">
            {words.map((word, wordIndex) => {
              const idx = runningIndex++;
              const active = reducedMotion || idx < revealedCount;
              return (
                <span
                  key={`${lineIndex}-${wordIndex}`}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={cn(
                    "inline-block transition-opacity duration-500",
                    active ? "opacity-100 text-white" : "opacity-30 text-white"
                  )}
                >
                  {word}
                  {wordIndex < words.length - 1 ? "\u00A0" : ""}
                </span>
              );
            })}
          </span>
        ))}
      </h2>
    </section>
  );
}
