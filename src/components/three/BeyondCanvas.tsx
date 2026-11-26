import { useEffect, useRef } from "react";
import LiveOrb, { WEBGL_COLORS } from "@/components/ui/live-orb";
import { cn } from "@/lib/utils";

export type HoveredSphere = "hardware" | "software" | null;

interface BeyondCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  hoveredSphere: HoveredSphere;
  onHoverSphere: (sphere: HoveredSphere) => void;
  onSelectSphere: (sphere: "hardware" | "software") => void;
  onSceneReady?: () => void;
  isMobile: boolean;
  reducedMotion: boolean;
}

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Three-Orb Scrollytelling Stage powered by LiveOrb:
 * - Purple Orb (#7C5CFF): Hardware ("I MAKE THINGS THAT EXIST.")
 * - White Orb (#F4F4F5): Software ("I BUILD THINGS THAT THINK.")
 * - Mixed WebGL Orb: Complete ("Two worlds. One mind.")
 */
export function BeyondCanvas({
  scrollProgressRef,
  hoveredSphere,
  onHoverSphere,
  onSelectSphere,
  onSceneReady,
  isMobile,
  reducedMotion,
}: BeyondCanvasProps) {
  const hwRef = useRef<HTMLButtonElement | null>(null);
  const swRef = useRef<HTMLButtonElement | null>(null);
  const mixedRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef<HoveredSphere>(hoveredSphere);
  hoveredRef.current = hoveredSphere;

  useEffect(() => {
    onSceneReady?.();
  }, [onSceneReady]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = requestAnimationFrame(update);
      const p = reducedMotion ? 0 : scrollProgressRef.current;

      // 0.00 -> 0.44: Dual orbs separate & approach
      // 0.44 -> 0.68: Hardware (Purple) & Software (White) converge into center
      // 0.56 -> 0.96: Mixed WebGL Orb ("Complete") blooms & scales inward
      const approach = smoothstep(0.08, 0.4, p);
      const converge = smoothstep(0.44, 0.68, p);
      const mixedIn = smoothstep(0.52, 0.72, p);
      const plunge = smoothstep(0.76, 0.98, p);

      const dualOpacity = 1 - smoothstep(0.5, 0.66, p);
      // Wide horizontal spacing keeps central typography unobstructed at resting pose
      const spreadX = isMobile ? 0 : lerp(36.5, 32.5, approach);
      const spreadY = isMobile ? lerp(30, 26, approach) : 0;

      // Never exceed CSS scale(1.0) so WebGL LiveOrb canvases stay native-DPR razor crisp
      const hwHoverScale = hoveredRef.current === "hardware" ? 1.06 : 1;
      const swHoverScale = hoveredRef.current === "software" ? 1.06 : 1;
      const dualScale = lerp(0.76, 0.88, approach) * lerp(1, 0.36, converge);

      if (hwRef.current) {
        const tx = lerp(-spreadX, 0, converge);
        const ty = lerp(-spreadY, 0, converge);
        hwRef.current.style.transform = `translate3d(${tx}vw, ${ty}vh, 0) scale(${dualScale * hwHoverScale})`;
        hwRef.current.style.opacity = String(dualOpacity);
        hwRef.current.style.pointerEvents = dualOpacity > 0.15 ? "auto" : "none";
      }

      if (swRef.current) {
        const tx = lerp(spreadX, 0, converge);
        const ty = lerp(spreadY, 0, converge);
        swRef.current.style.transform = `translate3d(${tx}vw, ${ty}vh, 0) scale(${dualScale * swHoverScale})`;
        swRef.current.style.opacity = String(dualOpacity);
        swRef.current.style.pointerEvents = dualOpacity > 0.15 ? "auto" : "none";
      }

      if (mixedRef.current) {
        // Mixed orb lives in a native 980px/560px container and scales <= 1.0 across plunge
        const mScale = lerp(0.2, 0.36, mixedIn) * lerp(1, 2.72, plunge);
        const mOpacity = mixedIn * (1 - smoothstep(0.92, 1.0, p));
        mixedRef.current.style.transform = `translate3d(0, 0, 0) scale(${mScale})`;
        mixedRef.current.style.opacity = String(mOpacity);
      }
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [isMobile, reducedMotion, scrollProgressRef]);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#000000]">
      {/* Subtle ambient pools aligned cleanly with widened orb centers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: isMobile
            ? "radial-gradient(46% 26% at 50% 22%, rgba(124, 92, 255, 0.15), transparent 72%), radial-gradient(46% 26% at 50% 78%, rgba(244, 244, 245, 0.08), transparent 72%)"
            : "radial-gradient(28% 42% at 14% 50%, rgba(124, 92, 255, 0.16), transparent 72%), radial-gradient(28% 42% at 86% 50%, rgba(244, 244, 245, 0.08), transparent 72%)",
        }}
      />

      {/* PURPLE ORB — HARDWARE */}
      <button
        ref={hwRef}
        type="button"
        onMouseEnter={() => onHoverSphere("hardware")}
        onMouseLeave={() => onHoverSphere(null)}
        onClick={() => onSelectSphere("hardware")}
        aria-label="Purple Hardware Orb. Open Hardware Universe."
        className="group absolute z-10 flex cursor-pointer flex-col items-center gap-4 outline-none"
      >
        <div
          className={cn(
            "relative flex items-center justify-center rounded-full transition-shadow duration-300",
            isMobile ? "h-40 w-40" : "h-[248px] w-[248px] lg:h-[268px] lg:w-[268px]"
          )}
        >
          <LiveOrb
            variant="custom"
            color="#7C5CFF"
            eyeColor="#FAFAFA"
            interactive={!reducedMotion}
            blink={!reducedMotion}
            className="h-full w-full"
          />
        </div>
        <span
          className={cn(
            "caption-4 font-mono uppercase tracking-[0.2em] transition-colors duration-300",
            hoveredSphere === "hardware" ? "text-white" : "text-[#A78BFA]"
          )}
        >
          Hardware · Purple
        </span>
      </button>

      {/* WHITE ORB — SOFTWARE */}
      <button
        ref={swRef}
        type="button"
        onMouseEnter={() => onHoverSphere("software")}
        onMouseLeave={() => onHoverSphere(null)}
        onClick={() => onSelectSphere("software")}
        aria-label="White Software Orb. Open Software Universe."
        className="group absolute z-10 flex cursor-pointer flex-col items-center gap-4 outline-none"
      >
        <div
          className={cn(
            "relative flex items-center justify-center rounded-full transition-shadow duration-300",
            isMobile ? "h-40 w-40" : "h-[248px] w-[248px] lg:h-[268px] lg:w-[268px]"
          )}
        >
          <LiveOrb
            variant="white"
            interactive={!reducedMotion}
            blink={!reducedMotion}
            className="h-full w-full"
          />
        </div>
        <span
          className={cn(
            "caption-4 font-mono uppercase tracking-[0.2em] transition-colors duration-300",
            hoveredSphere === "software" ? "text-white" : "text-[#D4D4D8]"
          )}
        >
          Software · White
        </span>
      </button>

      {/* MIXED WEBGL ORB — COMPLETE (HARDWARE + SOFTWARE UNIFIED) */}
      <div
        ref={mixedRef}
        style={{ opacity: 0 }}
        className="pointer-events-none absolute z-20 flex flex-col items-center gap-4"
      >
        <div
          className={cn(
            "relative flex items-center justify-center rounded-full",
            isMobile ? "h-[560px] w-[560px]" : "h-[820px] w-[820px] lg:h-[980px] lg:w-[980px]"
          )}
        >
          <LiveOrb
            variant="webgl"
            colors={WEBGL_COLORS}
            interactive={!reducedMotion}
            blink={!reducedMotion}
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
