import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Cpu } from "@phosphor-icons/react";
import LiveOrb from "@/components/ui/live-orb";
import { OrbitalHeroSection, type Planet } from "@/components/ui/orbital-hero-section";
import { PageReveal } from "@/components/layout/PageReveal";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { getProjectsByDiscipline, PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const HARDWARE_ORBITS: Planet[] = [
  { name: "Bus Clock", a: 0.42, e: 0.18, i: 12, node: 40, peri: 25, M0: 150, color: "#E9D5FF", size: 2.4 },
  { name: "Signal Line", a: 0.78, e: 0.08, i: 26, node: 95, peri: 60, M0: 42, color: "#C084FC", size: 3.4 },
  { name: "Violet Core", a: 1.12, e: 0.14, i: 8, node: 220, peri: 120, M0: 310, color: "#7C5CFF", size: 4.0, glow: 1.25 },
  { name: "Copper Rail", a: 1.65, e: 0.11, i: 38, node: 55, peri: 260, M0: 19, color: "#F59E0B", size: 3.1, glow: 1.1 },
  { name: "Indigo Trace", a: 4.8, e: 0.06, i: 18, node: 115, peri: 280, M0: 85, color: "#818CF8", size: 5.0, glow: 1.15 },
  { name: "Pulse Arc", a: 9.2, e: 0.09, i: 44, node: 145, peri: 320, M0: 210, color: "#A78BFA", size: 4.6 },
  { name: "Amber Link", a: 18.4, e: 0.07, i: 24, node: 80, peri: 105, M0: 132, color: "#FBBF24", size: 4.0 },
  { name: "Field Ring", a: 28.5, e: 0.05, i: 52, node: 170, peri: 250, M0: 274, color: "#7C5CFF", size: 4.6, glow: 1.2 },
];

const FILTERS = [
  { id: "all", label: "All Hardware (08)" },
  { id: "assistive", label: "Assistive & Wearables" },
  { id: "cleantech", label: "CleanTech & Bio" },
  { id: "iot", label: "Smart Systems & Comms" },
] as const;

export function HardwarePage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const hardwareProjects = getProjectsByDiscipline("hardware");

  const filtered = hardwareProjects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "assistive") {
      return ["smart-grip", "piezo-sos-shoes", "ai-faculty-pendant"].includes(p.slug);
    }
    if (filter === "cleantech") {
      return p.slug === "algora";
    }
    return ["cabin-pulse", "agentic-embedded-ide", "smart-breeze-gun", "lifi"].includes(p.slug);
  });

  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pt-24 text-white">
      {/* Hardware Universe Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6">
        <Link
          to="/"
          className="interactive-press caption-3 mb-8 inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#272727] bg-[#181818] px-3 py-2 text-[#A3A3A3] hover:text-white"
        >
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          <span>Return to Surface</span>
        </Link>

        <div className="relative overflow-hidden rounded-2xl border border-[#272727] bg-[#181818]">
          <OrbitalHeroSection
            planets={HARDWARE_ORBITS}
            sunColor="#A78BFA"
            focus={[0.78, 0.45]}
            scrim="left"
            scrimStrength={0.94}
            viewRadius={3.0}
            spin={214}
            tilt={38}
            roll={-14}
            glow={0.95}
            starCount={580}
            className="min-h-[380px]"
          >
            <div className="grid grid-cols-1 items-center gap-8 p-6 lg:grid-cols-12 lg:p-8">
              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="flex items-center gap-2">
                  <Cpu size={18} weight="regular" className="text-[#F59E0B]" aria-hidden="true" />
                  <span className="caption-4 font-mono uppercase tracking-widest text-[#F59E0B]">
                    Hardware Universe · /hardware
                  </span>
                </div>
                <h1 className="heading-3 sm:heading-2 hero-text-gradient">
                  {PROFILE.hardwareIntro.headline}
                </h1>
                <p className="body-3 max-w-xl text-[#D4D4D8]">
                  {PROFILE.hardwareIntro.description} Explore embedded prototypes, assistive robotics, wearable computing concepts, and hybrid microalgae photobioreactors.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROFILE.hardwareIntro.tags.map((tag) => (
                    <span
                      key={tag}
                      className="caption-4 rounded-lg border border-[#272727] bg-[#181818]/90 px-3 py-1.5 text-[#D4D4D8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex h-[260px] flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-[#272727] bg-[#000000]/70 p-6 sm:h-[320px] lg:col-span-5">
                <div className="h-44 w-44 sm:h-52 sm:w-52">
                  <LiveOrb
                    variant="custom"
                    color="#7C5CFF"
                    eyeColor="#FAFAFA"
                    interactive={true}
                    blink={true}
                    className="h-full w-full"
                  />
                </div>
                <span className="caption-5 font-mono uppercase tracking-widest text-[#C4B5FD]">
                  Hardware · Purple Orb
                </span>
              </div>
            </div>
          </OrbitalHeroSection>
        </div>
      </section>

      {/* Filter & Hardware Projects Grid */}
      <PageReveal className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="heading-4 text-white">Physical Engineering Systems</h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter hardware projects">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "interactive-press button-sm min-h-10 rounded-xl border px-3 py-2",
                  filter === f.id
                    ? "border-[#F59E0B] bg-[#F59E0B] text-black"
                    : "border-[#272727] bg-[#181818] text-[#A3A3A3] hover:text-white"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </PageReveal>
    </div>
  );
}
