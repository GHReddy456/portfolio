"use client";

/**
 * Nexa: an interactive portfolio "design canvas" hero.
 *
 * A headline you can click and retype, an interactive gaze-tracking centerpiece
 * (character or LiveOrb), a design tool rail (select, hand, marquee, zoom, brush,
 * text, pen), a cursor-lit grid, and a one-tap accent colour that repaints it all.
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  LazyMotion,
  animate,
  domMax,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowCounterClockwise,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Cursor,
  Folder,
  Globe,
  Hand,
  List,
  MagnifyingGlassPlus,
  PaintBrush,
  PenNib,
  Selection,
  SidebarSimple,
  TextT,
  X,
} from "@phosphor-icons/react";
import LiveOrb, { type LiveOrbVariant, WEBGL_COLORS } from "@/components/ui/live-orb";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export interface NexaNavLink {
  label: string;
  href: string;
  current?: boolean;
}

export interface NexaAction {
  label: string;
  href: string;
}

export interface NexaBrand {
  mark: string;
  name: string;
  sup?: string;
  href?: string;
}

export type NexaStatIcon = "folder" | "calendar" | "globe";

export interface NexaStat {
  id: string;
  label: string;
  value: string;
  caption: string;
  icon?: NexaStatIcon;
}

export interface NexaTheme {
  id: string;
  label: string;
  accent: string;
  ink: string;
}

export interface NexaEye {
  id: string;
  box: [number, number, number, number];
  rest: [number, number];
  iris: number;
  outline: [number, number][];
}

export interface NexaCharacter {
  src: string;
  width: number;
  height: number;
  accentMaskSrc?: string;
  pupilSrc?: string;
  eyes?: NexaEye[];
  alt?: string;
}

export interface NexaGridOptions {
  cell?: number;
  line?: number;
  reach?: number;
  glow?: number;
  fade?: number;
}

export interface NexaGazeOptions {
  x?: number;
  y?: number;
  distance?: number;
  lag?: number;
  settle?: number;
  turn?: number;
  blinkEvery?: [number, number];
  blinkLength?: number;
}

export interface NexaBrushOptions {
  width?: number;
  life?: number;
  glow?: number;
}

export interface NexaFigureOptions {
  height?: number;
  widthCap?: number;
  centre?: number;
  cropped?: number;
  clearance?: number;
  tabletCap?: number;
  tabletCentre?: number;
  tabletClearance?: number;
  stackedMin?: number;
  stackedMax?: number;
}

export interface NexaProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  brand?: NexaBrand;
  navLinks?: NexaNavLink[];
  status?: NexaAction;
  title?: string;
  description?: string;
  disciplines?: string[];
  craftLabel?: string;
  craftInterval?: number;
  primaryAction?: NexaAction;
  secondaryAction?: NexaAction;
  stats?: NexaStat[];
  canvasLabel?: string;
  greeting?: string;
  character?: NexaCharacter;
  /** Optional custom centerpiece node rendered when `character` is omitted. */
  centerpiece?: ReactNode;
  /** Optional handler to open an external full-screen site drawer from the bar. */
  onOpenMenu?: () => void;
  /** Show left design-editor tool rail, swatches, and headline editor. Default: `false`. */
  showTools?: boolean;
  /** Override the LiveOrb material preset on the right stage. */
  orbVariant?: LiveOrbVariant;
  themes?: NexaTheme[];
  defaultThemeId?: string;
  titleMaxLength?: number;
  titleMaxLines?: number;
  maxZoom?: number;
  grid?: NexaGridOptions;
  gaze?: NexaGazeOptions;
  brush?: NexaBrushOptions;
  figure?: NexaFigureOptions;
  displayFontFamily?: string;
  bodyFontFamily?: string;
  viewportHeight?: string;
  keyboardShortcuts?: boolean;
  reducedMotion?: boolean;
}

type ToolId = "select" | "hand" | "marquee" | "zoom" | "brush" | "text" | "pen";

interface ToolDef {
  id: ToolId;
  label: string;
  shortcut: string;
  hint: string;
  icon: typeof Cursor;
}

const TOOLS: ToolDef[] = [
  { id: "select", label: "Select", shortcut: "V", hint: "Click the headline to retype", icon: Cursor },
  { id: "hand", label: "Hand", shortcut: "H", hint: "Drag to pan the canvas", icon: Hand },
  { id: "marquee", label: "Marquee", shortcut: "M", hint: "Drag to measure a region", icon: Selection },
  { id: "zoom", label: "Zoom", shortcut: "Z", hint: "Click to zoom · Alt click resets", icon: MagnifyingGlassPlus },
  { id: "brush", label: "Brush", shortcut: "B", hint: "Paint light strokes on the stage", icon: PaintBrush },
  { id: "text", label: "Text", shortcut: "T", hint: "Edit the display title directly", icon: TextT },
  { id: "pen", label: "Pen", shortcut: "P", hint: "Click points to plot vector paths", icon: PenNib },
];

/* -------------------------------------------------------------------------- */
/*                                  Defaults                                  */
/* -------------------------------------------------------------------------- */

const DEFAULT_THEMES: NexaTheme[] = [
  { id: "lime", label: "Lime", accent: "#c6f432", ink: "#0b0d05" },
  { id: "violet", label: "Violet", accent: "#a78bfa", ink: "#0f0a1f" },
  { id: "sky", label: "Sky", accent: "#5ccbff", ink: "#041219" },
  { id: "coral", label: "Coral", accent: "#ff7a59", ink: "#1c0804" },
  { id: "rose", label: "Rose", accent: "#ff6fb5", ink: "#1c0512" },
];

