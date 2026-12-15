import { ArrowUpRight } from "lucide-react";
import type { Poster } from "asciility";
import { torus } from "asciility/presets";
import AsciilityPreview from "./AsciilityPreview";
import { BrutalBadge } from "../common/BrutalBadge";
import { PROJECTS, type ProjectEntry } from "../content/content";

// Compute the initial torus poster once on the server so hydration does zero 3D math.
const torusPoster: Poster = (() => {
  const shape = torus({ columns: 64, fps: 18 });
  return {
    width: shape.width,
    height: shape.height,
    text: shape.render((shape.durationMs * 0.6) % shape.durationMs),
  };
})();

function Project({ project }: { project: ProjectEntry }) {
  const featured = project.preview === "asciility";

  return (
    <article
      id={project.preview}
      className={`project-card rounded-base border-2 p-4 sm:p-5 ${
        featured
          ? "grid gap-3 border-cyan-300/80 bg-cyan-300/[0.04] shadow-[4px_4px_0_#67e8f9] min-[360px]:gap-4 lg:grid-cols-[minmax(0,1fr)_35%] lg:grid-rows-[auto_1fr] lg:gap-x-6"
          : "border-white/35 bg-white/[0.03]"
      }`}
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg leading-tight font-bold text-balance sm:text-xl">
          {project.title}
        </h3>
        <span className="shrink-0 text-xs text-gray-400">{project.period}</span>
      </header>
      {featured && <AsciilityPreview poster={torusPoster} />}
      <div className={featured ? undefined : "mt-3"}>
        <p className="max-w-[78ch] text-sm leading-relaxed text-pretty text-gray-200">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <BrutalBadge variant="neutral">{tag}</BrutalBadge>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-base border px-3 text-xs font-semibold transition-colors ${
                featured && link.label === "Live Demo"
                  ? "border-cyan-300 bg-cyan-300 text-shell hover:bg-cyan-100"
                  : "border-white/50 bg-shell/60 hover:border-cyan-300 hover:text-cyan-200"
              }`}
            >
              {link.label} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectCard() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      {PROJECTS.map((project) => (
        <Project key={project.title} project={project} />
      ))}
    </div>
  );
}
