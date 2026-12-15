"use client";

import { memo, useEffect, useLayoutEffect, useRef } from "react";
import {
  BriefcaseBusiness,
  FolderCode,
  Layers,
  Mail,
  Terminal,
  UserRound,
} from "lucide-react";
import type { SectionId, SectionNavigation } from "../sections/section-meta";

const icons = {
  ascii: Terminal,
  about: UserRound,
  experience: BriefcaseBusiness,
  projects: FolderCode,
  skills: Layers,
  contact: Mail,
} satisfies Record<SectionId, typeof Terminal>;

const ChipTabs = memo(function ChipTabs({
  sections,
  activeId,
  scrollTo,
}: SectionNavigation) {
  const chipRef = useRef<HTMLSpanElement>(null);
  const prevIdRef = useRef<SectionId | null>(null);
  const prevRectRef = useRef<{ left: number; width: number } | null>(null);
  const reduceMotionRef = useRef(false);
  const isSidebarModeRef = useRef(true);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sidebarMq = window.matchMedia(
      "(min-width: 48rem) and (min-height: 36rem)",
    );
    const sync = () => {
      reduceMotionRef.current = motionMq.matches;
      isSidebarModeRef.current = sidebarMq.matches;
    };
    sync();
    motionMq.addEventListener("change", sync);
    sidebarMq.addEventListener("change", sync);
    return () => {
      motionMq.removeEventListener("change", sync);
      sidebarMq.removeEventListener("change", sync);
    };
  }, []);

  // FLIP transition only when switching between sections on mobile/compact viewports.
  useLayoutEffect(() => {
    const prevId = prevIdRef.current;
    prevIdRef.current = activeId;

    if (isSidebarModeRef.current || !activeId) {
      prevRectRef.current = null;
      return;
    }

    const chip = chipRef.current;
    if (!chip) return;

    // Never force a layout read on the very first hydration activation.
    if (prevId === null) return;

    const prev = prevRectRef.current;
    const rect = chip.getBoundingClientRect();
    prevRectRef.current = { left: rect.left, width: rect.width };

    if (!prev || reduceMotionRef.current || rect.width === 0) return;
    const dx = prev.left - rect.left;
    const sx = prev.width / rect.width;
    if (Math.abs(dx) < 1 && Math.abs(sx - 1) < 0.01) return;

    chip.animate(
      [
        {
          transform: `translate3d(${dx}px, 0, 0) scaleX(${sx})`,
          transformOrigin: "left center",
        },
        {
          transform: "translate3d(0, 0, 0) scaleX(1)",
          transformOrigin: "left center",
        },
      ],
      {
        duration: 280,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    );
  }, [activeId]);

  return (
    <div className="grid grid-cols-[1fr_1fr_1.45fr_1.15fr_1fr_1.12fr] font-sans min-[520px]:grid-cols-[1fr_1fr_1.3fr_1fr_1fr_1fr]">
      {sections.map((section) => {
        const Icon = icons[section.id];
        const selected = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => {
              if (!isSidebarModeRef.current && chipRef.current) {
                const rect = chipRef.current.getBoundingClientRect();
                prevRectRef.current = { left: rect.left, width: rect.width };
              }
              scrollTo(section.id);
            }}
            aria-current={selected ? "location" : undefined}
            className={`relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-md text-[0.625rem] font-medium focus-visible:outline-indigo-600 min-[375px]:text-[0.6875rem] min-[520px]:text-xs ${selected ? "text-white" : "text-darkBg hover:bg-slate-300"}`}
          >
            <Icon aria-hidden="true" size={18} className="relative z-10" />
            <span className="relative z-10">{section.title}</span>
            {selected && (
              <span
                ref={chipRef}
                data-active-chip
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-md bg-linear-to-r from-violet-700 to-indigo-700"
              />
            )}
          </button>
        );
      })}
    </div>
  );
});

export default ChipTabs;
