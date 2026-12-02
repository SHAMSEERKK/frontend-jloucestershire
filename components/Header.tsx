import Link from "next/link";
import Logo from "./Logo";
import Nav from "./Nav";
import StickyHeader from "./StickyHeader";

// A white bar with the wordmark and the navigation, softly frosted so content scrolling underneath
// stays out of the way. Shrinks once the page is scrolled.
export default function Header() {
  return (
    <StickyHeader>
      <div className="relative container-fill flex h-full items-center justify-between gap-8">
        <Link href="/" data-reveal="drop" className="text-green on-hero:text-white" aria-label="NALA home">
          <Logo variant="wordmark" className="h-5 w-auto sm:h-6" />
        </Link>
        <Nav />
      </div>
    </StickyHeader>
  );
}
