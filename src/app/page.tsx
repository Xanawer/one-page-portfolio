import { getPoster } from "asciility";
import frames from "../../public/ascii/frames.json";
import Portfolio from "./Portfolio";
import { SectionStack } from "./_components/sections/sections";

// Only the still crosses the server/client boundary. The player fetches the
// animation on demand, independently of rendering the first screen.
const poster = getPoster(frames);

export default function HomePage() {
  return (
    <Portfolio poster={poster}>
      <SectionStack />
    </Portfolio>
  );
}
