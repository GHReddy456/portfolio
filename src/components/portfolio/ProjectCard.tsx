import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Spotlight } from "@/components/ui/spotlight";
import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isHardware = project.discipline === "hardware";
  const accentText = isHardware ? "text-[#F59E0B]" : "text-[#3B82F6]";
  const spotlightFill = isHardware
    ? "rgba(245, 158, 11, 0.14)"
    : "rgba(59, 130, 246, 0.16)";

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="interactive-press group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#272727] bg-[#181818] p-6 transition-colors duration-300 hover:border-[#313131] hover:bg-[#1F1F1F]"
    >
      <Spotlight fill={spotlightFill} size={260} />

      <div className="relative z-10 flex flex-col gap-4">
        {project.image ? (
          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#272727] bg-[#000000]">
            <img
              src={project.image}
              alt={`${project.title} 3D render`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 motion-weighted group-hover:scale-[1.03]"
            />
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-2">
          <span className={cn("caption-4 font-mono uppercase tracking-wider", accentText)}>
            {project.index} · {project.discipline}
          </span>
          <ArrowUpRight
            size={18}
            weight="regular"
            aria-hidden="true"
            className="text-[#A3A3A3] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
          />
        </div>

        <div>
          <p className="caption-5 mb-1 text-[#A3A3A3]">{project.category}</p>
          <h3 className="heading-5 text-white">{project.title}</h3>
        </div>

        <p className="body-6 text-[#A3A3A3]">{project.tagline}</p>

        {project.achievement ? (
          <div className="rounded-lg border border-[#272727] bg-[#000000]/50 px-3 py-2">
            <p className="caption-4 text-white">{project.achievement}</p>
          </div>
        ) : null}
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap gap-2">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="caption-5 rounded-lg border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 text-[#D4D4D8]"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 4 ? (
          <span className="caption-5 rounded-lg border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 font-mono text-[#A3A3A3]">
            +{project.technologies.length - 4}
          </span>
        ) : null}
      </div>
    </Link>
  );
}
