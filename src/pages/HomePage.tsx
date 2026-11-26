import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Trophy,
  Flask,
  CaretDown,
} from "@phosphor-icons/react";
import { BeyondCanvas, type HoveredSphere } from "@/components/three/BeyondCanvas";
import LiveOrb, { WEBGL_COLORS } from "@/components/ui/live-orb";
import { PageReveal } from "@/components/layout/PageReveal";
import { Nexa, type NexaTheme } from "@/components/ui/nexa-canvas-hero";
import { TaglineReveal } from "@/components/ui/tagline-reveal";
import Velaris from "@/components/ui/velaris";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { TechnicalArsenal } from "@/components/portfolio/TechnicalArsenal";
import {
  ACHIEVEMENTS,
  LANDING_FAQ,
  PROFILE,
  PROJECTS,
  RESEARCH_TRACKS,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const navigate = useNavigate();
  const scrollStageRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef(0);
  const wheelTrackRef = useRef<HTMLElement | null>(null);
  const wheelProgressRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  const scene1OverlayRef = useRef<HTMLDivElement | null>(null);
  const scene2OverlayRef = useRef<HTMLDivElement | null>(null);
  const scene3OverlayRef = useRef<HTMLDivElement | null>(null);
  const darknessVeilRef = useRef<HTMLDivElement | null>(null);

  const [activePhase, setActivePhase] = useState<0 | 1 | 2 | 3>(0);
  const [hoveredSphere, setHoveredSphere] = useState<HoveredSphere>(null);
  const [activeHwTag, setActiveHwTag] = useState<string | null>(null);
  const [activeSwTag, setActiveSwTag] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncFlags = () => {
      setIsMobile(mobileMq.matches);
      setReducedMotion(reduceMq.matches);
    };
    syncFlags();

    mobileMq.addEventListener("change", syncFlags);
    reduceMq.addEventListener("change", syncFlags);
    return () => {
      mobileMq.removeEventListener("change", syncFlags);
      reduceMq.removeEventListener("change", syncFlags);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const stage = scrollStageRef.current;
    const trigger = stage
      ? ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            scrollProgressRef.current = p;

            // Update phase state only when crossing boundary thresholds
            const nextPhase: 0 | 1 | 2 | 3 =
              p < 0.22 ? 0 : p < 0.52 ? 1 : p < 0.9 ? 2 : 3;
            setActivePhase((prev) => (prev === nextPhase ? prev : nextPhase));

            // Scene 01 opacity (0 -> 0.16)
            if (scene1OverlayRef.current) {
              const s1 = 1 - Math.min(1, Math.max(0, (p - 0.05) / 0.1));
              scene1OverlayRef.current.style.opacity = String(s1);
            }

            // Scene 02 opacity (0.20 -> 0.52)
            if (scene2OverlayRef.current) {
              const fadeIn = Math.min(1, Math.max(0, (p - 0.18) / 0.08));
              const fadeOut = 1 - Math.min(1, Math.max(0, (p - 0.44) / 0.08));
              scene2OverlayRef.current.style.opacity = String(fadeIn * fadeOut);
            }

            // Scene 03 Human Eye caption (0.54 -> 0.86)
            if (scene3OverlayRef.current) {
              const fadeIn = Math.min(1, Math.max(0, (p - 0.52) / 0.1));
              const fadeOut = 1 - Math.min(1, Math.max(0, (p - 0.82) / 0.08));
              scene3OverlayRef.current.style.opacity = String(fadeIn * fadeOut);
            }

            // Full darkness immersion at pupil plunge (0.88 -> 0.98)
            if (darknessVeilRef.current) {
              const veil = Math.min(1, Math.max(0, (p - 0.87) / 0.09));
              darknessVeilRef.current.style.opacity = String(veil);
            }
          },
        })
      : null;

    const wheelTrack = wheelTrackRef.current;
    const wheelTrigger = wheelTrack
      ? ScrollTrigger.create({
          trigger: wheelTrack,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
          onUpdate: (self) => {
            wheelProgressRef.current = self.progress;
          },
        })
      : null;

    return () => {
      trigger?.kill();
      wheelTrigger?.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const featuredProjects = [
    PROJECTS.find((p) => p.slug === "smart-grip")!,
    PROJECTS.find((p) => p.slug === "algora")!,
    PROJECTS.find((p) => p.slug === "eadf-net")!,
    PROJECTS.find((p) => p.slug === "medsage")!,
    PROJECTS.find((p) => p.slug === "cabin-pulse")!,
    PROJECTS.find((p) => p.slug === "crisisworld")!,
  ];

  const wheelItems: WorksWheelItem[] = [
    { title: "Algora Bio Systems", image: "/projects/algora.png", href: "/projects/algora" },
    { title: "PZT Energy Step", image: "/projects/pzt-shoes.png", href: "/projects/piezo-sos-shoes" },
    { title: "Cabin Pulse", image: "/projects/cabin-pulse.jpg", href: "/projects/cabin-pulse" },
    { title: "Smart Breeze Gun", image: "/projects/smart-breeze-gun.png", href: "/projects/smart-breeze-gun" },
    { title: "Smart Grip", image: "/projects/smart-grip.png", href: "/projects/smart-grip" },
    { title: "LiFi Router & Receiver", image: "/projects/lifi.png", href: "/projects/lifi" },
    { title: "AI Faculty Pendant", image: "/projects/ai-faculty-pendant.jpg", href: "/projects/ai-faculty-pendant" },
    { title: "Agentic Embedded IDE", image: "/art/agentic-embedded-ide.svg", href: "/projects/agentic-embedded-ide" },
    { title: "EADF-Net", image: "/art/eadf-net.svg", href: "/projects/eadf-net" },
    { title: "MedSage", image: "/art/medsage.svg", href: "/projects/medsage" },
    { title: "CrisisWorld", image: "/art/crisisworld.svg", href: "/projects/crisisworld" },
    { title: "Intelli-Credit", image: "/art/intelli-credit.svg", href: "/projects/intelli-credit" },
    { title: "India Post Delay", image: "/art/india-post.svg", href: "/projects/india-post" },
    { title: "Virtual Chemistry", image: "/art/virtual-chemistry-lab.svg", href: "/projects/virtual-chemistry-lab" },
    { title: "Solar Panel AI", image: "/art/dl-solar-panel-contamination.svg", href: "/projects/dl-solar-panel-contamination" },
    { title: "QuantEdge", image: "/art/quantedge.svg", href: "/projects/quantedge" },
    { title: "Energenious AI", image: "/art/energenious-ai.svg", href: "/projects/energenious-ai" },
    { title: "Faculty Ranker", image: "/art/faculty-ranker.svg", href: "/projects/faculty-ranker" },
    { title: "Sri Venkateswara", image: "/art/sri-venkateswara-vegetables.svg", href: "/projects/sri-venkateswara-vegetables" },
    { title: "FacultyHub", image: "/art/facultyhub.svg", href: "/projects/facultyhub" },
    { title: "Pure Essencia", image: "/art/pure-essencia.svg", href: "/projects/pure-essencia" },
    { title: "HELIOS-X", image: "/art/helios-x.svg", href: "/projects/helios-x" },
    { title: "Say No To Drugs", image: "/art/say-no-to-drugs.svg", href: "/projects/say-no-to-drugs" },
    { title: "SSTV Decoder", image: "/art/sstv-decoder.svg", href: "/projects/sstv-decoder" },
  ];

  const handleSelectSphere = (sphere: "hardware" | "software") => {
    navigate(sphere === "hardware" ? "/hardware" : "/software");
  };

  const handleJumpToWheelItem = (index: number) => {
    const track = wheelTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const startY = window.scrollY + rect.top;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const lastIdx = Math.max(1, wheelItems.length - 1);
    const progress = 0.06 + (index / lastIdx) * 0.88;
    const targetY = startY + progress * scrollable;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 0.7 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const nexaThemes: NexaTheme[] = [
    { id: "lime", label: "Volt Lime", accent: "#c6f432", ink: "#0b0d05" },
    { id: "sky", label: "Software Blue", accent: "#5ccbff", ink: "#041219" },
    { id: "amber", label: "Hardware Amber", accent: "#f59e0b", ink: "#140b02" },
    { id: "violet", label: "Neural Violet", accent: "#a78bfa", ink: "#0f0a1f" },
    { id: "rose", label: "Infrared Rose", accent: "#ff6fb5", ink: "#1c0512" },
  ];

  return (
    <div id="main-content" className="relative bg-[#000000] text-white">
      {/* =================================================================== */}
      {/* OPENING INTERACTIVE DESIGN CANVAS HERO (NEXA + LIVE ORB)            */}
      {/* =================================================================== */}
      <Nexa
        showTools={false}
        brand={{ mark: "HR", name: "HARI.", href: "/" }}
        navLinks={[
          { label: "Home", href: "/", current: true },
          { label: "Hardware", href: "/hardware" },
          { label: "Software", href: "/software" },
          { label: "Research", href: "/research" },
          { label: "Achievements", href: "/achievements" },
          { label: "About", href: "/about" },
        ]}
        status={{ label: "Open to collaborations", href: "/contact" }}
        onOpenMenu={() => window.dispatchEvent(new CustomEvent("portfolio:open-menu"))}
        craftLabel="Gaddam Harieswar Reddy ·"
        disciplines={[
          "Embedded Systems",
          "Computer Vision",
          "CleanTech Hardware",
          "Agentic Systems",
        ]}
        title={"HARIESWAR\nREDDY"}
        description="I build complete engineering systems at the intersection of physical hardware and intelligent software."
        primaryAction={{ label: "Explore 3D Journey", href: "#beyond-stage" }}
        secondaryAction={{ label: "Hardware & Software", href: "/hardware" }}
        greeting="Hey, I'm {name}"
        canvasLabel="Scroll down to explore the Hardware, Software, and Complete orbs"
        themes={nexaThemes}
        defaultThemeId="lime"
        stats={[
          {
            id: "systems",
            label: "Portfolio",
            value: String(PROJECTS.length).padStart(2, "0"),
            caption: "Hardware & software systems synced",
            icon: "folder",
          },
          {
            id: "awards",
            label: "Recognition",
            value: "06",
            caption: "Verified expo & hackathon awards",
            icon: "calendar",
          },
          {
            id: "worlds",
            label: "Domains",
            value: "02",
            caption: "Hardware and Software integrated",
            icon: "globe",
          },
        ]}
      />

      {/* =================================================================== */}
      {/* SCENES 01, 02 & 03 — SCROLL-DRIVEN 3D DUAL SPHERES & HUMAN EYE      */}
      {/* =================================================================== */}
      {!reducedMotion ? (
        <section
          id="beyond-stage"
          ref={scrollStageRef}
          aria-label="Beyond the Surface interactive 3D journey"
          className="relative h-[440vh] w-full bg-[#000000]"
        >
          <div className="sticky top-0 h-dvh w-full overflow-hidden">
            <BeyondCanvas
              scrollProgressRef={scrollProgressRef}
              hoveredSphere={hoveredSphere}
              onHoverSphere={setHoveredSphere}
              onSelectSphere={handleSelectSphere}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />

            {/* Subtle film grain layer */}
            <div className="film-grain pointer-events-none absolute inset-0 z-10" aria-hidden="true" />

            {/* SCENE 01 — THE FIRST IMPRESSION */}
            <div
              ref={scene1OverlayRef}
              className={cn(
                "absolute inset-0 z-20 flex flex-col justify-between px-4 pb-8 pt-24 sm:px-8",
                activePhase === 0 ? "pointer-events-auto" : "pointer-events-none"
              )}
            >
              {/* Side / Vertical Orb Identifiers */}
              <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
                <button
                  type="button"
                  onMouseEnter={() => setHoveredSphere("hardware")}
                  onMouseLeave={() => setHoveredSphere(null)}
                  onClick={() => handleSelectSphere("hardware")}
                  className={cn(
                    "interactive-press flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 transition-colors duration-300",
                    hoveredSphere === "hardware"
                      ? "border-[#7C5CFF] bg-[#181818]/90 text-white"
                      : "border-[#272727] bg-[#181818]/60 text-[#A3A3A3] hover:text-white"
                  )}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#7C5CFF]" aria-hidden="true" />
                  <span className="caption-3 tracking-widest">HARDWARE</span>
                </button>

                <button
                  type="button"
                  onMouseEnter={() => setHoveredSphere("software")}
                  onMouseLeave={() => setHoveredSphere(null)}
                  onClick={() => handleSelectSphere("software")}
                  className={cn(
                    "interactive-press flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 transition-colors duration-300",
                    hoveredSphere === "software"
                      ? "border-[#F4F4F5] bg-[#181818]/90 text-white"
                      : "border-[#272727] bg-[#181818]/60 text-[#A3A3A3] hover:text-white"
                  )}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F4F4F5]" aria-hidden="true" />
                  <span className="caption-3 tracking-widest">SOFTWARE</span>
                </button>
              </div>

              {/* Clean Central Typography Overlay sized to preserve generous margin between orbs */}
              <div className="pointer-events-none mx-auto flex max-w-[330px] flex-col items-center text-center sm:max-w-[400px] lg:max-w-[490px]">
                <p className="caption-3 mb-3 tracking-[0.22em] text-[#A3A3A3]">
                  GADDAM HARIESWAR REDDY
                </p>
                <h1 className="hero-text-gradient text-[clamp(1.3rem,2.2vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.025em]">
                  I BUILD AT THE INTERSECTION
                  <br />
                  OF HARDWARE AND SOFTWARE.
                </h1>
                <p className="body-6 sm:body-5 mt-4 max-w-[440px] text-[#A3A3A3]">
                  {PROFILE.heroSubtitle}
                </p>
              </div>

              {/* Bottom Scroll Cue */}
              <div className="mx-auto flex flex-col items-center gap-2">
                <a
                  href="#inside-the-mind"
                  className="interactive-press caption-3 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#181818]/75 px-4 py-2 text-white backdrop-blur-sm hover:border-[#313131]"
                >
                  <span>SCROLL TO EXPLORE</span>
                  <ArrowDown size={14} weight="regular" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* SCENE 02 — TWO WORLDS, ONE ENGINEER */}
            <div
              ref={scene2OverlayRef}
              style={{ opacity: 0 }}
              className={cn(
                "absolute inset-0 z-20 flex items-center px-4 pb-8 pt-24 sm:px-8",
                activePhase === 1 ? "pointer-events-auto" : "pointer-events-none"
              )}
            >
              <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
                {/* LEFT: THE HARDWARE GUY (PURPLE ORB) */}
                <div
                  onMouseEnter={() => setHoveredSphere("hardware")}
                  onMouseLeave={() => setHoveredSphere(null)}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818]/80 p-6 backdrop-blur-md"
                >
                  <div>
                    <span className="caption-3 font-mono uppercase tracking-widest text-[#A78BFA]">
                      {PROFILE.hardwareIntro.label}
                    </span>
                    <h2 className="heading-4 sm:heading-3 mt-2 text-white">
                      {PROFILE.hardwareIntro.headline}
                    </h2>
                    <p className="body-6 mt-3 text-[#A3A3A3]">
                      {PROFILE.hardwareIntro.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {PROFILE.hardwareIntro.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onMouseEnter={() => {
                            setActiveHwTag(tag);
                            setHoveredSphere("hardware");
                          }}
                          onMouseLeave={() => setActiveHwTag(null)}
                          onClick={() => navigate("/hardware")}
                          className={cn(
                            "caption-4 min-h-8 rounded-lg border px-2.5 py-1 transition-colors duration-300",
                            activeHwTag === tag
                              ? "border-[#7C5CFF] bg-[#7C5CFF]/20 text-white"
                              : "border-[#272727] bg-[#1F1F1F] text-[#D4D4D8] hover:border-[#7C5CFF]/60 hover:text-white"
                          )}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Link
                      to="/hardware"
                      className="interactive-press button-sm inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#7C5CFF]/50 bg-[#1F1F1F] px-3 py-2 text-white hover:border-[#7C5CFF]"
                    >
                      <span>Enter Hardware universe</span>
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* RIGHT: THE SOFTWARE GUY (WHITE ORB) */}
                <div
                  onMouseEnter={() => setHoveredSphere("software")}
                  onMouseLeave={() => setHoveredSphere(null)}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818]/80 p-6 backdrop-blur-md"
                >
                  <div>
                    <span className="caption-3 font-mono uppercase tracking-widest text-[#F4F4F5]">
                      {PROFILE.softwareIntro.label}
                    </span>
                    <h2 className="heading-4 sm:heading-3 mt-2 text-white">
                      {PROFILE.softwareIntro.headline}
                    </h2>
                    <p className="body-6 mt-3 text-[#A3A3A3]">
                      {PROFILE.softwareIntro.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {PROFILE.softwareIntro.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onMouseEnter={() => {
                            setActiveSwTag(tag);
                            setHoveredSphere("software");
                          }}
                          onMouseLeave={() => setActiveSwTag(null)}
                          onClick={() => navigate("/software")}
                          className={cn(
                            "caption-4 min-h-8 rounded-lg border px-2.5 py-1 transition-colors duration-300",
                            activeSwTag === tag
                              ? "border-[#F4F4F5] bg-[#F4F4F5]/15 text-white"
                              : "border-[#272727] bg-[#1F1F1F] text-[#D4D4D8] hover:border-[#F4F4F5]/60 hover:text-white"
                          )}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Link
                      to="/software"
                      className="interactive-press button-sm inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#F4F4F5]/40 bg-[#1F1F1F] px-3 py-2 text-white hover:border-[#F4F4F5]"
                    >
                      <span>Enter Software universe</span>
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* SCENE 03 — CONVERGENCE INTO MIXED COMPLETE ORB */}
            <div
              ref={scene3OverlayRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex flex-col items-center px-4 text-center"
            >
              <span className="caption-4 font-mono uppercase tracking-[0.25em] text-[#7DD3C7]">
                Complete · Two Worlds, One Mind
              </span>
              <p className="title-3 mt-2 text-white">
                Hardware and Software converged into one complete system
              </p>
            </div>

            {/* Final optical darkness inside pupil */}
            <div
              ref={darknessVeilRef}
              style={{ opacity: 0 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 bg-[#000000]"
            />
          </div>
        </section>
      ) : (
        /* Reduced motion accessible static presentation */
        <section
          id="beyond-stage"
          className="mx-auto flex min-h-[85dvh] max-w-6xl flex-col justify-center gap-10 px-4 pb-16 pt-28 sm:px-6"
        >
          <div className="max-w-[680px]">
            <p className="caption-3 mb-3 tracking-[0.2em] text-[#A3A3A3]">
              GADDAM HARIESWAR REDDY
            </p>
            <h1 className="heading-2 hero-text-gradient">{PROFILE.heroHeadline}</h1>
            <p className="body-3 mt-4 text-[#A3A3A3]">{PROFILE.heroSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0">
                  <LiveOrb variant="custom" color="#7C5CFF" eyeColor="#FAFAFA" interactive={false} blink={false} />
                </div>
                <div>
                  <span className="caption-3 font-mono text-[#A78BFA]">
                    {PROFILE.hardwareIntro.label}
                  </span>
                  <h2 className="heading-5 mt-1 text-white">{PROFILE.hardwareIntro.headline}</h2>
                </div>
              </div>
              <p className="body-6 text-[#A3A3A3]">{PROFILE.hardwareIntro.description}</p>
              <Link
                to="/hardware"
                className="button-sm inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-white"
              >
                <span>Enter Hardware universe</span>
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0">
                  <LiveOrb variant="white" interactive={false} blink={false} />
                </div>
                <div>
                  <span className="caption-3 font-mono text-[#F4F4F5]">
                    {PROFILE.softwareIntro.label}
                  </span>
                  <h2 className="heading-5 mt-1 text-white">{PROFILE.softwareIntro.headline}</h2>
                </div>
              </div>
              <p className="body-6 text-[#A3A3A3]">{PROFILE.softwareIntro.description}</p>
              <Link
                to="/software"
                className="button-sm inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-white"
              >
                <span>Enter Software universe</span>
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0">
                  <LiveOrb variant="webgl" colors={WEBGL_COLORS} interactive={false} blink={false} />
                </div>
                <div>
                  <span className="caption-3 font-mono text-[#7DD3C7]">COMPLETE SYSTEM</span>
                  <h2 className="heading-5 mt-1 text-white">Two worlds. One mind.</h2>
                </div>
              </div>
              <p className="body-6 text-[#A3A3A3]">
                Hardware and software unified into complete end to end engineering systems.
              </p>
              <a
                href="#inside-the-mind"
                className="button-sm inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-white"
              >
                <span>Explore inside</span>
                <ArrowDown size={16} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* SCENE 04 — INSIDE THE MIND (THE DEEP PORTFOLIO)                     */}
      {/* =================================================================== */}
      <div id="inside-the-mind" className="relative bg-[#000000]">
        {/* Spatial Portal Banner backed subtly by Velaris WebGL shader */}
        <section className="relative overflow-hidden border-y border-[#272727]">
          <Velaris
            height="auto"
            bg="#000000"
            colors={["#111827", "#1e3a8a", "#27272a", "#000000"]}
            speed={1.0}
            grain={0.22}
            className="py-20 sm:py-24"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6">
              <span className="caption-4 font-mono uppercase tracking-[0.2em] text-[#A3A3A3]">
                Inside the Mind
              </span>
              <h2 className="heading-3 sm:heading-1 max-w-[680px] text-white">
                WHAT YOU SEE IS ONLY THE SURFACE.
              </h2>
              <p className="title-1 max-w-[680px] text-[#D4D4D8]">
                EXPLORE WHAT'S INSIDE.
              </p>
            </div>
          </Velaris>
        </section>

        {/* MANDATORY TAGLINE REVEAL SECTION (B11) */}
        <TaglineReveal
          eyebrow="Core Philosophy"
          lines={[
            "I don't limit myself to one layer of technology.",
            "I build across the entire stack, from physical hardware to intelligent software.",
          ]}
        />

        {/* SCROLL-LOCKED SPATIAL WORKS WHEEL */}
        {!reducedMotion ? (
          <section
            ref={wheelTrackRef}
            aria-label="Scroll through all 24 hardware, 3D, and software projects"
            style={{ height: `${(wheelItems.length + 2) * 38}vh` }}
            className="relative w-full bg-[#000000]"
          >
            <div className="sticky top-0 flex h-dvh w-full flex-col justify-center px-4 pb-6 pt-20 sm:px-6">
              <div className="mx-auto flex h-full max-h-[700px] w-full max-w-6xl flex-col gap-4">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <p className="caption-4 mb-1 uppercase tracking-widest text-[#A3A3A3]">
                      Spatial Index
                    </p>
                    <h2 className="heading-4 sm:heading-3 text-white">
                      Turn through all {wheelItems.length} projects
                    </h2>
                  </div>
                  <p className="caption-2 max-w-sm text-[#A3A3A3]">
                    Keep scrolling to step through all {wheelItems.length} hardware and software projects before advancing.
                  </p>
                </div>
                <div className="min-h-0 flex-1">
                  <WorksWheel
                    items={wheelItems}
                    label="All 24 Works"
                    action="Inspect"
                    scrollProgressRef={wheelProgressRef}
                    onJumpToIndex={handleJumpToWheelItem}
                    className="h-full"
                  />
                </div>
              </div>
            </div>
          </section>
        ) : (
          <PageReveal className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="caption-4 mb-2 uppercase tracking-widest text-[#A3A3A3]">
                  Spatial Index
                </p>
                <h2 className="heading-3 text-white">
                  Turn through the engineering archive
                </h2>
              </div>
            </div>
            <div className="h-[520px] w-full sm:h-[640px]">
              <WorksWheel items={wheelItems} label="All 24 Works" action="Inspect" />
            </div>
          </PageReveal>
        )}

        {/* SELECTED SYSTEMS SHOWCASE */}
        <PageReveal className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="caption-4 mb-2 uppercase tracking-widest text-[#A3A3A3]">
                Selected Works
              </p>
              <h2 className="heading-3 text-white">
                Systems across physical and digital layers
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/hardware"
                className="interactive-press button-sm rounded-xl border border-[#272727] bg-[#181818] px-3 py-2 text-white hover:bg-[#1F1F1F]"
              >
                All Hardware
              </Link>
              <Link
                to="/software"
                className="interactive-press button-sm rounded-xl border border-[#272727] bg-[#181818] px-3 py-2 text-white hover:bg-[#1F1F1F]"
              >
                All Software
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </PageReveal>

        {/* RESEARCH & ACHIEVEMENTS SUMMARY */}
        <PageReveal className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#272727] bg-[#181818] p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Flask size={22} weight="regular" className="text-[#3B82F6]" aria-hidden="true" />
                    <h3 className="heading-5 text-white">Research & Patents</h3>
                  </div>
                  <Link
                    to="/research"
                    className="button-sm inline-flex items-center gap-1 text-[#A3A3A3] hover:text-white"
                  >
                    <span>Explore</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </Link>
                </div>
                <div className="flex flex-col gap-3">
                  {RESEARCH_TRACKS.map((track) => (
                    <Link
                      key={track.id}
                      to={`/projects/${track.projectSlug}`}
                      className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4 transition-colors duration-300 hover:border-[#313131]"
                    >
                      <span className="caption-5 font-mono text-[#A3A3A3]">{track.domain}</span>
                      <p className="title-3 mt-1 text-white">{track.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
              <p className="caption-2 text-[#A3A3A3]">
                Patent applications have been filed for hardware prototypes; verified filing metadata slots are structured on the Research page.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#272727] bg-[#181818] p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Trophy size={22} weight="regular" className="text-[#F59E0B]" aria-hidden="true" />
                    <h3 className="heading-5 text-white">Verified Recognition</h3>
                  </div>
                  <Link
                    to="/achievements"
                    className="button-sm inline-flex items-center gap-1 text-[#A3A3A3] hover:text-white"
                  >
                    <span>View all</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </Link>
                </div>
                <div className="flex flex-col gap-3">
                  {ACHIEVEMENTS.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-[#272727] bg-[#1F1F1F] p-4"
                    >
                      <div>
                        <p className="title-3 text-white">{item.award}</p>
                        <p className="caption-2 text-[#A3A3A3]">{item.event}</p>
                      </div>
                      <span className="caption-4 rounded-lg border border-[#272727] bg-[#181818] px-3 py-1 text-white">
                        {item.projectTitle}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="caption-2 text-[#A3A3A3]">
                Includes First Place at SimVerse 2025, First Place at Engineering Clinics Expo Winter 2025–26, and Top 10 MSME recognition for ALGORA.
              </p>
            </div>
          </div>
        </PageReveal>

        {/* TECHNICAL ARSENAL */}
        <TechnicalArsenal />

        {/* FAQ SECTION (A2/A7) */}
        <PageReveal className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="mb-8 text-center">
            <p className="caption-4 mb-2 uppercase tracking-widest text-[#A3A3A3]">
              Common Questions
            </p>
            <h2 className="heading-3 text-white">Engineering Scope & Details</h2>
          </div>

          <div className="flex flex-col gap-3">
            {LANDING_FAQ.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[#272727] bg-[#181818]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="title-3 text-white">{item.q}</span>
                    <CaretDown
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                      className={cn(
                        "shrink-0 text-[#A3A3A3] transition-transform duration-300",
                        isOpen ? "rotate-180 text-white" : "rotate-0"
                      )}
                    />
                  </button>
                  {isOpen ? (
                    <div className="px-6 pb-5">
                      <p className="body-6 text-[#A3A3A3]">{item.a}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </PageReveal>

        {/* FINAL CTA */}
        <PageReveal className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#272727] bg-[#181818] p-8 md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <p className="caption-4 mb-2 font-mono uppercase tracking-widest text-[#A3A3A3]">
                Two worlds. One mind. Limitless possibilities.
              </p>
              <h2 className="heading-3 text-white">
                Interested in collaborating on hardware, AI, or CleanTech systems?
              </h2>
              <p className="body-3 mt-3 text-[#A3A3A3]">
                Reach out to discuss embedded prototypes, computer vision research, or product engineering at ALGORA BIO SYSTEMS.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2 text-black hover:bg-white/90"
              >
                <span>Start a conversation</span>
                <ArrowRight size={18} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] px-4 py-2 text-white hover:bg-[#272727]"
              >
                <span>Read full story</span>
              </Link>
            </div>
          </div>
        </PageReveal>
      </div>
    </div>
  );
}
