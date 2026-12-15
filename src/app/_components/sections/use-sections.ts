"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SECTION_META, type SectionId } from "./section-meta";

// Track the upper quarter so two short sections can share a viewport.
const IN_VIEW_MARGIN = "-20% 0px -70% 0px";
const VIEWPORT_ANCHOR = 0.25;

type DocBounds = { top: number; bottom: number };

function distanceToAnchor(bounds: DocBounds, anchorY: number) {
  if (bounds.top <= anchorY && bounds.bottom >= anchorY) return 0;
  return Math.min(Math.abs(bounds.top - anchorY), Math.abs(bounds.bottom - anchorY));
}

function selectActiveSection(
  inViewIds: ReadonlySet<SectionId>,
  docBounds: ReadonlyMap<SectionId, DocBounds>,
  anchorY: number,
): SectionId | null {
  let bestId: SectionId | null = null;
  let bestDistance = Infinity;
  let bestIndex = -1;

  for (let index = 0; index < SECTION_META.length; index++) {
    const id = SECTION_META[index]!.id;
    if (!inViewIds.has(id)) continue;
    const bounds = docBounds.get(id);
    if (!bounds) continue;
    const distance = distanceToAnchor(bounds, anchorY);
    if (
      distance < bestDistance ||
      (distance === bestDistance && index > bestIndex)
    ) {
      bestId = id;
      bestDistance = distance;
      bestIndex = index;
    }
  }

  return bestId;
}

export function useSections() {
  const [observedActiveId, setObservedActiveId] = useState<SectionId | null>(
    null,
  );
  const [pendingId, setPendingId] = useState<SectionId | null>(null);
  const [asciiInView, setAsciiInView] = useState(true);

  const inViewIdsRef = useRef<Set<SectionId>>(new Set());
  const docBoundsRef = useRef<Map<SectionId, DocBounds>>(new Map());
  const observedActiveIdRef = useRef<SectionId | null>(null);
  const observedActiveAtRef = useRef(0);
  const pendingIdRef = useRef<SectionId | null>(null);
  const navigationCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const elements = new Map<Element, SectionId>();
    const observer = new IntersectionObserver(
      (entries) => {
        const scrollY = window.scrollY;
        const anchorY = scrollY + window.innerHeight * VIEWPORT_ANCHOR;
        const inViewIds = inViewIdsRef.current;
        const docBounds = docBoundsRef.current;

        for (const entry of entries) {
          const id = elements.get(entry.target);
          if (!id) continue;
          // Use IntersectionObserver's layout-free rect converted to document Y.
          docBounds.set(id, {
            top: entry.boundingClientRect.top + scrollY,
            bottom: entry.boundingClientRect.bottom + scrollY,
          });
          if (entry.isIntersecting) inViewIds.add(id);
          else inViewIds.delete(id);
        }

        const nextAsciiInView = inViewIds.has("ascii");
        setAsciiInView((prev) =>
          prev === nextAsciiInView ? prev : nextAsciiInView,
        );

        const nextActiveId = selectActiveSection(inViewIds, docBounds, anchorY);
        if (nextActiveId !== observedActiveIdRef.current) {
          observedActiveAtRef.current = performance.now();
          observedActiveIdRef.current = nextActiveId;
          setObservedActiveId(nextActiveId);
        }
      },
      { rootMargin: IN_VIEW_MARGIN },
    );

    for (const section of SECTION_META) {
      const element = document.getElementById(section.id);
      if (element) {
        elements.set(element, section.id);
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
      navigationCleanupRef.current?.();
    };
  }, []);

  const scrollTo = useCallback((id: SectionId) => {
    const section = document.getElementById(id);
    if (!section) return;

    navigationCleanupRef.current?.();
    pendingIdRef.current = id;
    setPendingId(id);

    let settleTimer = 0;
    let deadlineTimer = 0;
    let cancelled = false;
    const settlementDeadline = performance.now() + 1_000;

    function cancelNavigation() {
      cancelled = true;
      window.removeEventListener("scroll", scheduleSettlement);
      window.clearTimeout(settleTimer);
      window.clearTimeout(deadlineTimer);
      if (navigationCleanupRef.current === cancelNavigation) {
        navigationCleanupRef.current = null;
      }
    }

    function finishNavigation() {
      if (cancelled) return;
      if (pendingIdRef.current === id) {
        const now = performance.now();
        const targetIsStable =
          observedActiveIdRef.current === id &&
          now - observedActiveAtRef.current >= 150;
        if (!targetIsStable && now < settlementDeadline) {
          scheduleSettlement();
          return;
        }
        pendingIdRef.current = null;
        setPendingId(null);
      }
      cancelNavigation();
    }

    function scheduleSettlement() {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(finishNavigation, 150);
    }

    window.addEventListener("scroll", scheduleSettlement, { passive: true });
    deadlineTimer = window.setTimeout(finishNavigation, 500);
    navigationCleanupRef.current = cancelNavigation;

    window.history.replaceState(null, "", `#${id}`);
    section.scrollIntoView({
      behavior: "auto",
      block: "start",
      inline: "nearest",
    });
    scheduleSettlement();
  }, []);

  const activeId = pendingId ?? observedActiveId;

  return {
    sections: SECTION_META,
    activeId,
    asciiInView,
    scrollTo,
  };
}
