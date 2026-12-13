import { DEFAULT_FPS, type AsciiAnimation } from "./ascii-animation";

// A parsed animation is immutable. Build its frame boundaries once, not on
// every display refresh (the portfolio plays at just 10 fps).
const timelines = new WeakMap<AsciiAnimation, number[]>();

function frameEnds(animation: AsciiAnimation) {
  const cached = timelines.get(animation);
  if (cached) return cached;

  const fallback = 1000 / (animation.fps ?? DEFAULT_FPS);
  let total = 0;
  const ends = animation.frames.map((frame) => {
    total += frame.durationMs ?? fallback;
    return total;
  });
  timelines.set(animation, ends);
  return ends;
}

function frameAtElapsed(animation: AsciiAnimation, elapsedMs: number) {
  const ends = frameEnds(animation);
  const duration = ends[ends.length - 1]!;
  const time = animation.loop
    ? ((elapsedMs % duration) + duration) % duration
    : Math.max(0, elapsedMs);
  const index = ends.findIndex((end) => time < end);
  if (index === -1 || (!animation.loop && index === ends.length - 1)) {
    return { index: ends.length - 1, nextInMs: null };
  }
  return { index, nextInMs: Math.ceil(ends[index]! - time) };
}

export function frameIndexAtElapsed(
  animation: AsciiAnimation,
  elapsedMs: number,
) {
  return frameAtElapsed(animation, elapsedMs).index;
}

export class PlaybackClock {
  private elapsedMs = 0;
  private startedAt: number | null = null;

  play(now: number) {
    this.startedAt ??= now;
  }

  pause(now: number) {
    if (this.startedAt === null) return;
    this.elapsedMs += Math.max(0, now - this.startedAt);
    this.startedAt = null;
  }

  frame(animation: AsciiAnimation, now: number) {
    const elapsed =
      this.elapsedMs +
      (this.startedAt === null ? 0 : Math.max(0, now - this.startedAt));
    return frameAtElapsed(animation, elapsed);
  }

  frameIndex(animation: AsciiAnimation, now: number) {
    return this.frame(animation, now).index;
  }
}
