"use client";

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import BookingButton from "./BookingButton";
import { currency, menu } from "./menu-data";
import { orderPath } from "./order-data";

// Each dish on the table: its menu name, set as the title with one part in italic, and a placeholder
// photo of a plate seen from above — stand-ins from the image library (see public/images/manifest.json),
// not NALA's dishes; replace with the restaurant's own. Description and price come from the menu.
const plates = [
  { name: "Avocado Chaat", title: ["Avocado ", "Chaat", ""], image: "heirloom-tomatoes-with-burrata-on-a-green-plate" },
  { name: "Jhinga Til-Tala", title: ["Jhinga ", "Til-Tala", ""], image: "langoustine-crudo-on-a-pale-blue-plate" },
  { name: "Samosa Chana Chaat", title: ["Samosa ", "Chana", " Chaat"], image: "beetroot-tartare-on-a-black-plate" },
  {
    name: "Kerala Style Scallops Curry",
    title: ["Kerala Style ", "Scallops", " Curry"],
    image: "seared-scallops-with-hazelnuts-on-a-cream-plate",
  },
  { name: "Pani Puri", title: ["Pani ", "Puri", ""], image: "ravioli-with-sage-on-a-white-plate" },
  { name: "Malabar King Fish Curry", title: ["Malabar ", "King Fish", " Curry"], image: "black-cod-with-greens-in-a-white-bowl" },
  { name: "Lamb Tawa Fry", title: ["Lamb ", "Tawa", " Fry"], image: "sliced-duck-breast-on-a-grey-plate" },
  {
    name: "Chocolate Brownie with Vanilla Ice Cream",
    title: ["Chocolate ", "Brownie", ""],
    image: "chocolate-dessert-with-ice-cream-on-a-black-plate",
    // the printed menu gives this one no description
    description: "Warm chocolate brownie with vanilla ice cream.",
  },
];

// The home page's showcase uses the printed menu (menu-data) for each plate's description and
// price; ordering itself (the link) uses the live menu from the restaurant's system.
const dishes = plates.flatMap((plate) =>
  menu.flatMap((course) =>
    course.dishes
      .filter((dish) => dish.name === plate.name)
      .map((dish) => ({
        ...plate,
        image: `/images/${plate.image}.jpg`,
        description: plate.description ?? dish.description,
        price: typeof dish.price === "number" ? dish.price : dish.price[0].price,
        href: orderPath,
      })),
  ),
);

const COUNT = dishes.length;
const STEP = 360 / COUNT; // degrees between plates
const INTERVAL = 6000; // ms between turns while the table turns on its own
const turnEase = "cubic-bezier(0.16, 1, 0.3, 1)";

const mod = (n: number, m: number) => ((n % m) + m) % m;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

gsap.registerPlugin(SplitText);

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4">
      <path d={direction === "left" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} />
    </svg>
  );
}

const roundButton =
  "flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-deep/40 text-white outline-white backdrop-blur-md transition-colors duration-150 ease-brand hover:border-white hover:bg-white hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * The home page banner: a round charcoal stone table on near-black linen, NALA's dishes laid around its rim.
 * Turning the table brings the next plate to the front (facing the copy on desktop, at the top on phones
 * and tablets), and the title, description and price change with it: their lines slide up out of sight
 * behind a mask, and the new ones rise into place the same way. Drag (or swipe) the table to turn it,
 * click a plate, use the arrows at the foot of the banner, or the arrow keys once the banner has focus. It turns on its own
 * every few seconds, pausing while the pointer or focus is on it, and stops once someone turns it
 * themselves; with reduced motion it never moves on its own.
 *
 * Geometry is in CSS custom properties, so it follows the screen: --d is the table's diameter and
 * --front the angle the front plate sits at (0° is to the right, clockwise). Plates sit at multiples of
 * STEP around a ring a third of the diameter out; the table turns to bring plate k to --front, and each
 * plate counter-turns by --front so the one at the front is upright.
 */
