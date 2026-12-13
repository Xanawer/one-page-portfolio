"use client";

import { useEffect, useRef, useState } from "react";
import type { AsciiControls } from "asciility";
import { repel } from "asciility/effects";
import { torus } from "asciility/presets";
import { Ascii } from "asciility/react";
import { Pause, Play } from "lucide-react";

const shape = torus({ columns: 64, fps: 18 });
// Show the opening of the ring in the still frame as well as during playback.
const ring = {
  ...shape,
  render: (ms: number) =>
    shape.render((ms + shape.durationMs * 0.6) % shape.durationMs),
};
const pointerEffect = repel({ radius: 9 });

export default function AsciilityPreview() {
  const player = useRef<AsciiControls>(null);
  const [playing, setPlaying] = useState(false);

  function setPlayback(play: boolean) {
    if (play) player.current?.play();
    else player.current?.pause();
    setPlaying(play);
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlayback(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <div className="relative mt-4 min-h-44 overflow-hidden rounded-base border border-cyan-200/25 bg-[#0a1019] bg-[radial-gradient(#193342_0.75px,transparent_1px)] bg-size-[14px_14px] lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-0">
      <div className="absolute inset-0 touch-pan-y select-none">
        <Ascii
          ref={player}
          src={ring}
          effect={pointerEffect}
          autoplay={false}
          label="Interactive ASCII torus"
          color="#86efe6"
        />
      </div>
      <button
        type="button"
        aria-label={playing ? "Pause ASCII preview" : "Play ASCII preview"}
        onClick={() => setPlayback(!playing)}
        className="absolute right-1.5 bottom-1.5 grid size-8 place-items-center rounded-base border border-cyan-200/30 bg-shell/90 text-cyan-200 hover:border-cyan-200"
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
    </div>
  );
}
