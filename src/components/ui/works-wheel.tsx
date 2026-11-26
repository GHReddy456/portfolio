"use client";

import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export interface WorksWheelItem {
  /** Project name. Shown beside the front card and in the index. */
  title: string;
  /** Cover art. Any src an <img> takes. */
  image: string;
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string;
}

export interface WorksWheelProps
  extends Omit<React.ComponentPropsWithoutRef<"section">, "children"> {
  items: WorksWheelItem[];
  /** Sits in the middle of the ring. */
  label?: string;
  /** Label on the card's hover affordance. */
  action?: string;
  /** External normalized scroll progress (0..1) when driven by a sticky scroll track. */
  scrollProgressRef?: React.MutableRefObject<number>;
  /** Called when selecting an item from the index while scroll-driven. */
  onJumpToIndex?: (index: number) => void;
}

const CARD_H = 0.38;
const CARD_MAX_W = 0.31;
const CARD_RATIO = 1.45;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 1.24;
const BOW = 1.82;
const TITLE = 0.112;
const INDEX = 0.038;
const CULL = 1.6;

const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Stage = { w: number; h: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Selected Works",
  action = "Inspect",
  scrollProgressRef,
  onJumpToIndex,
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);

  const turn = React.useRef(0);
  const target = React.useRef(0);
  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });

  const count = items.length;
  const last = Math.max(count - 1, 0);

  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const isNarrow = w > 0 && w < 640;
    const cardW = Math.min(
      h * CARD_H * CARD_RATIO,
      w * (isNarrow ? 0.54 : CARD_MAX_W)
    );
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * RING_R;
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.095, 1)
      : 1;
    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: Math.max(20, cardH * TITLE),
      index: Math.max(12, cardH * INDEX),
      isNarrow,
    };
  }, [stage, count]);

  React.useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    const { ringR, ringScale, drumR, bow } = metrics;

    const draw = () => {
      frame = requestAnimationFrame(draw);

      if (scrollProgressRef) {
        const p = clamp(scrollProgressRef.current, 0, 1);
        if (p <= 0.06) {
          target.current = p / 0.06;
        } else if (p <= 0.94) {
          target.current = 1 + ((p - 0.06) / 0.88) * last;
        } else {
          target.current = 1 + last;
        }
      }

      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : scrollProgressRef ? 0.22 : EASE);

      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m
          );
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? "0" : "1";
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);
      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, stage.h, count, last, reduced, scrollProgressRef]);

  const to = React.useCallback(
    (next: number) => {
      if (scrollProgressRef && onJumpToIndex) {
        const idx = clamp(Math.round(next - 1), 0, last);
        onJumpToIndex(idx);
        return;
      }
      target.current = clamp(next, 0, last + 1);
    },
    [last, onJumpToIndex, scrollProgressRef]
  );

  React.useEffect(() => {
    if (scrollProgressRef) return;
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      const next = target.current + event.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) event.preventDefault();
      to(next);
      window.clearTimeout(settling.current);
      settling.current = window.setTimeout(
        () => to(Math.round(target.current)),
        SETTLE
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settling.current);
    };
  }, [to, last, scrollProgressRef]);

  const drag = React.useRef<number | null>(null);
  const settling = React.useRef(0);

  return (
    <section
      aria-label={label}
      className={cn(
        "relative h-full min-h-[30rem] w-full overflow-hidden rounded-2xl border border-[#272727] bg-[#000000] text-white select-none",
        className
      )}
      {...props}
    >
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`works-wheel-${active}`}
        className={cn(
          "absolute inset-0 outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white",
          scrollProgressRef ? "cursor-default" : "cursor-grab touch-pan-x active:cursor-grabbing"
        )}
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={
          scrollProgressRef
            ? undefined
            : (event) => {
                drag.current = event.clientY;
                event.currentTarget.setPointerCapture(event.pointerId);
              }
        }
        onPointerMove={
          scrollProgressRef
            ? undefined
            : (event) => {
                if (drag.current === null) return;
                to(target.current + (drag.current - event.clientY) / DRAG_UNITS);
                drag.current = event.clientY;
              }
        }
        onPointerUp={
          scrollProgressRef
            ? undefined
            : () => {
                drag.current = null;
                if (target.current > 1) to(Math.round(target.current));
              }
        }
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            if (scrollProgressRef) onJumpToIndex?.(clamp(active + 1, 0, last));
            else to(Math.round(target.current) + 1);
          } else if (event.key === "ArrowUp") {
            if (scrollProgressRef) onJumpToIndex?.(clamp(active - 1, 0, last));
            else to(Math.round(target.current) - 1);
          } else return;
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
        >
          {items.map((item, i) => {
            const isInternal = Boolean(item.href?.startsWith("/"));
            const cardInner = (
              <span className="relative block size-full overflow-hidden rounded-xl border border-[#272727] bg-[#181818]">
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className="size-full object-cover"
                />
                {action && item.href ? (
                  <span className="caption-5 pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1 rounded-full border border-[#272727] bg-[#000000]/85 px-2.5 py-1 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={12} weight="regular" aria-hidden="true" />
                    <span>{action}</span>
                  </span>
                ) : null}
              </span>
            );

            const sharedStyle: React.CSSProperties = {
              width: metrics.cardW,
              height: metrics.cardH,
              marginLeft: -metrics.cardW / 2,
              marginTop: -metrics.cardH / 2,
            };

            if (item.href && isInternal) {
              return (
                <Link
                  key={item.title}
                  id={`works-wheel-${i}`}
                  role="option"
                  aria-selected={i === active}
                  to={item.href}
                  ref={(node) => {
                    cardRefs.current[i] = node;
                  }}
                  className="group absolute [backface-visibility:hidden]"
                  style={sharedStyle}
                >
                  {cardInner}
                </Link>
              );
            }

            if (item.href) {
              return (
                <a
                  key={item.title}
                  id={`works-wheel-${i}`}
                  role="option"
                  aria-selected={i === active}
                  href={item.href}
                  ref={(node) => {
                    cardRefs.current[i] = node;
                  }}
                  className="group absolute [backface-visibility:hidden]"
                  style={sharedStyle}
                >
                  {cardInner}
                </a>
              );
            }

            return (
              <div
                key={item.title}
                id={`works-wheel-${i}`}
                role="option"
                aria-selected={i === active}
                ref={(node) => {
                  cardRefs.current[i] = node;
                }}
                className="group absolute [backface-visibility:hidden]"
                style={sharedStyle}
              >
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>

      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center font-semibold tracking-tight text-white"
        style={{ fontSize: metrics.title }}
      >
        {label}
      </div>

      <div
        ref={titleRef}
        className="pointer-events-none absolute top-1/2 left-[4%] max-w-[26%] -translate-y-1/2 font-semibold tracking-tight text-white opacity-0 sm:left-[4%] sm:max-w-[24%]"
        style={{ fontSize: metrics.title }}
      >
        {items[active]?.title}
      </div>

      <ol
        className={cn(
          "absolute text-[#A3A3A3]",
          metrics.isNarrow
            ? "right-3 bottom-14 left-3 flex gap-1.5 overflow-x-auto pb-1"
            : "top-1/2 right-4 grid -translate-y-1/2 grid-cols-2 gap-x-4 gap-y-0.5 text-right leading-[1.35] sm:right-[2.5%]"
        )}
        style={{ fontSize: metrics.isNarrow ? 11 : Math.min(12, metrics.index) }}
      >
        {items.map((item, i) => (
          <li key={item.title} className={metrics.isNarrow ? "shrink-0" : undefined}>
            <button
              type="button"
              onClick={() => to(i + 1)}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded px-1.5 py-0.5 transition-colors outline-none focus-visible:outline-1 focus-visible:outline-white",
                metrics.isNarrow ? "border border-[#272727] bg-[#181818]/90" : undefined,
                i === active ? "font-semibold text-white" : "hover:text-white"
              )}
            >
              <span className="mr-1 font-mono text-[10px] text-[#737373]">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.title}
            </button>
          </li>
        ))}
      </ol>

      {scrollProgressRef ? (
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border border-[#272727] bg-[#181818]/90 px-3 py-1.5 backdrop-blur-sm sm:bottom-6 sm:left-6">
          <span className="caption-4 font-mono text-white">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <span className="caption-5 text-[#A3A3A3]">
            {active < last ? "Scroll for next project" : "Scroll to continue"}
          </span>
        </div>
      ) : null}
    </section>
  );
}

export default WorksWheel;
