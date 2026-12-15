import type { ComponentType } from "react";
import FlipLink from "../common/FlippingText";
import { AsciiHero } from "../ascii-art/AsciiHero";
import Summary from "../summary/Summary";
import Experience from "../experience/Experience";
import Projects from "../project/Projects";
import Skills from "../skills/Skills";
import Contact from "../contact/Contact";
import { SECTION_META, type SectionId, type SectionMeta } from "./section-meta";

const RENDERERS: Record<SectionId, ComponentType> = {
  ascii: AsciiHero,
  about: Summary,
  experience: Experience,
  projects: Projects,
  skills: Skills,
  contact: Contact,
};

const HERO_FRAME_CLASS = "grid scroll-mt-6 md:scroll-mt-10";
const CONTENT_FRAME_CLASS =
  "portfolio-section min-w-0 scroll-mt-4 sm:scroll-mt-6";

function SectionEyebrow({ index, id }: { index: number; id: SectionId }) {
  return (
    <p
      aria-hidden="true"
      className="mb-4 flex items-center gap-3 font-mono text-[0.65rem] tracking-[0.3em] text-cyan-300/80 uppercase"
    >
      <span>{String(index).padStart(2, "0")}</span>
      <span className="h-px w-8 bg-cyan-300/50" />
      <span className="text-gray-400">{`// ${id}`}</span>
    </p>
  );
}

function SectionFrame({
  section,
  index,
}: {
  section: SectionMeta;
  index: number;
}) {
  const Renderer = RENDERERS[section.id];

  if (section.frame === "hero") {
    return (
      <section
        id={section.id}
        aria-label="Introduction"
        className={HERO_FRAME_CLASS}
      >
        <Renderer />
      </section>
    );
  }

  const headingId = `${section.id}-heading`;

  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className={CONTENT_FRAME_CLASS}
    >
      <div className="portfolio-panel min-w-0 py-10 sm:py-14">
        <SectionEyebrow index={index} id={section.id} />
        <FlipLink id={headingId} text={section.title} href={`#${section.id}`} />
        <div className="mt-6">
          <Renderer />
        </div>
      </div>
    </section>
  );
}

export function SectionStack() {
  return (
    <>
      {SECTION_META.map((section, index) => (
        <SectionFrame key={section.id} section={section} index={index} />
      ))}
    </>
  );
}
