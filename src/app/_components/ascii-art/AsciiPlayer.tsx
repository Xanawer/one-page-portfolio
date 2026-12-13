"use client";

import { useEffect, useRef, useState } from "react";
import {
  loadAsciiAnimation,
  type AsciiAnimation,
  type AsciiPoster,
} from "./ascii-animation";
import { PlaybackClock } from "./playback-clock";

type Props = {
  source: string;
  active: boolean;
  poster: AsciiPoster;
  className?: string;
};

const LINE_HEIGHT = 0.9;
const CHARACTER_WIDTH = 0.61;

export default function AsciiPlayer({
  source,
  active,
  poster,
  className,
}: Props) {
  const outputRef = useRef<HTMLPreElement>(null);
  const [clock] = useState(() => new PlaybackClock());

  useEffect(() => {
    const output = outputRef.current;
    if (!output) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let request: AbortController | undefined;

    const stop = () => {
      request?.abort();
      window.clearTimeout(timer);
      clock.pause(performance.now());
    };

    const tick = (animation: AsciiAnimation) => {
      const { index, nextInMs } = clock.frame(animation, performance.now());
      output.textContent = animation.frames[index]!.text;
      if (nextInMs !== null) {
        timer = window.setTimeout(() => tick(animation), nextInMs);
      }
    };

    const sync = () => {
      stop();
      if (reduced.matches) {
        output.textContent = poster.text;
        return;
      }
      if (!active || document.hidden) return;
      request = new AbortController();
      const { signal } = request;
      loadAsciiAnimation(source, signal)
        .then((animation) => {
          if (signal.aborted) return;
          clock.play(performance.now());
          tick(animation);
        })
        .catch(() => undefined); // Keep the static artwork if playback is unavailable.
    };

    sync();
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      stop();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active, clock, poster.text, source]);

  return (
    <div
      className={`[container-type:size] relative flex h-full w-full items-center justify-center overflow-hidden ${className ?? ""}`}
      aria-hidden="true"
    >
      <pre
        ref={outputRef}
        className="pointer-events-none m-0 overflow-hidden font-mono leading-[0.9] font-extralight tracking-[0] whitespace-pre text-white opacity-30"
        style={{
          width: `${poster.width}ch`,
          height: `${poster.height * LINE_HEIGHT}em`,
          fontSize: `max(1px, min(${100 / (poster.width * CHARACTER_WIDTH)}cqw, ${100 / (poster.height * LINE_HEIGHT)}cqh))`,
        }}
      >
        {poster.text}
      </pre>
    </div>
  );
}
