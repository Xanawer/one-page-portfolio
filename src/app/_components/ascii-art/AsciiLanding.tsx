"use client";

import { memo, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Ascii } from "asciility/react";
import type { AsciiControls, Poster } from "asciility";
import { AsciiWaterfall } from "./AsciiWaterfall";

type BackgroundProps = {
  poster: Poster;
  active: boolean;
  variant: string;
};

export const AsciiBackground = memo(function AsciiBackground({
  active,
  variant,
  poster,
}: BackgroundProps) {
  const player = useRef<AsciiControls>(null);
  const [paused, setPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const syncVisibility = () => setTabHidden(document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () =>
      document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  function toggleBackground() {
    if (paused) player.current?.play();
    else player.current?.pause();
    setPaused((prev) => !prev);
  }

  return (
    <>
      <div
        className="ascii-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#170b17] [contain:strict]"
        aria-hidden="true"
      >
        <AsciiWaterfall active={!paused && !tabHidden} variant={variant} />
        {/* A fixed background never leaves the viewport. Hide it after the fade
          so Asciility pauses it without remounting or fetching the clip again. */}
        <div
          data-testid="ascii-hero"
          className={`absolute -inset-x-[38%] -inset-y-[22%] rotate-[-7deg] transition-[opacity,display] transition-discrete duration-700 sm:-inset-x-[18%] md:-inset-x-[5%] ${active ? "opacity-100" : "hidden opacity-0"}`}
        >
          <Ascii
            ref={player}
            src="/ascii/frames.json"
            poster={poster}
            className="font-extralight text-fuchsia-200 opacity-[0.32]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,11,23,0.08)_0%,rgba(14,11,30,0.2)_55%,#0e0b1e_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,64,154,0.09)_1px,transparent_1px)] bg-[size:7rem_100%]" />
      </div>
      <button
        type="button"
        aria-pressed={paused}
        onClick={toggleBackground}
        className="ascii-pause-btn absolute top-3 left-3 z-20 inline-flex min-h-10 items-center gap-2 rounded-base bg-shell/60 px-3 font-mono text-xs text-gray-300 transition-colors hover:text-cyan-200 motion-reduce:hidden sidebar:left-76 sidebar:lg:left-84 [@media(scripting:none)]:hidden"
      >
        {paused ? (
          <Play size={14} aria-hidden="true" />
        ) : (
          <Pause size={14} aria-hidden="true" />
        )}
        {paused ? "Resume" : "Pause"} background
      </button>
    </>
  );
});
