import { ArrowDown, Mail } from "lucide-react";
import { AsciiText } from "asciility/text";
import { wordmark } from "./wordmark";
import { EMAIL } from "../content/content";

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
