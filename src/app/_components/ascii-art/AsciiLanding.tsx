import { useRef, useState } from "react";
import { ArrowDown, Mail, Pause, Play } from "lucide-react";
import { Ascii } from "asciility/react";
import { AsciiText } from "asciility/text";
import { wordmark } from "./wordmark";
import type { AsciiControls, Poster } from "asciility";
import { AsciiWaterfall } from "./AsciiWaterfall";
import { EMAIL } from "../content/content";

type BackgroundProps = {
  poster: Poster;
  active: boolean;
  variant: string;
};

export function AsciiBackground({ active, variant, poster }: BackgroundProps) {
  const player = useRef<AsciiControls>(null);
  const [paused, setPaused] = useState(false);

  function toggleBackground() {
    if (paused) player.current?.play();
    else player.current?.pause();
    setPaused(!paused);
  }

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#170b17]"
        aria-hidden="true"
      >
        <AsciiWaterfall active={!paused} variant={variant} />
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
        onClick={toggleBackground}
        className="absolute top-3 left-3 z-20 inline-flex min-h-10 items-center gap-2 rounded-base bg-shell/60 px-3 font-mono text-xs text-gray-300 hover:text-cyan-200 motion-reduce:hidden sidebar:left-76 sidebar:lg:left-84 [@media(scripting:none)]:hidden"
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
}

export function AsciiHero() {
  return (
    <div className="hero-layout relative grid min-w-0 justify-items-end text-right">
      <div className="hero-copy relative flex w-full min-w-0 flex-col items-end">
        <p className="flex items-center gap-3 text-[0.6875rem] font-semibold tracking-wider uppercase sm:text-xs">
          <span className="text-cyan-200">Full-Stack Developer</span>
          <span aria-hidden="true" className="h-px w-6 bg-cyan-300/60" />
          Singapore
        </p>
        <h1 className="mt-4 w-full text-5xl leading-none font-black text-white min-[375px]:mt-5">
          <span className="min-[375px]:sr-only">James Lim</span>
          <AsciiText
            art={wordmark}
            className="hero-wordmark ml-auto hidden font-bold drop-shadow-[0_2px_1px_#170b17] min-[375px]:block"
          />
        </h1>
        <p className="mt-6 max-w-[50ch] text-sm leading-relaxed text-balance text-gray-200 sm:text-base sm:leading-relaxed">
          I build web apps with React and TypeScript. My library{" "}
          <strong className="text-cyan-200">Asciility</strong> plays this
          animation.
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-2 text-xs font-semibold min-[360px]:gap-3 min-[360px]:text-sm">
          <a
            href="#asciility"
            className="inline-flex min-h-11 items-center gap-2 rounded-base border-2 border-cyan-300 bg-cyan-300 px-3 text-shell transition-colors hover:border-cyan-100 hover:bg-cyan-100 sm:px-5"
          >
            Try Asciility <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-base border-2 border-white/60 bg-shell/80 px-3 transition-colors hover:border-cyan-300 hover:text-cyan-200 sm:px-5"
          >
            <Mail size={16} aria-hidden="true" /> Email me
          </a>
        </div>
      </div>
    </div>
  );
}
