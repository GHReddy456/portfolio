import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Clock,
  Image as ImageIcon,
  Info,
  WarningCircle,
} from "@phosphor-icons/react";
import { PageReveal } from "@/components/layout/PageReveal";
import {
  ArchitectureDiagram,
  EadfMetricsChart,
} from "@/components/portfolio/ArchitectureDiagram";
import { getProjectBySlug, getProjectsByDiscipline } from "@/data/portfolio";
import { NotFoundPage } from "@/pages/LegalPages";
import { cn } from "@/lib/utils";

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const isHardware = project.discipline === "hardware";
  const accentText = isHardware ? "text-[#F59E0B]" : "text-[#3B82F6]";
  const siblings = getProjectsByDiscipline(project.discipline);
  const currentIdx = siblings.findIndex((p) => p.slug === project.slug);
  const nextProject = siblings[(currentIdx + 1) % siblings.length];

  return (
    <article id="main-content" className="min-h-dvh bg-[#000000] pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-4 sm:px-6">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to={isHardware ? "/hardware" : "/software"}
            className="interactive-press caption-3 inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#272727] bg-[#181818] px-3 py-2 text-[#A3A3A3] hover:text-white"
          >
            <ArrowLeft size={16} weight="regular" aria-hidden="true" />
            <span>Back to {isHardware ? "Hardware" : "Software"} Universe</span>
          </Link>
          <span className={cn("caption-4 font-mono uppercase tracking-widest", accentText)}>
            Project {project.index} · {project.discipline}
          </span>
        </div>

        {/* 1. Title & 2. Category + Status Header */}
        <header className="flex flex-col gap-5 rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="caption-4 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-1 text-[#D4D4D8]">
              {project.category}
            </span>
            {project.role ? (
              <span className="caption-4 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-1 text-white">
                Role: {project.role}
              </span>
            ) : null}
            {project.team ? (
              <span className="caption-4 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-1 text-[#A3A3A3]">
                Team: {project.team}
              </span>
            ) : null}
          </div>

          <h1 className="heading-3 sm:heading-1 hero-text-gradient">{project.title}</h1>
          <p className="title-1 max-w-3xl text-[#D4D4D8]">{project.tagline}</p>

          {project.achievement ? (
            <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
              <p className={cn("caption-3 font-mono uppercase tracking-wider", accentText)}>
                Recognition
              </p>
              <p className="title-3 mt-1 text-white">{project.achievement}</p>
            </div>
          ) : null}

          {project.collaborators && project.collaborators.length > 0 ? (
            <div>
              <p className="caption-5 mb-2 uppercase tracking-wider text-[#A3A3A3]">
                Co founders
              </p>
              <div className="flex flex-wrap gap-2">
                {project.collaborators.map((person) => (
                  <span
                    key={person}
                    className="caption-4 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-1.5 text-white"
                  >
                    {person}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {project.disclaimer ? (
            <div
              role="note"
              className="flex items-start gap-3 rounded-xl border border-[#F59E0B]/40 bg-[#131209] p-4"
            >
              <WarningCircle
                size={20}
                weight="regular"
                className="mt-0.5 shrink-0 text-[#F59E0B]"
                aria-hidden="true"
              />
              <p className="body-6 text-[#D4D4D8]">{project.disclaimer}</p>
            </div>
          ) : null}
        </header>

        {project.image ? (
          <PageReveal className="overflow-hidden rounded-2xl border border-[#272727] bg-[#181818] p-3">
            <div className="overflow-hidden rounded-xl border border-[#272727] bg-[#000000]">
              <img
                src={project.image}
                alt={`${project.title} 3D engineering render`}
                className="mx-auto max-h-[520px] w-full object-contain"
              />
            </div>
          </PageReveal>
        ) : null}

        {/* 3. Problem Statement, 4. Motivation, 5. Proposed Solution */}
        <PageReveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              01 · Problem Statement
            </span>
            <h2 className="title-2 mt-2 text-white">Engineering Challenge</h2>
            <p className="body-6 mt-3 text-[#A3A3A3]">{project.problemStatement}</p>
          </section>

          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              02 · Motivation
            </span>
            <h2 className="title-2 mt-2 text-white">Why Build This</h2>
            <p className="body-6 mt-3 text-[#A3A3A3]">{project.motivation}</p>
          </section>

          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              03 · Proposed Solution
            </span>
            <h2 className="title-2 mt-2 text-white">System Approach</h2>
            <p className="body-6 mt-3 text-[#A3A3A3]">{project.proposedSolution}</p>
          </section>
        </PageReveal>

        {/* EADF-Net Benchmark Visual when viewing EADF-Net */}
        {project.metrics ? (
          <PageReveal>
            <EadfMetricsChart metrics={project.metrics} />
          </PageReveal>
        ) : null}

        {/* 6. Technical Architecture */}
        <PageReveal>
          <ArchitectureDiagram
            nodes={project.architectureNodes}
            discipline={project.discipline}
            summary={project.architectureSummary}
          />
        </PageReveal>

        {/* 7. Technologies Used & Features / Planned Capabilities */}
        <PageReveal className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              05 · Stack & Hardware
            </span>
            <h2 className="heading-5 mt-2 text-white">Technologies Used</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="caption-3 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-1.5 text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              {project.plannedCapabilities ? "06 · Planned Roadmap" : "06 · System Capabilities"}
            </span>
            <h2 className="heading-5 mt-2 text-white">
              {project.plannedCapabilities ? "Planned Capabilities" : "Key Capabilities"}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {(project.plannedCapabilities ?? project.features ?? project.contributions).map(
                (item) => (
                  <li key={item} className="body-6 flex items-start gap-2.5 text-[#D4D4D8]">
                    {project.plannedCapabilities ? (
                      <Clock
                        size={16}
                        weight="regular"
                        className="mt-0.5 shrink-0 text-[#F59E0B]"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle
                        size={16}
                        weight="regular"
                        className={cn("mt-0.5 shrink-0", accentText)}
                        aria-hidden="true"
                      />
                    )}
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </section>
        </PageReveal>

        {/* 8. My Contributions & 9. Development Process */}
        <PageReveal className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              07 · Ownership
            </span>
            <h2 className="heading-5 mt-2 text-white">My Contributions</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {project.contributions.map((c) => (
                <li key={c} className="body-6 flex items-start gap-2.5 text-[#A3A3A3]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              08 · Execution
            </span>
            <h2 className="heading-5 mt-2 text-white">Development Process</h2>
            <ol className="mt-4 flex flex-col gap-3">
              {project.developmentProcess.map((step, i) => (
                <li key={step} className="body-6 flex items-start gap-3 text-[#A3A3A3]">
                  <span className="caption-5 mt-0.5 font-mono text-white">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </PageReveal>

        {/* 10. Images and Diagrams Slots (Honest media placeholders — zero fabricated stock photos) */}
        <PageReveal className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
          <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
            09 · Visual Documentation Slots
          </span>
          <h2 className="heading-5 mt-2 text-white">Images & Technical Diagrams</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.mediaSlots.map((slot) => (
              <div
                key={slot.title}
                className="flex min-h-44 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#313131] bg-[#1F1F1F] p-6 text-center"
              >
                <ImageIcon size={28} weight="regular" className="text-[#A3A3A3]" aria-hidden="true" />
                <p className="title-3 text-white">{slot.title}</p>
                <p className="caption-2 max-w-sm text-[#A3A3A3]">{slot.description}</p>
              </div>
            ))}
          </div>
        </PageReveal>

        {/* 11. Results & Achievements, 12. Current Status, 13. Links */}
        <PageReveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              10 · Outcomes
            </span>
            <h2 className="title-2 mt-2 text-white">Results & Achievements</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {project.resultsAndAchievements.map((r) => (
                <li key={r} className="body-6 text-[#D4D4D8]">
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              11 · Lifecycle
            </span>
            <h2 className="title-2 mt-2 text-white">Current Status</h2>
            <p className="body-6 mt-3 text-[#D4D4D8]">{project.currentStatus}</p>
          </section>

          <section className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
              12 · External Artifacts
            </span>
            <h2 className="title-2 mt-2 text-white">Links & Repositories</h2>
            <div className="mt-3 flex flex-col gap-2.5">
              {project.links.map((l) =>
                l.href ? (
                  l.href.startsWith("http") ? (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-press caption-3 inline-flex min-h-10 items-center justify-between rounded-xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-white hover:border-[#313131]"
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      key={l.label}
                      to={l.href}
                      className="interactive-press caption-3 inline-flex min-h-10 items-center justify-between rounded-xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-white hover:border-[#313131]"
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                    </Link>
                  )
                ) : (
                  <div
                    key={l.label}
                    className="flex flex-col gap-1 rounded-xl border border-[#272727] bg-[#1F1F1F] px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="caption-3 text-white">{l.label}</span>
                      <Info size={14} weight="regular" className="text-[#A3A3A3]" aria-hidden="true" />
                    </div>
                    <span className="caption-5 text-[#A3A3A3]">{l.placeholderNote}</span>
                  </div>
                )
              )}
            </div>
          </section>
        </PageReveal>

        {/* Next Project in Discipline */}
        {nextProject ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:flex-row sm:items-center">
            <div>
              <span className="caption-5 font-mono uppercase tracking-wider text-[#A3A3A3]">
                Next in {project.discipline}
              </span>
              <h3 className="heading-5 mt-1 text-white">{nextProject.title}</h3>
            </div>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2 text-black hover:bg-white/90"
            >
              <span>Inspect project</span>
              <ArrowRight size={18} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
