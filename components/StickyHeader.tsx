"use client";

import { useEffect, useState, type ReactNode } from "react";

// Marks the header data-scrolled once the page leaves the top, so it can shrink and show a hairline
// along its bottom edge. Over the home page's dark banner it stays clear until then (on-hero, in
// globals.css). The header's bottom margin grows by exactly what
// its height loses, keeping its footprint in the flow constant so the page doesn't jump.
export default function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled ? "" : undefined}
      className="group sticky top-0 z-50 h-header bg-background/95 backdrop-blur-md transition-[height,margin-bottom,box-shadow,background-color] duration-300 ease-brand has-[[data-open]]:bg-background data-scrolled:mb-[calc(var(--spacing-header)_-_var(--spacing-header-compact))] data-scrolled:h-header-compact data-scrolled:shadow-[0_1px_0_var(--color-line)] motion-reduce:transition-none on-hero:bg-transparent on-hero:backdrop-blur-none"
    >
      {children}
    </header>
  );
}
