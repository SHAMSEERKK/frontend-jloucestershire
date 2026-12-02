"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// `highlight`: what the guest singled out (a dish, or the evening itself), shown as a pill on the card
export type Testimonial = { quote: string; name: string; occasion: string; highlight: string };

const arrowButton =
  "flex size-11 cursor-pointer items-center justify-center rounded-full bg-card text-ink outline-green transition-colors duration-150 ease-brand hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-card/60 disabled:text-ink/25 disabled:hover:bg-card/60";

// a small outlined pill, as under the signature dishes
const chip = "inline-flex h-8 items-center gap-1.5 rounded-full border border-line-strong px-3 text-13 text-ink";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-4"
    >
      <path d={direction === "left" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} />
    </svg>
  );
}

// A row of review cards on native scroll snapping, so swipes, trackpads and the keyboard (the
// track is focusable) all work; the arrows move one card at a time and dim at either end.
export default function TestimonialSlider({ heading, testimonials }: { heading: ReactNode; testimonials: Testimonial[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function updateEdges() {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
  }

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, []);

  function step(direction: 1 | -1) {
    const el = track.current;
    const list = el?.firstElementChild;
    const card = list?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <>
      <div className="flex items-end justify-between gap-6">
        <div>{heading}</div>
        <div data-reveal="rise" className="flex shrink-0 gap-3">
          <button
            type="button"
            aria-label="Previous reviews"
            aria-controls="reviews-track"
            disabled={edges.start}
            onClick={() => step(-1)}
            className={arrowButton}
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            aria-controls="reviews-track"
            disabled={edges.end}
            onClick={() => step(1)}
            className={arrowButton}
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>

      <div
        id="reviews-track"
        data-reveal="rise"
        ref={track}
        role="region"
        aria-label="Guest reviews"
        tabIndex={0}
        onScroll={updateEdges}
        className="relative mt-10 snap-x snap-mandatory overflow-x-auto rounded-3xl outline-green scrollbar-none focus-visible:outline-2 focus-visible:outline-offset-4 sm:mt-12 [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex gap-4 sm:gap-6">
          {testimonials.map((t) => (
            <li key={t.name} className="flex w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <figure className="flex w-full flex-col rounded-3xl border border-line-strong bg-card p-6 sm:p-8">
                {/* the quote mark, and opposite it the review's highlight */}
                <div className="flex items-start justify-between gap-4">
                  <span aria-hidden className="font-heading text-64 leading-[0.6] text-green">
                    &ldquo;
                  </span>
                  <span className={chip}>
                    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className="size-3 shrink-0 text-green">
                      <path d="M8 0c.4 3.9 2.1 6.6 8 8-5.9 1.4-7.6 4.1-8 8-.4-3.9-2.1-6.6-8-8 5.9-1.4 7.6-4.1 8-8Z" />
                    </svg>
                    <span className="sr-only">Highlight: </span>
                    {t.highlight}
                  </span>
                </div>
                <blockquote className="mt-4 flex-1">
                  <p className="font-heading text-24 leading-snug text-pretty text-ink">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  {/* the guest's initial, in a green circle */}
                  <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint font-heading text-20 text-green">
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block text-15 font-medium text-ink">{t.name}</span>
                    <span className="block text-14 text-subtle">{t.occasion}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
