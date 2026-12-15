import { memo, useMemo, type CSSProperties } from "react";

const ALPHANUMERIC_GLYPHS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const SYMBOL_GLYPHS = "<>[]{}\\/|$#@*+=:;._-";
const GLYPHS = `${ALPHANUMERIC_GLYPHS}${SYMBOL_GLYPHS}${SYMBOL_GLYPHS}`;

function pseudoRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

type WaterfallProfile = {
  seed: number;
  narrowBlankEvery: number;
  wideBlankEvery: number;
  colorOffset: number;
};

export const WATERFALL_VARIANTS = {
  ascii: { seed: 0, narrowBlankEvery: 8, wideBlankEvery: 10, colorOffset: 0 },
  about: { seed: 131, narrowBlankEvery: 9, wideBlankEvery: 11, colorOffset: 1 },
  experience: {
    seed: 263,
    narrowBlankEvery: 7,
    wideBlankEvery: 10,
    colorOffset: 2,
  },
  projects: {
    seed: 397,
    narrowBlankEvery: 8,
    wideBlankEvery: 9,
    colorOffset: 3,
  },
  skills: {
    seed: 521,
    narrowBlankEvery: 10,
    wideBlankEvery: 12,
    colorOffset: 4,
  },
  contact: {
    seed: 653,
    narrowBlankEvery: 9,
    wideBlankEvery: 10,
    colorOffset: 5,
  },
};

const compatibilityVariants = WATERFALL_VARIANTS as Record<
  string,
  WaterfallProfile
>;

function fallbackProfile(id: string): WaterfallProfile {
  let hash = 17;
  for (const character of id)
    hash = (hash * 31 + character.charCodeAt(0)) % 997;
  return {
    seed: hash,
    narrowBlankEvery: 7 + (hash % 4),
    wideBlankEvery: 9 + (hash % 4),
    colorOffset: hash % 6,
  };
}

export function getWaterfallProfile(id: string): WaterfallProfile {
  return compatibilityVariants[id] ?? fallbackProfile(id);
}

export function makeWaterfallStream(
  column: number,
  rows: number,
  lineWidth: number,
  blankEvery: number,
  variantSeed = 0,
) {
  const lines = new Array<string>(rows);
  for (let row = 0; row < rows; row++) {
    if ((row + column * 3) % blankEvery === 0) {
      lines[row] = "";
      continue;
    }
    let line = "";
    const rowBase = variantSeed + column * 997 + row * 37;
    for (let character = 0; character < lineWidth; character++) {
      const seed = rowBase + character * 101;
      line += GLYPHS[Math.floor(pseudoRandom(seed) * GLYPHS.length)];
    }
    lines[row] = line;
  }
  const stream = lines.join("\n");
  return `${stream}\n${stream}`;
}

const evenlySpaced = (count: number, start = 0, end = 100) =>
  Array.from(
    { length: count },
    (_, index) => start + (index / Math.max(1, count - 1)) * (end - start),
  );

const NARROW_POSITIONS = evenlySpaced(26);
const WIDE_POSITIONS = evenlySpaced(10, 4, 92);

const streamCache = new Map<string, readonly string[]>();

function getCachedStreams(
  count: number,
  rows: number,
  lineWidth: number,
  blankEvery: number,
  variantSeed: number,
): readonly string[] {
  const key = `${count}:${rows}:${lineWidth}:${blankEvery}:${variantSeed}`;
  const cached = streamCache.get(key);
  if (cached) return cached;
  const streams = Array.from({ length: count }, (_, index) =>
    makeWaterfallStream(index, rows, lineWidth, blankEvery, variantSeed),
  );
  if (streamCache.size > 32) streamCache.clear();
  streamCache.set(key, streams);
  return streams;
}

type ColumnsProps = {
  active: boolean;
  positions: readonly number[];
  rows: number;
  lineWidth: number;
  duration: number;
  blankEvery: number;
  variantSeed: number;
  colorOffset: number;
  className: string;
  hideOddOnMobile?: boolean;
  columnClassName: (index: number) => string;
};

const WaterfallColumns = memo(function WaterfallColumns({
  active,
  positions,
  rows,
  lineWidth,
  duration,
  blankEvery,
  variantSeed,
  colorOffset,
  className,
  hideOddOnMobile,
  columnClassName,
}: ColumnsProps) {
  const streams = useMemo(
    () =>
      getCachedStreams(
        positions.length,
        rows,
        lineWidth,
        blankEvery,
        variantSeed,
      ),
    [positions.length, rows, lineWidth, blankEvery, variantSeed],
  );

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {positions.map((left, index) => {
        const speedOffset = pseudoRandom(index + lineWidth * 17);
        const style: CSSProperties = {
          left: `${left.toFixed(4)}%`,
          animationDuration: `${(duration + speedOffset * duration * 0.65).toFixed(3)}s`,
          animationDelay: `-${(speedOffset * duration).toFixed(3)}s`,
          animationPlayState: active ? "running" : "paused",
        };
        return (
          <pre
            key={index}
            className={`ascii-waterfall-column ${hideOddOnMobile && index % 2 === 1 ? "max-md:hidden" : ""} ${columnClassName(index + colorOffset)}`}
            style={style}
          >
            {streams[index]}
          </pre>
        );
      })}
    </div>
  );
});

const narrowColor = (index: number) =>
  index % 6 === 0 ? "text-cyan-200/75" : "text-fuchsia-200/50";

const wideColor = (index: number) =>
  index % 3 === 0
    ? "text-white/60"
    : index % 3 === 1
      ? "text-cyan-200/55"
      : "text-fuchsia-200/55";

export const AsciiWaterfall = memo(function AsciiWaterfall({
  active,
  variant,
}: {
  active: boolean;
  variant: string;
}) {
  const profile = getWaterfallProfile(variant);

  return (
    <div
      className="absolute inset-0"
      data-waterfall-variant={variant}
      data-waterfall-active={active ? "true" : "false"}
      aria-hidden="true"
    >
      <WaterfallColumns
        active={active}
        positions={NARROW_POSITIONS}
        rows={72}
        lineWidth={1}
        duration={9}
        blankEvery={profile.narrowBlankEvery}
        variantSeed={profile.seed}
        colorOffset={profile.colorOffset}
        hideOddOnMobile
        className="opacity-30 transition-opacity duration-500 [mask-image:linear-gradient(to_bottom,black,black_70%,transparent)]"
        columnClassName={narrowColor}
      />
      <WaterfallColumns
        active={active}
        positions={WIDE_POSITIONS}
        rows={64}
        lineWidth={3}
        duration={6.8}
        blankEvery={profile.wideBlankEvery}
        variantSeed={profile.seed + 79}
        colorOffset={profile.colorOffset}
        className="opacity-30 transition-opacity duration-500 [mask-image:radial-gradient(ellipse_at_center,black_12%,transparent_88%)]"
        columnClassName={wideColor}
      />
    </div>
  );
});
