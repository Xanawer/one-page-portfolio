"use client";

import { useEffect, useRef, useState } from "react";
import type { AsciiControls, Effect, Generator, Poster } from "asciility";
import { Ascii } from "asciility/react";
import { Pause, Play } from "lucide-react";

type LoadedEngine = {
  ring: Generator;
  effect: Effect;
};

let enginePromise: Promise<LoadedEngine> | null = null;

function loadEngine(): Promise<LoadedEngine> {
  enginePromise ??= Promise.all([
    import("asciility/presets"),
    import("asciility/effects"),
  ]).then(([{ torus }, { repel }]) => {
    const shape = torus({ columns: 64, fps: 18 });
    // Show the opening of the ring in the still frame as well as during playback.
    const ring: Generator = {
      ...shape,
      render: (ms: number) =>
        shape.render((ms + shape.durationMs * 0.6) % shape.durationMs),
    };
    return { ring, effect: repel({ radius: 9 }) };
  });
  return enginePromise;
}

export default function AsciilityPreview({ poster }: { poster: Poster }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const player = useRef<AsciiControls>(null);
  const [playing, setPlaying] = useState(false);
  const [engine, setEngine] = useState<LoadedEngine | null>(null);
  const playingRef = useRef(false);

  function activateEngine() {
    if (engine) return;
    void loadEngine().then((loaded) => {
      setEngine(loaded);
    });
  }

  function setPlayback(play: boolean) {
    playingRef.current = play;
    setPlaying(play);
    if (play) {
      activateEngine();
      player.current?.play();
    } else {
      player.current?.pause();
    }
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const shouldPlay = !motion.matches;
      playingRef.current = shouldPlay;
      setPlaying(shouldPlay);
      if (shouldPlay) player.current?.play();
      else player.current?.pause();
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || engine) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          activateEngine();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine]);

  useEffect(() => {
    if (!engine) return;
    if (playingRef.current) player.current?.play();
    else player.current?.pause();
  }, [engine]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[clamp(9rem,50svh,11rem)] overflow-hidden rounded-base border border-cyan-200/25 bg-[#0a1019] bg-[radial-gradient(#193342_0.75px,transparent_1px)] bg-size-[14px_14px] min-[360px]:min-h-[clamp(9rem,50svh,12rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1"
    >
      <div className="absolute inset-x-0 top-0 bottom-11 touch-pan-y select-none">
        {engine ? (
          <Ascii
            ref={player}
            src={engine.ring}
            poster={poster}
            effect={engine.effect}
            autoplay={playing}
            label="Interactive ASCII torus"
            color="#86efe6"
          />
        ) : (
          <div
            role="img"
            aria-label="Interactive ASCII torus"
            style={{
              display: "grid",
              placeItems: "center",
              width: "100%",
              height: "100%",
              overflow: "hidden",
              containerType: "size",
              aspectRatio: `${poster.width * 2} / ${poster.height * 3}`,
              color: "#86efe6",
            }}
          >
            <pre
              style={{
                margin: 0,
                fontFamily: "ui-monospace, Menlo, Consolas, monospace",
                lineHeight: "0.9",
                letterSpacing: "0",
                fontVariantLigatures: "none",
                whiteSpace: "pre",
                textTransform: "none",
                width: `${poster.width}ch`,
                height: `${poster.height * 0.9}em`,
                fontSize: `min(${100 / (poster.width * 0.61)}cqw, ${100 / (poster.height * 0.9)}cqh)`,
              }}
            >
              {poster.text}
            </pre>
          </div>
        )}
      </div>
      <span className="pointer-events-none absolute bottom-4 left-3 text-xs text-cyan-100 [@media(scripting:none)]:hidden">
        {playing ? "Drag to scatter" : "Play to interact"}
      </span>
      <button
        type="button"
        aria-pressed={playing}
        aria-label={playing ? "Pause ASCII preview" : "Play ASCII preview"}
        onClick={() => setPlayback(!playing)}
        className="absolute right-1 bottom-1 grid size-10 place-items-center rounded-base border border-cyan-200/30 bg-shell/90 text-cyan-200 transition-colors hover:border-cyan-200 [@media(scripting:none)]:hidden"
      >
        {playing ? (
          <Pause size={14} aria-hidden="true" />
        ) : (
          <Play size={14} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
