import ChipTabs from "../common/BottomBarChips";
import type { SectionNavigation } from "../sections/section-meta";

export default function BottomBar(props: SectionNavigation) {
  return (
    <nav
      aria-label="Portfolio sections"
      className="min-w-0 flex-1 sidebar:hidden"
    >
      <ChipTabs {...props} />
    </nav>
  );
}
