"use client";

import { Suspense, type ReactNode } from "react";
import type { Poster } from "asciility";
import Sidebar from "./_components/sidebar/Sidebar";
import BottomBar from "./_components/sidebar/BottomBar";
import { useSections } from "./_components/sections/use-sections";
import ChatButton from "./_components/chat/ChatButton";
import ScrollProgress from "./_components/common/ScrollProgress";
import { AsciiBackground } from "./_components/ascii-art/AsciiLanding";

export default function Portfolio({
  poster,
  children,
}: {
  poster: Poster;
  children: ReactNode;
}) {
  const { sections, activeId, asciiInView, scrollTo } = useSections();
  const asciiActive = activeId === null || asciiInView;
  const navigation = { sections, activeId, scrollTo };

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-shell text-white">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <AsciiBackground
        active={asciiActive}
        poster={poster}
        variant={activeId ?? "ascii"}
      />
      <ScrollProgress />
      <Sidebar {...navigation} />
      <main
        id="main-content"
        className="portfolio-content relative z-10 mx-auto max-w-5xl min-w-0 px-4 pb-32 font-mono text-white sm:px-6 lg:px-10 xl:mr-auto sidebar:ml-72 sidebar:pr-8 sidebar:pb-12 sidebar:lg:ml-80"
      >
        {children}
      </main>
      <div className="noise-overlay" aria-hidden="true" />
      <div className="mobile-bottom-bar fixed inset-x-0 bottom-0 z-[100] flex h-[calc(4rem+env(safe-area-inset-bottom))] items-center gap-1 border-t-2 border-black bg-slate-200 px-1 pb-[env(safe-area-inset-bottom)] text-text sidebar:contents">
        <BottomBar {...navigation} />
        <Suspense fallback={<div className="w-11 sidebar:hidden" />}>
          <ChatButton />
        </Suspense>
      </div>
    </div>
  );
}
