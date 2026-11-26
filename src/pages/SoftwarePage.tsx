import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Brain } from "@phosphor-icons/react";
import LiveOrb from "@/components/ui/live-orb";
import { OrbitalHeroSection } from "@/components/ui/orbital-hero-section";
import DigitStream from "@/components/ui/digit-stream";
import { PageReveal } from "@/components/layout/PageReveal";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { EadfMetricsChart } from "@/components/portfolio/ArchitectureDiagram";
import {
  GITHUB_PROFILE_URL,
  getProjectBySlug,
  getProjectsByDiscipline,
  PROFILE,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All Software" },
  { id: "vision-ai", label: "AI & Computer Vision" },
  { id: "ml-systems", label: "Quant & Predictive ML" },
  { id: "web-apps", label: "Full Stack, EdTech & Web" },
] as const;

export function SoftwarePage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const softwareProjects = getProjectsByDiscipline("software");
  const eadfNet = getProjectBySlug("eadf-net");

  const filtered = softwareProjects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "vision-ai") {
      return ["eadf-net", "medsage", "dl-solar-panel-contamination", "crisisworld"].includes(p.slug);
    }
    if (filter === "ml-systems") {
      return ["intelli-credit", "india-post", "quantedge", "energenious-ai", "sstv-decoder"].includes(p.slug);
    }
    return [
      "virtual-chemistry-lab",
      "faculty-ranker",
      "sri-venkateswara-vegetables",
      "facultyhub",
      "pure-essencia",
      "helios-x",
      "say-no-to-drugs",
    ].includes(p.slug);
  });

  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pt-24 text-white">
      {/* Software Universe Computational Hero */}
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
            focus={[0.78, 0.45]}
            scrim="left"
            scrimStrength={0.94}
            viewRadius={3.2}
            glow={0.85}
            starCount={600}
            className="min-h-[380px]"
          >
            <div className="grid grid-cols-1 items-center gap-8 p-6 lg:grid-cols-12 lg:p-8">
              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="flex items-center gap-2">
                  <Brain size={18} weight="regular" className="text-[#3B82F6]" aria-hidden="true" />
                  <span className="caption-4 font-mono uppercase tracking-widest text-[#3B82F6]">
                    Software Universe · /software
                  </span>
                </div>
                <h1 className="heading-3 sm:heading-2 hero-text-gradient">
                  {PROFILE.softwareIntro.headline}
                </h1>
                <p className="body-3 max-w-xl text-[#D4D4D8]">
                  {PROFILE.softwareIntro.description} Explore deep learning segmentation research, medical AI workflows, explainable credit modeling, and interactive simulation systems.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROFILE.softwareIntro.tags.map((tag) => (
                    <span
                      key={tag}
                      className="caption-4 rounded-lg border border-[#272727] bg-[#181818]/90 px-3 py-1.5 text-[#D4D4D8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex h-[260px] flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-[#272727] bg-[#000000]/75 p-6 sm:h-[320px] lg:col-span-5">
                <div className="h-44 w-44 sm:h-52 sm:w-52">
                  <LiveOrb
                    variant="white"
                    interactive={true}
                    blink={true}
                    className="h-full w-full"
                  />
                </div>
                <span className="caption-5 font-mono uppercase tracking-widest text-[#D4D4D8]">
                  Software · White Orb
                </span>
              </div>
            </div>
          </OrbitalHeroSection>
        </div>
      </section>

      {/* Highlighted Research Benchmark */}
      {eadfNet?.metrics ? (
        <PageReveal className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="caption-4 font-mono uppercase tracking-widest text-[#A3A3A3]">
              Featured Research Benchmark
            </span>
            <Link
              to="/projects/eadf-net"
              className="button-sm inline-flex items-center gap-1 text-[#3B82F6] hover:text-white"
            >
              <span>Inspect EADF-Net case study</span>
              <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
          <EadfMetricsChart metrics={eadfNet.metrics} />
        </PageReveal>
      ) : null}

      {/* Computational Data Stream Banner powered by DigitStream */}
      <PageReveal className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="relative h-[240px] overflow-hidden rounded-2xl border border-[#272727] bg-[#000000]">
          <DigitStream
            particleCount={520}
            speed={0.42}
            flowStrength={0.6}
            color="#93c5fd"
            background="#000000"
            colorfulSparks={true}
            className="h-full"
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-center bg-[#000000]/45 px-6 sm:px-10">
            <span className="caption-4 font-mono uppercase tracking-widest text-[#3B82F6]">
              Computational Flow
            </span>
            <h2 className="heading-4 mt-2 max-w-xl text-white">
              Neural models, predictive pipelines, and interactive simulation engines.
            </h2>
          </div>
        </div>
      </PageReveal>

      {/* Filter & Software Projects Grid */}
      <PageReveal className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="heading-4 text-white">Computational & AI Systems</h2>
            <p className="caption-2 text-[#A3A3A3]">
              {softwareProjects.length} software projects synced from GitHub, including research models, ML engines, and Vercel web deployments.
            </p>
            <a
              href={`${GITHUB_PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="caption-3 inline-flex w-fit items-center gap-1.5 text-[#3B82F6] transition-colors duration-300 hover:text-white"
            >
              <span>View all repositories on github.com/GHReddy456</span>
              <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
            </a>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter software projects">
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
                    ? "border-[#3B82F6] bg-[#3B82F6] text-white"
                    : "border-[#272727] bg-[#181818] text-[#A3A3A3] hover:text-white"
                )}
              >
                {f.id === "all"
                  ? `${f.label} (${String(softwareProjects.length).padStart(2, "0")})`
                  : f.label}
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
