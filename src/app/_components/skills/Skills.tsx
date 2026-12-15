import { ChevronDown } from "lucide-react";
import { SKILLS, type SkillEntry } from "../content/content";

function SkillAccordion({
  title,
  content,
  index,
}: SkillEntry & { index: number }) {
  return (
    <details className="skill-accordion group w-full rounded-base border-2 border-border shadow-light dark:border-darkBorder dark:shadow-dark">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-base bg-main p-4 text-left font-bold text-black transition-colors group-open:rounded-b-none group-open:border-b-2 group-open:border-border [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="shrink-0 font-mono text-[0.65rem] font-normal text-black/80 tabular-nums"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="truncate">{title}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="skill-accordion-content rounded-b-base bg-white p-4 text-sm font-base text-pretty text-black">
        {content}
      </div>
    </details>
  );
}

export default function Skills() {
  return (
    <div className="mt-2 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
      {SKILLS.map((skill, index) => (
        <div key={skill.title}>
          <SkillAccordion
            title={skill.title}
            content={skill.content}
            index={index}
          />
        </div>
      ))}
    </div>
  );
}
