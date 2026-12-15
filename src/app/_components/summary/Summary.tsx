"use client";
import { MapPin, Sparkles, Terminal } from "lucide-react";

const FACTS = [
  { icon: MapPin, label: "Based in", value: "Singapore" },
  { icon: Terminal, label: "Focus", value: "TypeScript & React" },
  { icon: Sparkles, label: "Interests", value: "Framer Motion & AI" },
] as const;

export default function Summary() {
  return (
    <div className="mt-2 grid gap-8 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:items-start">
      <p className="max-w-prose text-sm leading-relaxed text-pretty text-gray-200 sm:text-base sm:leading-relaxed">
        My first program was a Lua bot for{" "}
        <span
          className="pointer-events-auto rounded-xs bg-fuchsia-500/20 px-1 text-fuchsia-200"
          style={{
            cursor: "url('/mushroom_small.png'), auto",
          }}
        >
          MapleStory
        </span>
        . Now I write JavaScript and TypeScript for the browser and Python for
        APIs. I still have a weakness for a well-timed animation.
      </p>

      <dl className="grid gap-2 font-mono text-xs">
        {FACTS.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-base border border-white/25 bg-white/[0.03] px-3 py-2"
          >
            <Icon size={14} className="shrink-0 text-cyan-300" aria-hidden />
            <dt className="tracking-widest text-gray-400 uppercase">{label}</dt>
            <dd className="ml-auto text-right text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
