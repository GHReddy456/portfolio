import { Link } from "react-router-dom";
import { ArrowUpRight, Trophy } from "@phosphor-icons/react";
import { PageReveal } from "@/components/layout/PageReveal";
import { Spotlight } from "@/components/ui/spotlight";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function AchievementsPage() {
  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <header className="max-w-3xl">
          <div className="mb-3 flex items-center gap-2">
            <Trophy size={18} weight="regular" className="text-[#F59E0B]" aria-hidden="true" />
            <span className="caption-4 font-mono uppercase tracking-widest text-[#F59E0B]">
              Verified Milestones
            </span>
          </div>
          <h1 className="heading-3 sm:heading-1 hero-text-gradient">
            Competitions, expos, and venture recognition.
          </h1>
          <p className="body-3 mt-4 text-[#A3A3A3]">
            Honors earned across embedded systems engineering, medical AI, disaster simulation, predictive logistics, interactive education, and CleanTech entrepreneurship.
          </p>
        </header>

        <PageReveal className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const isHwOrVenture =
              item.discipline === "hardware" || item.discipline === "venture";
            const accent = isHwOrVenture ? "text-[#F59E0B]" : "text-[#3B82F6]";
            const spot = isHwOrVenture
              ? "rgba(245, 158, 11, 0.14)"
              : "rgba(59, 130, 246, 0.14)";

            return (
              <div
                key={item.id}
                className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-[#272727] bg-[#181818] p-6"
              >
                <Spotlight fill={spot} size={260} />

                <div className="relative z-10 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn("caption-4 font-mono uppercase tracking-wider", accent)}>
                      0{idx + 1} · {item.award}
                    </span>
                    <span className="caption-5 rounded-lg border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 text-[#A3A3A3]">
                      {item.discipline}
                    </span>
                  </div>

                  <h2 className="heading-5 text-white">{item.event}</h2>
                  <p className="body-6 text-[#A3A3A3]">{item.summary}</p>
                </div>

                {item.projectSlug ? (
                  <div className="relative z-10 pt-2">
                    <Link
                      to={`/projects/${item.projectSlug}`}
                      className="interactive-press button-sm inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-white hover:border-[#313131]"
                    >
                      <span>Project: {item.projectTitle}</span>
                      <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </PageReveal>
      </div>
    </div>
  );
}