export default function HeroTable() {
  // how far the table has turned, in plates; the front plate is the nearest whole number
  const [turn, setTurn] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [auto, setAuto] = useState(true);
  // the dish whose words are showing: it trails the front plate while the old words leave
  const [shown, setShown] = useState(0);
  const paused = useRef(false);
  const root = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const lines = useRef<{ tween?: gsap.core.Tween; splits: SplitText[] }>({ splits: [] });
  const leaving = useRef(false);
  const target = useRef(0);
  const showing = useRef(0);
  const surface = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; last: number; moved: number; from: number; started: boolean; plate: number | null } | null>(
    null,
  );

  const active = mod(Math.round(turn), COUNT);
  const dish = dishes[shown];

  // the table slides in turning and the plates are set down one by one; globals.css hides these parts
  // until this runs (only when scripts run and motion is welcome). The words reveal on their own, below.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const parts = el.querySelectorAll('[data-hero-intro]:not([data-hero-intro="copy"])');
    const show = () => parts.forEach((part) => part.setAttribute("data-revealed", ""));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
    const ctx = gsap.context(() => {
      show();
      gsap.fromTo('[data-hero-intro="linen"]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: "power2.out", clearProps: "all" });
      gsap.fromTo(
        '[data-hero-intro="table"]',
        { autoAlpha: 0, xPercent: 22, rotation: -35 },
        { autoAlpha: 1, xPercent: 0, rotation: 0, duration: 2.2, ease: "expo.out", delay: 0.1, clearProps: "all" },
      );
      gsap.fromTo(
        '[data-hero-intro="plate"]',
        { autoAlpha: 0, scale: 1.12 },
        { autoAlpha: 1, scale: 1, duration: 1.1, ease: "power3.out", stagger: 0.08, delay: 0.55, clearProps: "all" },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const stopLines = () => {
    lines.current.tween?.kill();
    lines.current.splits.forEach((split) => split.revert());
    lines.current = { splits: [] };
  };

  // Splits the dish's title, description and price ([data-mask]) into lines, each inside its own mask,
  // and moves them: up into place from below, or up and out of sight. The split stays once they're in
  // (undoing it would rewrap some lines a little, a visible jump), and is redone from the original words
  // for the next move.
  const moveLines = (direction: "in" | "out", onComplete?: () => void) => {
    stopLines();
    const el = copy.current;
    if (!el) return;
    const splits = [...el.querySelectorAll<HTMLElement>("[data-mask]")].map((node) =>
      SplitText.create(node, { type: "lines", linesClass: "hero-line", mask: "lines" }),
    );
    const targets = splits.flatMap((split) => split.lines);
    const tween =
      direction === "in"
        ? gsap.fromTo(targets, { yPercent: 130 }, { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.07 })
        : gsap.to(targets, { yPercent: -130, duration: 0.45, ease: "power3.in", stagger: 0.035, onComplete });
    lines.current = { tween, splits };
  };

  // each dish's words rise in as they mount (the first once the fonts are in, so the lines split where
  // they'll stay); globals.css keeps them hidden until then
  useLayoutEffect(() => {
    showing.current = shown;
    const el = copy.current;
    if (!el) return;
    if (reducedMotion()) return void el.setAttribute("data-revealed", "");
    let live = true;
    document.fonts.ready.then(() => {
      if (!live) return;
      moveLines("in");
      el.setAttribute("data-revealed", "");
    });
    return () => {
      live = false;
    };
  }, [shown]);

  // when the front plate changes, the words showing leave first; if it changes again meanwhile (a drag
  // past several plates), the latest one is shown once they're gone — or, back where it started, the
  // same words come back in
  useEffect(() => {
    target.current = active;
    if (active === shown || leaving.current) return;
    if (reducedMotion() || !copy.current) return setShown(active);
    leaving.current = true;
    moveLines("out", () => {
      leaving.current = false;
      if (target.current === showing.current) moveLines("in");
      else setShown(target.current);
    });
  }, [active, shown]);

  useEffect(() => stopLines, []);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!paused.current && !drag.current) setTurn((t) => Math.round(t) + 1);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [auto]);

  // someone turned it: no more turning on its own
  const take = () => setAuto(false);
  const step = (by: number) => {
    take();
    setTurn((t) => Math.round(t) + by);
  };
  // the shortest way round to plate k
  const goTo = (k: number) => {
    take();
    setTurn((t) => {
      const at = Math.round(t);
      return at + mod(k - at + COUNT / 2, COUNT) - COUNT / 2;
    });
  };

  // the pointer's angle around the table's centre, in degrees
  const angleAt = (event: PointerEvent) => {
    const box = surface.current!.getBoundingClientRect();
    return (Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2) * 180) / Math.PI;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const plate = (event.target as Element).closest<HTMLElement>("[data-plate]");
    drag.current = {
      id: event.pointerId,
      last: angleAt(event),
      moved: 0,
      from: turn,
      started: false,
      plate: plate ? Number(plate.dataset.plate) : null,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const angle = angleAt(event);
    d.moved += mod(angle - d.last + 180, 360) - 180;
    d.last = angle;
    // a few degrees before it counts as a drag, so a click on a plate stays a click
    if (!d.started && Math.abs(d.moved) < 3) return;
    if (!d.started) {
      d.started = true;
      setDragging(true);
      take();
    }
    // turning the table clockwise brings the plates before the front one round to it
    setTurn(d.from - d.moved / STEP);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (d.started) {
      setDragging(false);
      setTurn((t) => Math.round(t));
    } else if (d.plate !== null) {
      goTo(d.plate);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") step(-1);
    else if (event.key === "ArrowRight" || event.key === "ArrowDown") step(1);
    else return;
    event.preventDefault();
  };

  return (
    <section
      ref={root}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Dishes from our menu"
      onKeyDown={onKeyDown}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      className="relative -mt-header h-svh min-h-[40rem] overflow-hidden bg-night text-white outline-white focus-visible:outline-2 focus-visible:-outline-offset-4 [--d:min(175vw,80svh)] [--front:270deg] sm:[--d:min(150vw,80svh)] lg:min-h-[36rem] lg:[--d:min(140svh,92vw)] lg:[--front:180deg]"
    >
      <h1 className="sr-only">NALA, royal Indian cuisine on King’s Road, Chelsea</h1>

      {/* the linen, drained to the page's near-black so only its folds show; darker still behind the copy */}
      <div data-hero-intro="linen" aria-hidden className="absolute inset-0">
        <Image src="/images/dark-linen-tablecloth.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-night mix-blend-color" />
        <div className="absolute inset-0 bg-night/70" />
        <div className="absolute inset-0 bg-linear-to-b from-night/85 via-night/35 to-transparent lg:bg-linear-to-r lg:via-night/25" />
      </div>

      {/* the table: phones and tablets, centred on the bottom edge below the copy; desktop, to the right,
          its far side off the edge */}
      <div
        data-hero-intro="table"
        className="absolute top-[calc(100%-var(--d)/2)] left-[calc(50%-var(--d)/2)] size-(--d) lg:top-[calc(54%-var(--d)/2)] lg:left-[calc(100%-var(--d)*0.625)]"
      >
        <div
          ref={surface}
          aria-hidden
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={`absolute inset-0 touch-pan-y rounded-full select-none lg:touch-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        >
          {/* the turning part: the stone top and the plates on it */}
          <div
            className="absolute inset-0 motion-reduce:transition-none!"
            style={{
              transform: `rotate(calc(var(--front) - ${turn * STEP}deg))`,
              transition: dragging ? "none" : `transform 1.4s ${turnEase}`,
            }}
          >
            <Image
              src="/images/round-charcoal-stone-table.jpg"
              alt=""
              fill
              draggable={false}
              loading="eager"
              sizes="(min-width: 1024px) 92vw, 165vw"
              className="rounded-full object-cover shadow-[0_3.75rem_7.5rem_rgb(0_0_0/0.6)]"
            />
            {dishes.map((item, i) => (
              <div
                key={item.name}
                data-plate={i}
                className="absolute top-[calc(50%-var(--d)*0.1095)] left-[calc(50%-var(--d)*0.1095)] size-[calc(var(--d)*0.219)]"
                style={{ transform: `rotate(${i * STEP}deg) translateX(calc(var(--d) * 0.3325)) rotate(calc(var(--front) * -1))` }}
              >
                <div data-hero-intro="plate" className="size-full">
                  <div
                    className={`size-full overflow-hidden rounded-full shadow-[0_1.75rem_3rem_rgb(0_0_0/0.5),0_0.375rem_0.875rem_rgb(0_0_0/0.35)] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      i === active ? "scale-[1.26]" : "scale-100"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt=""
                      width={400}
                      height={400}
                      draggable={false}
                      sizes="(min-width: 1024px) 26vw, 36vw"
                      loading="eager"
                      className="size-full scale-[1.08] object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* light across the table from the upper left, its edge falling into shadow, and a thin brass band
              round the rim so the dark stone stands clear of the dark linen; still while the table turns under it */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_34%,rgb(255_226_180/0.16)_0%,transparent_45%),radial-gradient(circle_at_50%_50%,transparent_62%,rgb(0_0_0/0.35)_100%)] shadow-[inset_0_0_0_calc(var(--d)*0.005)_rgb(176_141_87/0.55),inset_0_0_0_calc(var(--d)*0.0065)_rgb(0_0_0/0.4)]" />
        </div>
      </div>

      {/* the copy: phones and tablets, at the top; desktop, centred on the left, clear of the table */}
      <div className="pointer-events-none absolute inset-x-0 top-[calc(var(--spacing-header)+1.5rem)] container-fill sm:top-[calc(var(--spacing-header)+2.5rem)] lg:top-1/2 lg:-translate-y-1/2">
        <div ref={copy} data-hero-intro="copy" className="pointer-events-auto max-w-[34rem] lg:max-w-[min(35rem,calc(100vw-var(--d)*0.625-8rem))]">
          <div className="flex items-center gap-4">
            <p className="text-14 text-white/75 tabular-nums">
              Dish {active + 1} of {COUNT}
            </p>
            <div aria-hidden className="flex gap-1.5">
              {dishes.map((item, i) => (
                <span
                  key={item.name}
                  className={`h-0.5 w-4.5 rounded-full transition-colors duration-700 ease-brand ${i <= active ? "bg-white" : "bg-white/25"}`}
                />
              ))}
            </div>
          </div>

          {/* keyed on the dish, so each one's words mount fresh for their reveal; read out when someone
              turns the table, not while it turns on its own */}
          <div key={dish.name} aria-live={auto ? "off" : "polite"} className="mt-6 sm:mt-8">
            <h2 data-mask className="text-44 leading-[1.02] tracking-[-0.015em] text-balance text-white sm:text-56 lg:text-64">
              {dish.title[0]}
              <em>{dish.title[1]}</em>
              {dish.title[2]}
            </h2>
            <p data-mask className="mt-4 min-h-[3.1em] max-w-[26rem] text-16 leading-[1.55] text-pretty text-white/85 sm:mt-5 sm:text-18">
              {dish.description}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            <Link
              href={dish.href}
              className="group flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-15 font-medium whitespace-nowrap text-deep outline-white transition-colors duration-150 ease-brand hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Order this dish<span className="sr-only">: {dish.name}</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4 transition-transform duration-150 ease-brand group-hover:translate-x-0.5">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
            <BookingButton className="flex h-12 items-center rounded-full border border-white/50 px-6 text-15 font-medium whitespace-nowrap text-white outline-white transition-colors duration-150 ease-brand hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4">
              Reserve a Table
            </BookingButton>
            {/* keyed too: its text changes with the dish, and the reveal splits it */}
            <p key={dish.name} data-mask className="text-15 text-white/70 tabular-nums">
              {currency.format(dish.price)}
            </p>
          </div>
        </div>
      </div>

      {/* the arrows, at the foot of the banner */}
      <div className="absolute bottom-5 left-4 flex gap-2.5 sm:bottom-8 sm:left-10 lg:left-20">
        <button type="button" aria-label="Previous dish" onClick={() => step(-1)} className={roundButton}>
          <Chevron direction="left" />
        </button>
        <button type="button" aria-label="Next dish" onClick={() => step(1)} className={roundButton}>
          <Chevron direction="right" />
        </button>
      </div>
    </section>
  );
}
