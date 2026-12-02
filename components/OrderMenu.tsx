"use client";

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { addToCart, useCart } from "./cart";
import { secondaryButton } from "./Confirmation";
import { Chilli } from "./MenuDish";
import { currency } from "./menu-data";
import OrderCategories from "./OrderCategories";
import { reloadMenu, useOrderMenu, type OrderCourse, type OrderDishData, type OrderItem } from "./order-data";
import OrderDish from "./OrderDish";
import PageBanner from "./PageBanner";
import { useRevealReady } from "./RevealController";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : word.endsWith("sh") ? "es" : "s"}`;
// £15 rather than £15.00 in a sentence
const amount = (n: number) => (Number.isInteger(n) ? `£${n}` : currency.format(n));

// lower case, without accents or apostrophes, so "nalas" finds "Nala’s"
const normalise = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "");

// what a search looks through for each dish: its name, description, choices and category
const buildSearchText = (courses: OrderCourse[]) =>
  new Map(
    courses.flatMap((course) =>
      course.dishes.map((dish) => [
        dish.key,
        normalise([dish.name, dish.description, ...dish.items.map((item) => item.choice), course.name].join(" ")),
      ]),
    ),
  );

const noCourses: OrderCourse[] = [];

const matches = (dish: OrderDishData, words: string[], vegOnly: boolean, searchText: Map<string, string>) =>
  (!vegOnly || dish.vegetarian) && words.every((word) => searchText.get(dish.key)?.includes(word));

/**
 * The order page: a short photo banner with the search and a vegetarian filter, the categories as a row
 * of pills (sticky, the one way round the menu), then each category's dishes as a clean list you add to
 * the order from. `children` follows the dishes (the allergen note).
 */
export default function OrderMenu({ children }: { children?: ReactNode }) {
  const cart = useCart();
  // the branch's menu from the restaurant's system (products, prices, availability, delivery terms)
  const menu = useOrderMenu();
  const orderCourses = menu.status === "ready" ? menu.courses : noCourses;
  const settings = menu.status === "ready" ? menu.settings : null;
  const searchText = useMemo(() => buildSearchText(orderCourses), [orderCourses]);
  const allDishes = orderCourses.reduce((sum, course) => sum + course.dishes.length, 0);
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const filtered = useRef(false);
  // once the guest searches or filters, dishes that come back just fade up rather than replaying the reveal
  const [refined, setRefined] = useState(false);
  const id = useId();
  // the page's reveals wait for this component to commit (data-reveal-wait on its <main>)
  useRevealReady();

  const refine = () => {
    filtered.current = true;
    setRefined(true);
  };

  const words = normalise(query).split(/\s+/).filter(Boolean);
  const filtering = words.length > 0 || vegOnly;
  const courses = orderCourses.map((course) => ({
    ...course,
    shown: course.dishes.filter((dish) => matches(dish, words, vegOnly, searchText)),
  }));
  const shownCount = courses.reduce((sum, course) => sum + course.shown.length, 0);

  // the categories list only categories with dishes showing, with how many (a new list only when that changes)
  const shownIds = courses.flatMap((course) => (course.shown.length ? `${course.id}:${course.shown.length}` : [])).join(" ");
  const categories = useMemo(() => {
    const counts = new Map(shownIds.split(" ").map((entry) => entry.split(":") as [string, string]));
    return orderCourses
      .filter((course) => counts.has(course.id))
      .map((course) => ({
        id: course.id,
        label: course.short ?? course.name,
        image: course.image,
        count: Number(counts.get(course.id)),
      }));
  }, [shownIds, orderCourses]);

  // Says things out loud for screen readers. Cleared first so the same words twice are read twice.
  const announce = (message: string) => {
    setAnnouncement("");
    requestAnimationFrame(() => setAnnouncement(message));
  };

  // the number of dishes found, once typing pauses
  useEffect(() => {
    if (!filtered.current) return;
    const found = shownCount ? `${plural(shownCount, "dish")} found` : "No dishes match";
    const message = filtering ? found : "Showing all dishes";
    const timer = setTimeout(() => announce(message), 700);
    return () => clearTimeout(timer);
  }, [filtering, shownCount, query, vegOnly]);

  // nothing said here: the site-wide cart status (CartDrawer) tells how the order stands after every change
  const add = (item: OrderItem) => {
    if (item.available) addToCart(item.key);
  };

  const clearAll = () => {
    refine();
    setQuery("");
    setVegOnly(false);
    searchRef.current?.focus();
  };

  return (
    <>
      <p role="status" className="sr-only">
        {announcement}
      </p>

      {/* placeholder photo — a stand-in from the image library */}
      <PageBanner
        image="/images/the-counter-from-the-diners-side-chefs-working-at-the-pass.jpg"
        page="Order Online"
        title={
          <>
            Order <em>online</em>
          </>
        }
        intro="The whole menu, cooked to order and brought to your door."
        size="short"
        aside={
          // search and the vegetarian filter
          <div data-reveal="rise" data-reveal-own className="lg:ml-auto lg:max-w-104">
            <div className="flex gap-2 sm:gap-3">
              <div className="relative min-w-0 flex-1">
                <label htmlFor={`${id}-search`} className="sr-only">
                  Search dishes
                </label>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-4 z-10 size-4 -translate-y-1/2 text-subtle"
                >
                  <circle cx="7" cy="7" r="4.5" />
                  <path d="m10.5 10.5 3.5 3.5" />
                </svg>
                <input
                  ref={searchRef}
                  id={`${id}-search`}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    refine();
                    setQuery(e.target.value);
                  }}
                  placeholder="Search dishes"
                  autoComplete="off"
                  enterKeyHint="search"
                  className="block h-12 w-full appearance-none rounded-full border border-line-strong bg-background/50 pr-12 pl-11 text-16 text-ink backdrop-blur-md transition-colors duration-150 ease-brand placeholder:text-subtle hover:border-subtle focus:border-green focus:bg-background focus:ring-3 focus:ring-green/15 focus:outline-none lg:text-14 [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery("");
                      searchRef.current?.focus();
                    }}
                    className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center rounded-full text-body outline-green transition-colors duration-150 ease-brand hover:text-green focus-visible:outline-2 focus-visible:-outline-offset-2"
                  >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden className="size-3.5">
                      <path d="m4 4 8 8M12 4l-8 8" />
                    </svg>
                  </button>
                )}
              </div>
              <button
                type="button"
                aria-pressed={vegOnly}
                onClick={() => {
                  refine();
                  setVegOnly(!vegOnly);
                }}
                className="group flex h-12 shrink-0 cursor-pointer items-center gap-2.5 rounded-full border border-line-strong bg-background/50 px-4 text-14 font-medium text-ink outline-green backdrop-blur-md transition-colors duration-150 ease-brand hover:border-subtle focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-primary sm:px-5"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-green group-aria-pressed:bg-on-primary" />
                Vegetarian
              </button>
            </div>
          </div>
        }
      >
        {/* the branch's delivery terms, set in the admin portal (they arrive after load: no reveal) */}
        <p className="mt-2 min-h-[1.6em] max-w-[34rem] text-16 leading-[1.6] text-pretty text-body">
          {settings &&
            `Delivery is ${amount(settings.deliveryFee)} on orders of ${amount(settings.deliveryMinimum)} or more. ${settings.payment}`}
        </p>
        <p data-reveal="rise" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-12 text-body">
          <span className="flex items-center gap-2">
            <Chilli className="size-3 text-green" />
            Spiced
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-flex text-green">
              <Chilli className="size-3" />
              <Chilli className="size-3" />
            </span>
            Hot
          </span>
          <span className="flex items-center gap-2">
            <span className="text-12 font-medium tracking-widest text-green uppercase">Veg</span>
            Vegetarian
          </span>
        </p>
      </PageBanner>

      {/* the categories stick for as long as this wrapper is under the header: a bar above the dishes on
          phones and tablets, a list beside them on desktop */}
      <div className="container-fill pb-section lg:grid lg:grid-cols-12 lg:gap-x-10 lg:pt-12">
        {categories.length > 0 && <OrderCategories items={categories} />}

        {/* a flow root, so margins inside can't collapse through it */}
        <div className="flow-root lg:col-span-9">
          {menu.status === "loading" && (
            <p role="status" className="mt-10 text-16 text-body">
              Loading the menu…
            </p>
          )}
          {menu.status === "error" && (
            <div role="alert" className="mt-10 rounded-3xl border border-line-strong px-6 py-10 text-center">
              <p className="font-heading text-22 text-ink">The menu isn&rsquo;t available right now</p>
              <p className="mx-auto mt-2 max-w-100 text-14 text-pretty text-body">{menu.message}</p>
              <button type="button" onClick={reloadMenu} className={`${secondaryButton} mx-auto mt-6 cursor-pointer`}>
                Try again
              </button>
            </div>
          )}
          {settings && !settings.accepting && (
            <p role="status" className="mt-8 rounded-2xl bg-mint px-4 py-3 text-16 text-pretty text-ink">
              We&rsquo;re not taking online orders right now. You can still browse the menu, or call us to order.
            </p>
          )}
          {filtering && (
            <div className="mt-6 flex items-baseline justify-between gap-4 text-14 text-body">
              <p className="tabular-nums">
                {shownCount} of {plural(allDishes, "dish")}
                {vegOnly && <span className="text-subtle"> · vegetarian and vegan</span>}
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="-my-2.5 inline-flex h-10 shrink-0 cursor-pointer items-center text-ink underline decoration-green/40 underline-offset-4 outline-green transition-colors duration-150 ease-brand hover:text-green focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Show all
              </button>
            </div>
          )}

          {filtering && !shownCount && (
            <div className="mt-8 rounded-3xl border border-line-strong px-6 py-12 text-center">
              <p className="font-heading text-32 text-ink">No dishes match</p>
              <p className="mx-auto mt-2 max-w-88 text-14 text-pretty text-body">
                {query.trim() ? <>Nothing on the menu matches &ldquo;{query.trim()}&rdquo;</> : "Nothing matches"}
                {vegOnly && query.trim() ? " among the vegetarian dishes" : ""}. Try another word, or see everything.
              </p>
              <button type="button" onClick={clearAll} className={`${secondaryButton} mx-auto mt-6 cursor-pointer`}>
                Show all dishes
              </button>
            </div>
          )}

          {/* hidden categories keep their place (and id), so the category links still find them */}
          <div className="mt-10 flex flex-col gap-14 sm:mt-14 sm:gap-20 lg:mt-0">
            {courses.map((course, i) => (
              // scroll margins clear the compact header and the stuck categories strip under it
              <section
                key={course.id}
                id={course.id}
                hidden={!course.shown.length}
                aria-labelledby={`${course.id}-name`}
                className="scroll-mt-[calc(var(--spacing-header-compact)+6rem)] lg:scroll-mt-[calc(var(--spacing-header-compact)+2rem)]"
              >
                <div className="mb-6 flex items-end justify-between gap-6 sm:mb-8">
                  {/* takes focus when its category is chosen in the bar */}
                  <h2
                    id={`${course.id}-name`}
                    data-reveal="lines"
                    tabIndex={-1}
                    className="text-36 leading-[1.1] text-balance text-ink outline-none sm:text-44"
                  >
                    {course.name}
                  </h2>
                  <p data-reveal="rise" className="shrink-0 pb-1.5 text-14 text-subtle tabular-nums">
                    {plural(course.shown.length, "dish")}
                  </p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                  {course.shown.map((dish, index) => (
                    <OrderDish
                      key={dish.key}
                      dish={dish}
                      quantityOf={cart.quantityOf}
                      onAdd={add}
                      // the first rows are in view as the page opens
                      eager={i < 2 && index < 4}
                      refined={refined}
                    />
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {children && <div className="mt-16 sm:mt-20">{children}</div>}
        </div>
      </div>
    </>
  );
}
