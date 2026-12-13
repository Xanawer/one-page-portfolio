"use client";
import Sidebar from "./_components/sidebar/Sidebar";
import BottomBar from "./_components/sidebar/BottomBar";
import { Suspense } from "react";
import type { AsciiPoster } from "./_components/ascii-art/ascii-animation";
import { MotionConfig } from "framer-motion";
import { SectionStack, useSections } from "./_components/sections/sections";
import ChatButton from "./_components/chat/ChatButton";
import ScrollProgress from "./_components/common/ScrollProgress";
import { AsciiBackground } from "./_components/ascii-art/AsciiLanding";
import { AsciiWaterfall } from "./_components/ascii-art/AsciiWaterfall";

export default function Portfolio({ poster }: { poster: AsciiPoster }) {
  const { sections, activeId, sectionRefs, scrollTo, isInView } = useSections();
  const asciiActive = activeId === null || isInView("ascii");
  const navigation = { sections, activeId, scrollTo };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-dvh overflow-x-clip bg-shell text-white">
        <AsciiBackground active={asciiActive} poster={poster}>
          <AsciiWaterfall active variant={activeId ?? "ascii"} />
        </AsciiBackground>
        <ScrollProgress />
        <Sidebar {...navigation} />
        <BottomBar {...navigation} />
        <div className="portfolio-content relative z-10 mx-auto max-w-5xl min-w-0 px-4 pb-32 font-mono text-white sm:px-6 md:ml-72 md:pr-8 md:pb-12 lg:ml-80 lg:px-10 xl:mr-auto">
          <SectionStack sections={sections} sectionRefs={sectionRefs} />
        </div>
        <div className="noise-overlay" />
        <Suspense fallback={null}>
          <ChatButton />
        </Suspense>
      </main>
    </MotionConfig>
  );
}
