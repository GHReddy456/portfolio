import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Cpu, Code, Stack, Brain, Wrench } from "@phosphor-icons/react";
import { TECHNICAL_ARSENAL, getProjectBySlug, type SkillGroup } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<string, typeof Cpu> = {
  programming: Code,
  embedded: Cpu,
  software: Stack,
  "ai-ml": Brain,
  tools: Wrench,
};

export function TechnicalArsenal() {
  const [activeGroupId, setActiveGroupId] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    context: string;
    relatedSlugs: string[];
  } | null>(null);

  const visibleGroups: SkillGroup[] =
    activeGroupId === "all"
      ? TECHNICAL_ARSENAL
      : TECHNICAL_ARSENAL.filter((g) => g.id === activeGroupId);

  return (
    <section aria-labelledby="arsenal-heading" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="caption-4 mb-2 uppercase tracking-widest text-[#A3A3A3]">
            Technical Arsenal
          </p>
          <h2 id="arsenal-heading" className="heading-3 text-white">
            Disciplines connected to real systems
          </h2>
          <p className="body-3 mt-3 text-[#A3A3A3]">
            Select any discipline or technology below to inspect the engineering context and open the systems built with it.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter technical disciplines">
          <button
            type="button"
            role="tab"
            aria-selected={activeGroupId === "all"}
            onClick={() => setActiveGroupId("all")}
            className={cn(
              "interactive-press button-sm min-h-10 rounded-xl border px-3 py-2",
              activeGroupId === "all"
                ? "border-white bg-white text-black"
                : "border-[#272727] bg-[#181818] text-[#A3A3A3] hover:border-[#313131] hover:text-white"
            )}
          >
            All Disciplines
          </button>
          {TECHNICAL_ARSENAL.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeGroupId === group.id}
              onClick={() => setActiveGroupId(group.id)}
              className={cn(
                "interactive-press button-sm min-h-10 rounded-xl border px-3 py-2",
                activeGroupId === group.id
                  ? "border-white bg-white text-black"
                  : "border-[#272727] bg-[#181818] text-[#A3A3A3] hover:border-[#313131] hover:text-white"
              )}
            >
              {group.name}
            </button>
          ))}
        </div>
      </div>

      {selectedSkill ? (
        <div
          aria-live="polite"
          className="mb-8 rounded-2xl border border-[#272727] bg-[#181818] p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="caption-4 font-mono uppercase tracking-wider text-[#A3A3A3]">
                Selected Technology
              </span>
              <h3 className="heading-5 mt-1 text-white">{selectedSkill.name}</h3>
              <p className="body-6 mt-1 text-[#A3A3A3]">{selectedSkill.context}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="button-sm self-start rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-[#A3A3A3] hover:text-white"
            >
              Clear focus
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedSkill.relatedSlugs.map((slug) => {
              const proj = getProjectBySlug(slug);
              if (!proj) return null;
              return (
                <Link
                  key={slug}
                  to={`/projects/${proj.slug}`}
                  className="interactive-press caption-3 inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-1.5 text-white hover:bg-[#272727]"
                >
                  <span>{proj.title}</span>
                  <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleGroups.map((group) => {
          const Icon = GROUP_ICONS[group.id] ?? Code;
          const accentRing =
            group.discipline === "hardware"
              ? "text-[#F59E0B]"
              : group.discipline === "software"
                ? "text-[#3B82F6]"
                : "text-white";

          return (
            <div
              key={group.id}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-[#272727] bg-[#181818] p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#272727] bg-[#1F1F1F]">
                      <Icon size={20} weight="regular" className={accentRing} aria-hidden="true" />
                    </div>
                    <h3 className="title-1 text-white">{group.name}</h3>
                  </div>
                  <span className="caption-5 font-mono text-[#A3A3A3]">
                    {group.skills.length} items
                  </span>
                </div>

                <p className="body-6 mb-5 text-[#A3A3A3]">{group.summary}</p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isFocused = selectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        className={cn(
                          "interactive-press caption-3 min-h-9 rounded-lg border px-3 py-1.5 transition-colors duration-300",
                          isFocused
                            ? "border-white bg-white text-black"
                            : "border-[#272727] bg-[#1F1F1F] text-[#D4D4D8] hover:border-[#313131] hover:bg-[#272727] hover:text-white"
                        )}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
