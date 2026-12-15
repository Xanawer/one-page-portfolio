import { BrutalBadge } from "@simple/app/_components/common/BrutalBadge";
import { EXPERIENCES } from "../content/content";
import ExperienceGallery from "./ExperienceGallery";

export default function Experience() {
  return (
    <div className="flex flex-col gap-6">
      {EXPERIENCES.map((experience) => (
        <article
          key={experience.title}
          className="experience-card rounded-base border-2 border-white/35 bg-white/[0.03] p-4 sm:p-5"
        >
          <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-balance max-sm:leading-tight sm:text-xl">
                {experience.title}
              </h3>
              <p className="mt-1 text-sm text-gray-200">{experience.role}</p>
              <p className="mt-0.5 font-mono text-xs text-gray-400 italic">
                {experience.period}
              </p>
            </div>
            <ExperienceGallery
              title={experience.title}
              images={experience.gallery}
            />
          </header>

          <p className="mt-3 max-w-[78ch] text-sm leading-relaxed text-pretty text-gray-200">
            {experience.description}
          </p>

          <ul
            className="mt-4 flex flex-wrap gap-1.5"
            aria-label="Technologies"
          >
            {experience.tags.map((tag) => (
              <li key={tag}>
                <BrutalBadge variant="neutral">{tag}</BrutalBadge>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