const DEFAULT_GRID: Required<NexaGridOptions> = {
  cell: 80,
  line: 0.05,
  reach: 2.35,
  glow: 0.75,
  fade: 520,
};

const DEFAULT_GAZE: Required<NexaGazeOptions> = {
  x: 14,
  y: 7,
  distance: 240,
  lag: 1.05,
  settle: 1.85,
  turn: 0.1,
  blinkEvery: [2800, 6200],
  blinkLength: 150,
};

const DEFAULT_BRUSH: Required<NexaBrushOptions> = {
  width: 7,
  life: 1700,
  glow: 14,
};

const DEFAULT_FIGURE: Required<NexaFigureOptions> = {
  height: 114,
  widthCap: 62,
  centre: 66,
  cropped: 20,
  clearance: 140,
  tabletCap: 70,
  tabletCentre: 63,
  tabletClearance: 44,
  stackedMin: 300,
  stackedMax: 520,
};

const DEFAULT_DISPLAY_FONT =
  "'Geist', 'Manrope', ui-sans-serif, system-ui, sans-serif";
const DEFAULT_BODY_FONT =
  "'Geist', 'Manrope', ui-sans-serif, system-ui, sans-serif";

const EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/*                                 Scoped CSS                                 */
/* -------------------------------------------------------------------------- */

const NEXA_CSS = `
@property --nx-accent {
  syntax: '<color>';
  inherits: true;
  initial-value: #c6f432;
}

@property --nx-accent-ink {
  syntax: '<color>';
  inherits: true;
  initial-value: #0b0d05;
}

[data-slot='nexa'] {
  --nx-nav: 64px;
  --nx-pad: 20px;
  --nx-rail: 60px;
  --nx-mark: 32px;
  --nx-rail-inset: calc((var(--nx-rail) - 1px - var(--nx-mark)) / 2);
  --nx-accent-text: var(--nx-accent);
  font-family: var(--nx-font-sans);
  transition:
    --nx-accent 600ms cubic-bezier(0.22, 1, 0.36, 1),
    --nx-accent-ink 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (min-width: 640px) {
  [data-slot='nexa'] {
    --nx-nav: 72px;
    --nx-pad: 32px;
    --nx-rail: 72px;
    --nx-mark: 36px;
  }
}

[data-slot='nexa'][data-nav='off'] {
  --nx-nav: 0px;
}

[data-slot='nexa'] .nx-display {
  font-family: var(--nx-font-display);
}

[data-slot='nexa'] .nx-accent-text {
  color: var(--nx-accent-text);
}

[data-slot='nexa'] .nx-nav {
  background-color: color-mix(in oklab, #000000 72%, transparent);
  border-bottom: 1px solid #272727;
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  transition: background-color 300ms ease;
}

[data-slot='nexa'] .nx-nav.is-solid {
  background-color: color-mix(in oklab, #000000 92%, transparent);
}

@keyframes nexa-pulse {
  from {
    transform: scale(1);
    opacity: 0.55;
  }
  to {
    transform: scale(2.6);
    opacity: 0;
  }
}

[data-slot='nexa'] .nx-pulse {
  animation: nexa-pulse 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

[data-slot='nexa'] .nx-hero {
  min-height: calc(var(--nx-vh, 100dvh) - var(--nx-nav));
}

@media (min-width: 768px) {
  [data-slot='nexa'] .nx-hero {
    min-height: max(640px, calc(var(--nx-vh, 100dvh) - var(--nx-nav)));
  }
}

[data-slot='nexa'] .nx-canvas {
  container-type: inline-size;
}

[data-slot='nexa'] .nx-tip {
  opacity: 0;
  margin-left: 6px;
  pointer-events: none;
  transition:
    opacity 150ms ease,
    margin-left 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

[data-slot='nexa'] button:hover > .nx-tip,
[data-slot='nexa'] button:focus-visible > .nx-tip {
  opacity: 1;
  margin-left: 12px;
}

@media (hover: none) {
  [data-slot='nexa'] .nx-tip {
    display: none;
  }
}

@media (pointer: coarse) {
  [data-slot='nexa'] .nx-hit {
    min-width: 44px;
    min-height: 44px;
  }
}

[data-slot='nexa'] .nx-grid {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, var(--nx-grid-line, 0.05)) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, var(--nx-grid-line, 0.05)) 1px, transparent 1px);
  background-size: var(--nx-cell, 80px) var(--nx-cell, 80px);
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    transparent 16%,
    rgba(0, 0, 0, 0.35) 42%,
    #000000 68%
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    transparent 16%,
    rgba(0, 0, 0, 0.35) 42%,
    #000000 68%
  );
}

[data-slot='nexa'] .nx-room {
  --nx-room-x: 50%;
  --nx-room-y: 78%;
  background:
    radial-gradient(
      34% 42% at var(--nx-room-x) var(--nx-room-y),
      color-mix(in oklab, var(--nx-accent) 13%, transparent),
      transparent 72%
    ),
    radial-gradient(
      55% 30% at var(--nx-room-x) 104%,
      color-mix(in oklab, var(--nx-accent) 12%, transparent),
      transparent 70%
    );
}

@media (min-width: 768px) {
  [data-slot='nexa'] .nx-room {
    --nx-room-x: var(--nx-fig-x, 66%);
    --nx-room-y: 52%;
  }
}

[data-slot='nexa'] .nx-title {
  --nx-title-size: clamp(2.5rem, 12cqw, 4.5rem);
  font-size: var(--nx-title-size);
  font-weight: 700;
  line-height: 0.94;
  letter-spacing: -0.025em;
  text-transform: uppercase;
  white-space: pre-wrap;
}

@media (min-width: 768px) {
  [data-slot='nexa'] .nx-title {
    --nx-title-size: clamp(3.25rem, 6.2cqw, 6.25rem);
  }
}

[data-slot='nexa'] .nx-title-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  resize: none;
  overflow: hidden;
  border: 0;
  background: transparent;
  padding: 0;
  color: transparent;
  caret-color: var(--nx-accent);
  outline: none;
}

[data-slot='nexa'] .nx-title-input::selection {
  background: color-mix(in oklab, var(--nx-accent) 30%, transparent);
}
`;

