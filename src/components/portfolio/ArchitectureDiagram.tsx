import { ArrowRight } from "@phosphor-icons/react";
import type { ArchitectureNode, Discipline, ProjectMetric } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  discipline: Discipline;
  summary: string;
}

export function ArchitectureDiagram({
  nodes,
  discipline,
  summary,
}: ArchitectureDiagramProps) {
  const accentLabel =
    discipline === "hardware" ? "text-[#F59E0B]" : "text-[#3B82F6]";
  const accentDot =
    discipline === "hardware" ? "bg-[#F59E0B]" : "bg-[#3B82F6]";

  return (
    <div className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
      <div className="mb-6 flex flex-col gap-2">
        <span className={cn("caption-4 font-mono uppercase tracking-widest", accentLabel)}>
          System Pipeline Diagram
        </span>
        <p className="body-6 text-[#A3A3A3]">{summary}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, idx) => (
          <div key={node.layer} className="relative flex items-stretch gap-3">
            <div className="flex w-full flex-col justify-between gap-3 rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="caption-5 font-mono text-[#A3A3A3]">
                    0{idx + 1} · {node.layer}
                  </span>
                  <span className={cn("h-2 w-2 rounded-full", accentDot)} aria-hidden="true" />
                </div>
                <h4 className="title-3 text-white">{node.title}</h4>
              </div>
              <p className="caption-2 text-[#A3A3A3]">{node.detail}</p>
            </div>
            {idx < nodes.length - 1 ? (
              <div className="hidden items-center justify-center text-[#A3A3A3] lg:flex">
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

interface EadfMetricsChartProps {
  metrics: ProjectMetric[];
}

export function EadfMetricsChart({ metrics }: EadfMetricsChartProps) {
  return (
    <div className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="caption-4 font-mono uppercase tracking-widest text-[#3B82F6]">
            LoveDA Quantitative Comparison
          </span>
          <h3 className="heading-5 mt-1 text-white">
            Segmentation Benchmark Evaluation
          </h3>
        </div>
        <span className="caption-4 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-1.5 font-mono text-white">
          +2.83 pp mIoU gain
        </span>
      </div>

      {/* Visual benchmark bars */}
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="title-4 text-white">EADF-Net (Proposed)</span>
            <span className="caption-3 font-mono text-[#3B82F6]">64.03% mIoU</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#272727]">
            <div
              className="h-full rounded-full bg-[#3B82F6]"
              style={{ width: "64.03%" }}
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="title-4 text-[#A3A3A3]">SGDC-DeepLab (Baseline)</span>
            <span className="caption-3 font-mono text-[#A3A3A3]">61.20% mIoU</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#272727]">
            <div
              className="h-full rounded-full bg-[#A3A3A3]"
              style={{ width: "61.20%" }}
            />
          </div>
        </div>
      </div>

      {/* Exact metric grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="flex flex-col justify-between gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] p-4"
          >
            <span className="caption-5 text-[#A3A3A3]">{m.label}</span>
            <span className="heading-5 font-mono text-white">{m.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
