export type SectionFrame = "hero" | "content";

export const SECTION_META = [
  { id: "ascii", label: "ASCII.", title: "ASCII", frame: "hero" },
  { id: "about", label: "About.", title: "About", frame: "content" },
  {
    id: "experience",
    label: "Experience.",
    title: "Experience",
    frame: "content",
  },
  { id: "projects", label: "Projects.", title: "Projects", frame: "content" },
  { id: "skills", label: "Skills.", title: "Skills", frame: "content" },
  { id: "contact", label: "Contact.", title: "Contact", frame: "content" },
] as const satisfies readonly {
  id: string;
  label: string;
  title: string;
  frame: SectionFrame;
}[];

export type SectionMeta = (typeof SECTION_META)[number];
export type SectionId = SectionMeta["id"];

export type SectionNavigation = {
  sections: readonly SectionMeta[];
  activeId: SectionId | null;
  scrollTo: (id: SectionId) => void;
};
