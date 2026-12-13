import { describe, expect, it } from "vitest";
import { getPoster, parseClip } from "asciility";
import frames from "../../../../public/ascii/frames.json";

describe("ASCII animation parsing", () => {
  it("normalizes the legacy string array format and infers its grid", () => {
    const animation = parseClip(["XX\r\nX", "XXXX\nXX\nX"]);
    expect(animation).toMatchObject({
      width: 4,
      height: 3,
      fps: 10,
      loop: true,
      posterFrame: 0,
    });
    expect(animation.frames[0]?.text).toBe("XX\nX");
  });

  it("counts supplementary characters once when sizing the poster", () => {
    expect(parseClip(["a🌟b", "XY"]).width).toBe(3);
  });

  it("accepts structured frames and per-frame durations", () => {
    const animation = parseClip({
      width: 4,
      height: 2,
      fps: 20,
      loop: false,
      posterFrame: 1,
      frames: [{ text: "one", durationMs: 250 }, { text: "two" }],
    });
    expect(animation.frames[0]?.durationMs).toBe(250);
    expect(animation.posterFrame).toBe(1);
  });

  it("keeps the homepage artwork on its original 86 × 70 grid", () => {
    expect(getPoster(frames)).toEqual({
      width: 86,
      height: 70,
      text: frames[0],
    });
    const clip = parseClip(frames);
    expect(clip.frames).toHaveLength(119);
    expect(clip.fps).toBe(10);
  });

  it.each([
    [[], "at least one frame"],
    [{ frames: ["wide"], width: 2, height: 1 }, "exceeds"],
    [{ frames: ["x"], fps: 0 }, "fps"],
    [{ frames: ["x"], posterFrame: 2 }, "posterFrame"],
    [{ frames: [{ text: "x", durationMs: -1 }] }, "durationMs"],
  ])("rejects malformed input", (input, message) => {
    expect(() => parseClip(input)).toThrow(message);
  });
});
