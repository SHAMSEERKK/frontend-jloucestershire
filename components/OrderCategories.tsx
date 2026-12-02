"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";

export type OrderCategory = { id: string; label: string; image: string; count: number };

// The order page's categories, the one navigation for the menu. Desktop: a list down the left beside the
// dishes, each with its photo and how many dishes it has, sticking under the header as they scroll past
// (the whole list, no scrolling of its own; on short screens it scrolls with the page instead). Phones and tablets: a frosted bar of pills that sticks
// under the header and scrolls sideways. The category in view is marked as you scroll.
export default function OrderCategories({ items }: { items: OrderCategory[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items.flatMap((item) => document.getElementById(item.id) ?? []);
    let frame = 0;

    // the category in view is the last one whose top has reached the spot a jump to it lands on (its
    // scroll margin), or nearly
    const update = () => {
      frame = 0;
      let current = sections[0]?.id;
      for (const section of sections) {
        const landing = parseFloat(getComputedStyle(section).scrollMarginTop) + 48;
        if (section.getBoundingClientRect().top <= landing) current = section.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  // keep the marked category in view in the sideways-scrolling row
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active]);

  const jump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // what the jump scrolls past shows without animating; only the destination reveals (RevealController)
    const root = document.documentElement;
    root.dataset.revealJump = id;
    const landed = () => {
      if (root.dataset.revealJump === id) delete root.dataset.revealJump;
    };
    window.addEventListener("scrollend", landed, { once: true });
    setTimeout(landed, 2000);
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    // keyboard focus moves on to the category, as following a link to it would (its heading takes focus)
    target.querySelector<HTMLElement>("[tabindex='-1']")?.focus({ preventScroll: true });
  };

  return (
    <nav
      aria-label="Categories"
      className="sticky top-header-compact z-40 -mx-4 bg-background/90 backdrop-blur-md sm:-mx-10 lg:top-[calc(var(--spacing-header-compact)+2rem)] lg:col-span-3 lg:mx-0 lg:self-start lg:bg-transparent lg:backdrop-blur-none [@media(min-width:64rem)_and_(max-height:50rem)]:static"
    >
      {/* phones and tablets: the rule under the bar, drawn in with the pills */}
      <span data-reveal="rule" data-reveal-own aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line lg:hidden" />
      <p className="mb-3 hidden px-3 text-12 font-medium tracking-widest text-subtle uppercase lg:block">Categories</p>
      <ul
        ref={listRef}
        data-reveal="stagger"
        data-reveal-own
        className="flex snap-x snap-proximity scroll-px-4 gap-2 overflow-x-auto scrollbar-none px-4 py-3 sm:scroll-px-10 sm:px-10 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:p-0"
      >
        {items.map((item) => (
          <li key={item.id} className="shrink-0 snap-start">
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              onClick={(event) => jump(event, item.id)}
              title={item.label}
              className="group flex h-10 items-center gap-3 rounded-full border border-line px-4 text-14 font-medium whitespace-nowrap text-body outline-green transition-colors duration-150 ease-brand hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current]:border-primary aria-[current]:bg-primary aria-[current]:text-on-primary lg:h-auto lg:rounded-2xl lg:border-transparent lg:py-1.5 lg:pr-3 lg:pl-2 lg:hover:border-transparent lg:hover:bg-mint lg:aria-[current]:border-line-strong lg:aria-[current]:bg-mint lg:aria-[current]:text-ink"
            >
              {/* desktop: the category's photo, round, and its count */}
              <span className="relative hidden size-7 shrink-0 overflow-hidden rounded-full bg-card lg:block">
                <Image src={item.image} alt="" fill sizes="1.75rem" unoptimized={item.image.startsWith("http")} className="object-cover" />
              </span>
              <span className="lg:flex-1">{item.label}</span>
              <span className="hidden text-13 text-subtle tabular-nums lg:inline">{item.count}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