function StatGlyph({ icon = "folder" }: { icon?: NexaStatIcon }) {
  if (icon === "calendar") {
    return <Calendar size={14} weight="regular" aria-hidden="true" />;
  }
  if (icon === "globe") {
    return <Globe size={14} weight="regular" aria-hidden="true" />;
  }
  return <Folder size={14} weight="regular" aria-hidden="true" />;
}

function AnimatedStatValue({
  value,
  reduced,
}: {
  value: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = /^(\d+)(.*)$/.exec(value.trim());
  const targetNum = match ? Number.parseInt(match[1]!, 10) : null;
  const padLen = match ? match[1]!.length : 0;
  const suffix = match ? match[2] ?? "" : "";
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduced || !inView || targetNum === null) {
      setDisplay(value);
      return;
    }
    const ctrl = animate(0, targetNum, {
      duration: 1.1,
      ease: EASE,
      onUpdate: (latest) => {
        const rounded = Math.round(latest).toString().padStart(padLen, "0");
        setDisplay(`${rounded}${suffix}`);
      },
    });
    return () => ctrl.stop();
  }, [inView, padLen, reduced, suffix, targetNum, value]);

  return (
    <span ref={ref} className="heading-5 font-mono text-white">
      {display}
    </span>
  );
}

function NavTarget({
  href,
  children,
  className,
  style,
  onClick,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  "aria-current"?: "page";
  "aria-label"?: string;
}) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className} style={style} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} style={style} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function Nexa({
  brand,
  navLinks = [],
  status,
  title = "HARIESWAR\nREDDY",
  description,
  disciplines = [],
  craftLabel,
  craftInterval = 2400,
  primaryAction,
  secondaryAction,
  stats = [],
  canvasLabel,
  greeting,
  character,
  centerpiece,
  onOpenMenu,
  showTools = false,
  orbVariant = "webgl",
  themes = DEFAULT_THEMES,
  defaultThemeId,
  titleMaxLength = 40,
  titleMaxLines = 4,
  maxZoom = 3.5,
  grid: gridProp,
  gaze: gazeProp,
  brush: brushProp,
  figure: figureProp,
  displayFontFamily = DEFAULT_DISPLAY_FONT,
  bodyFontFamily = DEFAULT_BODY_FONT,
  viewportHeight = "100dvh",
  keyboardShortcuts = true,
  reducedMotion: reducedMotionProp,
  className,
  style,
  ...rest
}: NexaProps) {
  const sysReduced = useReducedMotion() ?? false;
  const reduced = reducedMotionProp ?? sysReduced;

  const grid = { ...DEFAULT_GRID, ...gridProp };
  const gaze = { ...DEFAULT_GAZE, ...gazeProp };
  const brush = { ...DEFAULT_BRUSH, ...brushProp };
  const figure = { ...DEFAULT_FIGURE, ...figureProp };

  const initialTheme =
    themes.find((t) => t.id === defaultThemeId) ?? themes[0] ?? DEFAULT_THEMES[0]!;
  const [theme, setTheme] = useState<NexaTheme>(initialTheme);
  const [tool, setTool] = useState<ToolId>("select");
  const [railOpen, setRailOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navSolid, setNavSolid] = useState(false);

  const [headline, setHeadline] = useState(title);
  const [editingTitle, setEditingTitle] = useState(false);
  const [craftIndex, setCraftIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [marquee, setMarquee] = useState<{
    x0: number;
    y0: number;
    x1: number;
    y1: number;
  } | null>(null);
  const [penPoints, setPenPoints] = useState<Array<{ x: number; y: number }>>([]);
  const [figureHovered, setFigureHovered] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const gridCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const brushCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const titleInputRef = useRef<HTMLTextAreaElement | null>(null);

  const dragOriginRef = useRef<{ x: number; y: number; px: number; py: number } | null>(
    null
  );
  const marqueeOriginRef = useRef<{ x: number; y: number } | null>(null);
  const paintingRef = useRef(false);
  const strokesRef = useRef<
    Array<{ x0: number; y0: number; x1: number; y1: number; created: number; color: string }>
  >([]);
  const lastBrushPtRef = useRef<{ x: number; y: number } | null>(null);
  const litCellsRef = useRef<Map<string, number>>(new Map());

  // Spring-driven gaze tracking for NexaCharacter eye geometry
  const rawGazeX = useMotionValue(0);
  const rawGazeY = useMotionValue(0);
  const springGazeX = useSpring(rawGazeX, {
    stiffness: 160 / gaze.lag,
    damping: 22 * gaze.settle,
  });
  const springGazeY = useSpring(rawGazeY, {
    stiffness: 160 / gaze.lag,
    damping: 22 * gaze.settle,
  });
  const pupilScaleX = useTransform(
    springGazeX,
    [-gaze.x, 0, gaze.x],
    [1 - gaze.turn, 1, 1 - gaze.turn]
  );

  // Rotate craft discipline words
  useEffect(() => {
    if (reduced || disciplines.length <= 1) return;
    const timer = window.setInterval(() => {
      setCraftIndex((i) => (i + 1) % disciplines.length);
    }, craftInterval);
    return () => window.clearInterval(timer);
  }, [craftInterval, disciplines.length, reduced]);

  // Solidify sticky nav on scroll
  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard shortcuts (V, H, M, Z, B, T, P)
  useEffect(() => {
    if (!keyboardShortcuts || !showTools) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "TEXTAREA" ||
          target.tagName === "INPUT" ||
          target.isContentEditable)
      ) {
        if (e.key === "Escape") {
          setEditingTitle(false);
          target.blur();
        }
        return;
      }

      if (e.key === "Escape") {
        setPenPoints([]);
        setMarquee(null);
        return;
      }

      const key = e.key.toUpperCase();
      const matched = TOOLS.find((t) => t.shortcut === key);
      if (matched) {
        setTool(matched.id);
        if (matched.id === "text") {
          setEditingTitle(true);
          window.setTimeout(() => titleInputRef.current?.focus(), 0);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardShortcuts]);

  // Cursor-lit grid & live brush canvas loop
  useEffect(() => {
    const stage = stageRef.current;
    const gridCanvas = gridCanvasRef.current;
    const brushCanvas = brushCanvasRef.current;
    if (!stage || !gridCanvas || !brushCanvas) return;

    const gCtx = gridCanvas.getContext("2d");
    const bCtx = brushCanvas.getContext("2d");
    if (!gCtx || !bCtx) return;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      [gridCanvas, brushCanvas].forEach((c) => {
        c.width = Math.max(1, Math.round(rect.width * dpr));
        c.height = Math.max(1, Math.round(rect.height * dpr));
      });
      gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const rect = stage.getBoundingClientRect();

      // Render fading cursor-lit grid cells
      gCtx.clearRect(0, 0, rect.width, rect.height);
      const cell = grid.cell;
      for (const [key, stamp] of litCellsRef.current.entries()) {
        const age = now - stamp;
        if (age > grid.fade) {
          litCellsRef.current.delete(key);
          continue;
        }
        const alpha = (1 - age / grid.fade) * grid.glow * 0.42;
        const [cxStr, cyStr] = key.split(",");
        const cx = Number(cxStr) * cell;
        const cy = Number(cyStr) * cell;
        gCtx.strokeStyle = theme.accent;
        gCtx.globalAlpha = alpha;
        gCtx.lineWidth = 1;
        gCtx.strokeRect(cx + 0.5, cy + 0.5, cell - 1, cell - 1);
      }
      gCtx.globalAlpha = 1;

      // Render fading brush strokes
      bCtx.clearRect(0, 0, rect.width, rect.height);
      bCtx.lineCap = "round";
      bCtx.lineJoin = "round";
      strokesRef.current = strokesRef.current.filter((seg) => {
        const age = now - seg.created;
        if (age > brush.life) return false;
        const alpha = 1 - age / brush.life;
        bCtx.save();
        bCtx.globalAlpha = alpha;
        bCtx.strokeStyle = seg.color;
        bCtx.lineWidth = brush.width;
        bCtx.shadowColor = seg.color;
        bCtx.shadowBlur = brush.glow;
        bCtx.beginPath();
        bCtx.moveTo(seg.x0, seg.y0);
        bCtx.lineTo(seg.x1, seg.y1);
        bCtx.stroke();
        bCtx.restore();
        return true;
      });
    };

    if (!reduced) {
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [brush.glow, brush.life, brush.width, grid.cell, grid.fade, grid.glow, reduced, theme.accent]);

  const handleReset = useCallback(() => {
    setTheme(initialTheme);
    setHeadline(title);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setMarquee(null);
    setPenPoints([]);
    strokesRef.current = [];
    setTool("select");
  }, [initialTheme, title]);

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    // Illuminate cursor-nearby grid cells
    const col = Math.floor(lx / grid.cell);
    const row = Math.floor(ly / grid.cell);
    const radiusCells = Math.ceil(grid.reach);
    const now = performance.now();
    for (let dx = -radiusCells; dx <= radiusCells; dx++) {
      for (let dy = -radiusCells; dy <= radiusCells; dy++) {
        if (Math.hypot(dx, dy) <= grid.reach) {
          litCellsRef.current.set(`${col + dx},${row + dy}`, now);
        }
      }
    }

    // Update spring gaze targets relative to figure region
    const figX = rect.left + (rect.width * figure.centre) / 100;
    const figY = rect.top + rect.height * 0.45;
    const dx = Math.max(-1, Math.min(1, (e.clientX - figX) / gaze.distance));
    const dy = Math.max(-1, Math.min(1, (e.clientY - figY) / gaze.distance));
    rawGazeX.set(dx * gaze.x);
    rawGazeY.set(dy * gaze.y);

    if (tool === "hand" && dragOriginRef.current) {
      const d = dragOriginRef.current;
      setPan({
        x: Math.max(-180, Math.min(180, d.px + (e.clientX - d.x))),
        y: Math.max(-120, Math.min(120, d.py + (e.clientY - d.y))),
      });
    } else if (tool === "marquee" && marqueeOriginRef.current) {
      setMarquee({
        x0: marqueeOriginRef.current.x,
        y0: marqueeOriginRef.current.y,
        x1: lx,
        y1: ly,
      });
    } else if (tool === "brush" && paintingRef.current && lastBrushPtRef.current) {
      strokesRef.current.push({
        x0: lastBrushPtRef.current.x,
        y0: lastBrushPtRef.current.y,
        x1: lx,
        y1: ly,
        created: now,
        color: theme.accent,
      });
      lastBrushPtRef.current = { x: lx, y: ly };
    }
  };

  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!showTools) return;
    const targetEl = e.target as HTMLElement;
    if (targetEl.closest("a, button, textarea, input")) return;

    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    if (tool === "hand") {
      dragOriginRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (tool === "marquee") {
      marqueeOriginRef.current = { x: lx, y: ly };
      setMarquee({ x0: lx, y0: ly, x1: lx, y1: ly });
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (tool === "zoom") {
      if (e.altKey) {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      } else {
        setZoom((z) => (z >= maxZoom ? 1 : Math.min(maxZoom, Number((z + 0.35).toFixed(2)))));
      }
    } else if (tool === "brush") {
      paintingRef.current = true;
      lastBrushPtRef.current = { x: lx, y: ly };
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (tool === "pen") {
      setPenPoints((pts) => [...pts.slice(-24), { x: lx, y: ly }]);
    }
  };

  const handleStagePointerUp = () => {
    dragOriginRef.current = null;
    marqueeOriginRef.current = null;
    paintingRef.current = false;
    lastBrushPtRef.current = null;
  };

  const handleTitleChange = (val: string) => {
    const lines = val.split("\n").slice(0, titleMaxLines);
    const trimmed = lines.join("\n").slice(0, titleMaxLength);
    setHeadline(trimmed);
  };

  const handleTitleKeyDown = (e: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      const currentLines = headline.split("\n").length;
      if (currentLines >= titleMaxLines) e.preventDefault();
    } else if (e.key === "Escape") {
      setEditingTitle(false);
      e.currentTarget.blur();
    }
  };

  const titleLines = useMemo(() => headline.split("\n"), [headline]);
  const firstWord = headline.trim().split(/\s+/)[0] || "Hari";
  const resolvedGreeting = greeting?.replace("{name}", firstWord);

  const activeToolDef = TOOLS.find((t) => t.id === tool) ?? TOOLS[0]!;
  const hasNav = Boolean(brand || navLinks.length > 0 || status);

  const marqueeRect = marquee
    ? {
        left: Math.min(marquee.x0, marquee.x1),
        top: Math.min(marquee.y0, marquee.y1),
        width: Math.abs(marquee.x1 - marquee.x0),
        height: Math.abs(marquee.y1 - marquee.y0),
      }
    : null;

  const cursorClass =
    tool === "hand"
      ? "cursor-grab active:cursor-grabbing"
      : tool === "zoom"
        ? "cursor-zoom-in"
        : tool === "brush" || tool === "pen" || tool === "marquee"
          ? "cursor-crosshair"
          : "cursor-default";

  const rootVars = {
    "--nx-accent": theme.accent,
    "--nx-accent-ink": theme.ink,
    "--nx-font-display": displayFontFamily,
    "--nx-font-sans": bodyFontFamily,
    "--nx-vh": viewportHeight,
    "--nx-cell": `${grid.cell}px`,
    "--nx-grid-line": String(grid.line),
    "--nx-fig-x": `${figure.centre}%`,
    ...style,
  } as CSSProperties;

  return (
    <LazyMotion features={domMax}>
      <div
        ref={rootRef}
        data-slot="nexa"
        data-nav={hasNav ? "on" : "off"}
        style={rootVars}
        className={cn(
          "relative w-full overflow-x-clip bg-[#000000] text-white",
          className
        )}
        {...rest}
      >
        <style>{NEXA_CSS}</style>

        {/* Top Sticky Design Bar */}
        {hasNav ? (
          <header
            className={cn(
              "nx-nav sticky top-0 z-40 flex h-[var(--nx-nav)] items-center justify-between px-4 sm:px-6",
              navSolid && "is-solid"
            )}
          >
            <div className="flex items-center gap-6">
              {brand ? (
                <NavTarget
                  href={brand.href ?? "/"}
                  className="interactive-press flex min-h-11 items-center gap-3 rounded-lg pr-2"
                >
                  <span
                    style={{
                      backgroundColor: "var(--nx-accent)",
                      color: "var(--nx-accent-ink)",
                    }}
                    className="caption-3 flex h-[var(--nx-mark)] w-[var(--nx-mark)] items-center justify-center rounded-lg font-mono tracking-wider"
                  >
                    {brand.mark}
                  </span>
                  <span className="title-3 tracking-wider text-white">
                    {brand.name}
                    {brand.sup ? (
                      <sup className="ml-0.5 text-[0.65em] text-[#A3A3A3]">
                        {brand.sup}
                      </sup>
                    ) : null}
                  </span>
                </NavTarget>
              ) : null}

              {navLinks.length > 0 ? (
                <nav aria-label="Canvas primary navigation" className="hidden items-center gap-1 md:flex">
                  {navLinks.map((link) => (
                    <NavTarget
                      key={link.href}
                      href={link.href}
                      aria-current={link.current ? "page" : undefined}
                      className={cn(
                        "caption-4 rounded-lg px-3 py-2 transition-colors duration-300",
                        link.current
                          ? "bg-[#1F1F1F] text-white"
                          : "text-[#A3A3A3] hover:text-white"
                      )}
                    >
                      {link.label}
                    </NavTarget>
                  ))}
                </nav>
              ) : null}
            </div>

            <div className="flex items-center gap-3">
              {status ? (
                <NavTarget
                  href={status.href}
                  className="interactive-press hidden min-h-10 items-center gap-2.5 rounded-xl border border-[#272727] bg-[#181818] px-3 py-1.5 text-white hover:border-[#313131] sm:inline-flex"
                >
                  <span className="relative flex h-2 w-2 items-center justify-center">
                    <span
                      className="nx-pulse absolute inline-flex h-2 w-2 rounded-full"
                      style={{ backgroundColor: "var(--nx-accent)" }}
                      aria-hidden="true"
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ backgroundColor: "var(--nx-accent)" }}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="caption-4 text-[#D4D4D8]">{status.label}</span>
                </NavTarget>
              ) : null}

              {onOpenMenu ? (
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="interactive-press button-sm inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#181818] px-3 py-2 text-white hover:border-[#313131]"
                >
                  <span>MENU.</span>
                  <List size={16} weight="regular" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-expanded={mobileMenuOpen}
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[#272727] bg-[#181818] text-white md:hidden"
                >
                  {mobileMenuOpen ? (
                    <X size={18} weight="regular" aria-hidden="true" />
                  ) : (
                    <List size={18} weight="regular" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          </header>
        ) : null}

        {/* Fallback Compact Mobile Drawer when external menu handler isn't supplied */}
        {mobileMenuOpen && !onOpenMenu ? (
          <div className="border-b border-[#272727] bg-[#181818] px-4 py-4 md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavTarget
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="title-4 rounded-xl border border-[#272727] bg-[#1F1F1F] px-4 py-3 text-white"
                >
                  {link.label}
                </NavTarget>
              ))}
            </nav>
          </div>
        ) : null}

        {/* Interactive Hero Stage */}
        <div className="nx-hero relative flex w-full">
          {/* Left Vertical Design Tool Rail */}
          {showTools ? (
          <aside
            aria-label="Design canvas tools"
            className={cn(
              "relative z-30 hidden shrink-0 flex-col justify-between border-r border-[#272727] bg-[#000000] py-4 transition-all duration-300 sm:flex",
              railOpen ? "w-[var(--nx-rail)] items-center" : "w-12 items-center"
            )}
          >
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setRailOpen((v) => !v)}
                aria-label={railOpen ? "Collapse tool rail" : "Expand tool rail"}
                className="nx-hit interactive-press flex h-10 w-10 items-center justify-center rounded-xl border border-[#272727] bg-[#181818] text-[#A3A3A3] hover:text-white"
              >
                <SidebarSimple size={16} weight="regular" aria-hidden="true" />
              </button>

              {railOpen ? (
                <div className="mt-2 flex flex-col items-center gap-1.5">
                  {TOOLS.map((item) => {
                    const Icon = item.icon;
                    const active = tool === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        aria-label={`${item.label} tool (${item.shortcut})`}
                        onClick={() => {
                          setTool(item.id);
                          if (item.id === "text") {
                            setEditingTitle(true);
                            window.setTimeout(() => titleInputRef.current?.focus(), 0);
                          }
                        }}
                        style={
                          active
                            ? {
                                backgroundColor: "var(--nx-accent)",
                                color: "var(--nx-accent-ink)",
                                borderColor: "var(--nx-accent)",
                              }
                            : undefined
                        }
                        className={cn(
                          "nx-hit interactive-press relative flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-200",
                          active
                            ? ""
                            : "border-[#272727] bg-[#181818] text-[#A3A3A3] hover:border-[#313131] hover:text-white"
                        )}
                      >
                        <Icon size={16} weight="regular" aria-hidden="true" />
                        <span className="nx-tip caption-4 absolute left-full top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#272727] bg-[#181818] px-2.5 py-1 text-white">
                          {item.label} · {item.shortcut}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset canvas state"
                    className="nx-hit interactive-press relative mt-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[#272727] bg-[#181818] text-[#A3A3A3] hover:text-white"
                  >
                    <ArrowCounterClockwise size={16} weight="regular" aria-hidden="true" />
                    <span className="nx-tip caption-4 absolute left-full top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#272727] bg-[#181818] px-2.5 py-1 text-white">
                      Reset canvas
                    </span>
                  </button>
                </div>
              ) : null}
            </div>

            {/* Accent Theme Swatches */}
            {railOpen ? (
              <div
                role="radiogroup"
                aria-label="Accent colour themes"
                className="flex flex-col items-center gap-2 pt-4"
              >
                {themes.map((t) => {
                  const active = theme.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={`${t.label} accent theme`}
                      onClick={() => setTheme(t)}
                      style={{ backgroundColor: t.accent, color: t.ink }}
                      className={cn(
                        "interactive-press flex h-6 w-6 items-center justify-center rounded-full border transition-transform duration-200",
                        active ? "scale-110 border-white" : "border-[#272727] hover:scale-105"
                      )}
                    >
                      {active ? <Check size={12} weight="bold" aria-hidden="true" /> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </aside>
          ) : null}

          {/* Main Interactive Stage */}
          <div
            ref={stageRef}
            onPointerMove={handleStagePointerMove}
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            className={cn(
              "nx-canvas relative flex flex-1 flex-col justify-between overflow-hidden bg-[#000000]",
              cursorClass
            )}
          >
            {/* Room lighting & cursor-lit coordinate grid */}
            <div className="nx-room pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="nx-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <canvas
              ref={gridCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />
            <canvas
              ref={brushCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            />

            {/* Pen vector overlay */}
            {penPoints.length > 0 ? (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              >
                {penPoints.length > 1 ? (
                  <polyline
                    fill="none"
                    stroke={theme.accent}
                    strokeWidth={2}
                    points={penPoints.map((pt) => `${pt.x},${pt.y}`).join(" ")}
                  />
                ) : null}
                {penPoints.map((pt, i) => (
                  <rect
                    key={i}
                    x={pt.x - 4}
                    y={pt.y - 4}
                    width={8}
                    height={8}
                    fill="#000000"
                    stroke={theme.accent}
                    strokeWidth={2}
                  />
                ))}
              </svg>
            ) : null}

            {/* Marquee selection overlay */}
            {marqueeRect && marqueeRect.width > 4 && marqueeRect.height > 4 ? (
              <div
                aria-hidden="true"
                style={{
                  left: marqueeRect.left,
                  top: marqueeRect.top,
                  width: marqueeRect.width,
                  height: marqueeRect.height,
                  borderColor: "var(--nx-accent)",
                  backgroundColor: "color-mix(in oklab, var(--nx-accent) 10%, transparent)",
                }}
                className="pointer-events-none absolute z-30 border border-dashed"
              >
                <span
                  style={{
                    backgroundColor: "var(--nx-accent)",
                    color: "var(--nx-accent-ink)",
                  }}
                  className="caption-5 absolute -bottom-6 left-0 rounded px-1.5 py-0.5 font-mono"
                >
                  {Math.round(marqueeRect.width)} × {Math.round(marqueeRect.height)}
                </span>
              </div>
            ) : null}

            {/* Zoom & Pan Container */}
            <div
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative z-10 flex flex-1 flex-col justify-between px-5 pb-6 pt-8 transition-transform duration-300 sm:px-10 sm:pt-12 lg:px-14"
            >
              <div className="grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* Left Column: Craft Eyebrow + Editable Headline + Actions */}
                <div className="flex flex-col items-start gap-6 lg:col-span-7">
                  {disciplines.length > 0 ? (
                    <div className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#272727] bg-[#181818] px-3.5 py-1.5">
                      {craftLabel ? (
                        <span className="caption-3 font-normal leading-5 text-[#A3A3A3]">
                          {craftLabel}
                        </span>
                      ) : null}
                      <span className="relative inline-flex h-6 items-center overflow-hidden">
                        <AnimatePresence mode="wait">
                          <m.span
                            key={disciplines[craftIndex]}
                            initial={reduced ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            style={{ color: "var(--nx-accent-text)" }}
                            className="caption-3 inline-block font-mono leading-5"
                          >
                            {disciplines[craftIndex]}
                          </m.span>
                        </AnimatePresence>
                      </span>
                    </div>
                  ) : null}

                  {/* Display Headline (Editable only when tools are enabled) */}
                  <div
                    onClick={
                      showTools
                        ? () => {
                            setEditingTitle(true);
                            titleInputRef.current?.focus();
                          }
                        : undefined
                    }
                    className={cn(
                      "group relative w-full max-w-[680px] rounded-xl p-1 transition-colors duration-200",
                      showTools
                        ? "cursor-text border border-transparent hover:border-[#272727]"
                        : ""
                    )}
                  >
                    <h1 className="nx-display nx-title select-none text-white">
                      {titleLines.map((line, lIdx) => {
                        const words = line.split(" ");
                        return (
                          <span key={lIdx} className="block">
                            {words.map((word, wIdx) => {
                              const isAccented =
                                (lIdx === 1 && wIdx === 0) ||
                                (titleLines.length === 1 && wIdx === 1);
                              return (
                                <span
                                  key={`${lIdx}-${wIdx}`}
                                  style={
                                    isAccented
                                      ? { color: "var(--nx-accent-text)" }
                                      : undefined
                                  }
                                >
                                  {word}
                                  {wIdx < words.length - 1 ? " " : ""}
                                </span>
                              );
                            })}
                            {line === "" ? "\u00A0" : null}
                          </span>
                        );
                      })}
                    </h1>

                    {showTools ? (
                      <>
                        <textarea
                          ref={titleInputRef}
                          aria-label="Editable display headline"
                          value={headline}
                          onFocus={() => setEditingTitle(true)}
                          onBlur={() => setEditingTitle(false)}
                          onChange={(e) => handleTitleChange(e.target.value)}
                          onKeyDown={handleTitleKeyDown}
                          spellCheck={false}
                          className="nx-display nx-title nx-title-input p-1"
                        />

                        <span
                          className={cn(
                            "caption-5 pointer-events-none absolute -top-5 left-1 font-mono transition-opacity duration-200",
                            editingTitle
                              ? "opacity-100 text-white"
                              : "opacity-0 text-[#A3A3A3] group-hover:opacity-100"
                          )}
                        >
                          Click to retype headline · {headline.length}/{titleMaxLength}
                        </span>
                      </>
                    ) : null}
                  </div>

                  {description ? (
                    <p className="body-3 max-w-[540px] text-[#A3A3A3]">
                      {description}
                    </p>
                  ) : null}

                  {(primaryAction || secondaryAction) ? (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {primaryAction ? (
                        <NavTarget
                          href={primaryAction.href}
                          style={{
                            backgroundColor: "var(--nx-accent)",
                            color: "var(--nx-accent-ink)",
                          }}
                          className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2"
                        >
                          <span>{primaryAction.label}</span>
                          <ArrowRight size={18} weight="regular" aria-hidden="true" />
                        </NavTarget>
                      ) : null}
                      {secondaryAction ? (
                        <NavTarget
                          href={secondaryAction.href}
                          className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#181818] px-4 py-2 text-white hover:border-[#313131] hover:bg-[#1F1F1F]"
                        >
                          <span>{secondaryAction.label}</span>
                          <ArrowUpRight size={18} weight="regular" aria-hidden="true" />
                        </NavTarget>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {/* Right Column: Interactive Gaze-Tracking Centerpiece (Character or LiveOrb) */}
                <div className="relative flex items-center justify-center lg:col-span-5">
                  <div
                    onMouseEnter={() => setFigureHovered(true)}
                    onMouseLeave={() => setFigureHovered(false)}
                    className="relative flex w-full max-w-[380px] flex-col items-center justify-center"
                  >
                    {/* Floating greeting pill */}
                    {resolvedGreeting ? (
                      <m.div
                        initial={false}
                        animate={
                          figureHovered
                            ? { opacity: 1, y: 0, scale: 1 }
                            : { opacity: 0, y: 8, scale: 0.96 }
                        }
                        transition={{ duration: 0.22, ease: EASE }}
                        style={{
                          backgroundColor: "var(--nx-accent)",
                          color: "var(--nx-accent-ink)",
                        }}
                        className="caption-3 pointer-events-none absolute -top-6 z-20 rounded-xl px-3 py-1.5 font-mono"
                      >
                        {resolvedGreeting}
                      </m.div>
                    ) : null}

                    {character ? (
                      <div className="relative w-full overflow-hidden rounded-2xl">
                        <img
                          src={character.src}
                          alt={character.alt ?? ""}
                          width={character.width}
                          height={character.height}
                          className="block h-auto w-full select-none"
                        />
                        {character.eyes && character.pupilSrc ? (
                          <svg
                            viewBox={`0 0 ${character.width} ${character.height}`}
                            className="pointer-events-none absolute inset-0 h-full w-full"
                            aria-hidden="true"
                          >
                            <defs>
                              {character.eyes.map((eye) => (
                                <clipPath id={`clip-${eye.id}`} key={eye.id}>
                                  <polygon
                                    points={eye.outline
                                      .map((p) => `${p[0]},${p[1]}`)
                                      .join(" ")}
                                  />
                                </clipPath>
                              ))}
                            </defs>
                            {character.eyes.map((eye) => (
                              <g key={eye.id} clipPath={`url(#clip-${eye.id})`}>
                                <m.image
                                  href={character.pupilSrc}
                                  x={eye.rest[0] - eye.iris / 2}
                                  y={eye.rest[1] - eye.iris / 2}
                                  width={eye.iris}
                                  height={eye.iris}
                                  style={{
                                    x: springGazeX,
                                    y: springGazeY,
                                    scaleX: pupilScaleX,
                                  }}
                                />
                              </g>
                            ))}
                          </svg>
                        ) : null}
                      </div>
                    ) : centerpiece ? (
                      centerpiece
                    ) : (
                      <div className="relative flex flex-col items-center gap-4">
                        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#272727] bg-[#181818]/50 p-4 sm:h-80 sm:w-80">
                          <LiveOrb
                            variant={orbVariant}
                            colors={WEBGL_COLORS}
                            color={theme.accent}
                            eyeColor={theme.ink}
                            interactive={true}
                            blink={!reduced}
                            className="h-full w-full"
                          />
                        </div>
                        <span className="caption-5 font-mono text-[#A3A3A3]">
                          Move cursor · Eyes track gaze
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile Quick Swatch Bar */}
              {showTools ? (
              <div className="mt-6 flex items-center justify-between gap-4 sm:hidden">
                <div className="flex items-center gap-2">
                  {themes.map((t) => {
                    const active = theme.id === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-label={`${t.label} accent`}
                        onClick={() => setTheme(t)}
                        style={{ backgroundColor: t.accent }}
                        className={cn(
                          "h-7 w-7 rounded-full border",
                          active ? "scale-110 border-white" : "border-[#272727]"
                        )}
                      />
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="caption-4 rounded-lg border border-[#272727] bg-[#181818] px-3 py-1.5 text-[#A3A3A3]"
                >
                  Reset
                </button>
              </div>
              ) : null}

              {/* Bottom Canvas Bar & Credibility Stats */}
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#272727] pt-5 lg:flex-row lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  {showTools ? (
                    <span
                      style={{
                        backgroundColor: "var(--nx-accent)",
                        color: "var(--nx-accent-ink)",
                      }}
                      className="caption-5 rounded-md px-2 py-1 font-mono uppercase"
                    >
                      {activeToolDef.label} · {activeToolDef.shortcut}
                    </span>
                  ) : null}
                  <span className="caption-4 font-mono text-[#A3A3A3]">
                    {(!showTools || tool === "select") && canvasLabel
                      ? canvasLabel
                      : activeToolDef.hint}
                  </span>
                  {showTools && zoom !== 1 ? (
                    <span className="caption-5 font-mono text-white">
                      {Math.round(zoom * 100)}%
                    </span>
                  ) : null}
                </div>

                {stats.length > 0 ? (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {stats.map((stat) => (
                      <div
                        key={stat.id}
                        className="flex flex-col justify-between gap-1 rounded-xl border border-[#272727] bg-[#181818] px-4 py-3"
                      >
                        <div className="hidden items-center gap-1.5 text-[#A3A3A3] min-[560px]:flex">
                          <StatGlyph icon={stat.icon} />
                          <span className="caption-5 font-mono uppercase tracking-wider">
                            {stat.label}
                          </span>
                        </div>
                        <AnimatedStatValue value={stat.value} reduced={reduced} />
                        <p className="caption-5 text-[#A3A3A3]">{stat.caption}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}

export default Nexa;
