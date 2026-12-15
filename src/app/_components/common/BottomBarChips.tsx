import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  FolderCode,
  Layers,
  Mail,
  Terminal,
  UserRound,
} from "lucide-react";
import type { SectionId, SectionNavigation } from "../sections/sections";

const icons = {
  ascii: Terminal,
  about: UserRound,
  experience: BriefcaseBusiness,
  projects: FolderCode,
  skills: Layers,
  contact: Mail,
} satisfies Record<SectionId, typeof Terminal>;

export default function ChipTabs({
  sections,
  activeId,
  scrollTo,
}: SectionNavigation) {
  return (
    <div className="grid grid-cols-[1fr_1fr_1.45fr_1.15fr_1fr_1.12fr] font-sans min-[520px]:grid-cols-[1fr_1fr_1.3fr_1fr_1fr_1fr]">
      {sections.map((section) => {
        const Icon = icons[section.id];
        const selected = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollTo(section.id)}
            aria-current={selected ? "location" : undefined}
            className={`relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-md text-[0.625rem] font-medium focus-visible:outline-indigo-600 min-[375px]:text-[0.6875rem] min-[520px]:text-xs ${selected ? "text-white" : "text-darkBg hover:bg-slate-300"}`}
          >
            <Icon aria-hidden="true" size={18} className="relative z-10" />
            <span className="relative z-10">{section.title}</span>
            {selected && (
              <motion.span
                data-active-chip
                layoutId="pill-tab"
                transition={{ type: "spring", duration: 0.4 }}
                className="absolute inset-0 rounded-md bg-linear-to-r from-violet-700 to-indigo-700"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
