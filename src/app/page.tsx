import frames from "../../public/ascii/frames.json";
import { parseAsciiJson } from "./_components/ascii-art/ascii-animation";
import Portfolio from "./Portfolio";

// Only the still frame crosses the server/client boundary. The full animation
// is fetched on demand, independently of rendering the first screen.
const animation = parseAsciiJson(frames);
const poster = {
  width: animation.width,
  height: animation.height,
  text: animation.frames[animation.posterFrame ?? 0]!.text,
};

export default function HomePage() {
  return <Portfolio poster={poster} />;
}
