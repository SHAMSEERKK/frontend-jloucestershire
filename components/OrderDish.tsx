"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Chilli } from "./MenuDish";
import { currency } from "./menu-data";
import { itemLabel, type OrderDishData, type OrderItem } from "./order-data";
import QuantityStepper from "./QuantityStepper";

export type { OrderDishData };

const dietLabel = { veg: "Veg", vegan: "Vegan" };
const spiceLabel = { 1: "Spiced", 2: "Hot" };

// the Add button takes exactly the stepper's place (two 40px buttons, the count and a border), so
// nothing shifts when one turns into the other
const addButton =
  "flex h-[calc(2.5rem+2px)] w-[calc(7rem+2px)] cursor-pointer items-center justify-center gap-2 rounded-full border border-line-strong text-14 font-medium text-ink outline-green transition-colors duration-150 ease-brand hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2";

// Add, or − quantity + once it's in the cart. Keyboard focus follows the swap: from Add to the
// stepper's +, and back to Add when its last one is taken away.
function ItemAction({
  item,
  quantity,
  onAdd,
}: {
  item: OrderItem;
  quantity: number;
  onAdd: (item: OrderItem) => void;
}) {
  const label = itemLabel(item);
  const wrap = useRef<HTMLDivElement>(null);
  const refocus = useRef<"stepper" | "add" | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (refocus.current === "stepper" && quantity > 0) {
      el?.querySelector<HTMLButtonElement>('[aria-label^="Add one"]')?.focus();
      refocus.current = null;
    } else if (refocus.current === "add" && quantity === 0) {
      el?.querySelector<HTMLButtonElement>("button")?.focus();
      refocus.current = null;
    }
  }, [quantity]);

  // the stepper's − on the last one takes the item out of the cart
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (quantity === 1 && (event.target as Element).closest('[aria-label^="Remove"]')) refocus.current = "add";
  };

  if (!item.available) {
    // switched off for the day in the admin portal: shown, but not orderable
    return (
      <span className="flex h-10 shrink-0 items-center justify-center rounded-full border border-line px-4 text-12 font-medium tracking-widest text-subtle uppercase">
        Unavailable
      </span>
    );
  }

  return (
    <div ref={wrap} onClickCapture={onClickCapture} className="shrink-0">
      {quantity > 0 ? (
        <QuantityStepper
          itemKey={item.key}
          quantity={quantity}
          label={label}
          className="transition-[opacity,scale] duration-300 ease-brand starting:opacity-0 motion-safe:starting:scale-90"
        />
      ) : (
        <button
          type="button"
          aria-label={`Add ${label} to your order`}
          onClick={() => {
            refocus.current = "stepper";
            onAdd(item);
          }}
          className={addButton}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden className="size-3">
            <path d="M3 8h10M8 3v10" />
          </svg>
          Add
        </button>
      )}
    </div>
  );
}

const price = "text-16 font-medium text-ink tabular-nums";

// One dish on the order page, as a card like the home page's signature dishes: an outlined, rounded card
// with the photo running edge to edge across its top, then the name with its Veg / Vegan mark and
// chillies, the description, and the price and Add along the foot. A dish with choices (chicken or
// mutton) has a line, price and Add for each. `eager` loads the photo straight away, for the first cards.
// Until the browser's cart has been read (`quantityOf` gives 0) every line shows Add, which still works.
export default function OrderDish({
  dish,
  quantityOf,
  onAdd,
  eager = false,
  refined = false,
}: {
  dish: OrderDishData;
  quantityOf: (key: string) => number;
  onAdd: (item: OrderItem) => void;
  eager?: boolean;
  /** the guest has searched or filtered: a card shown from now on just fades up (see RevealController) */
  refined?: boolean;
}) {
  const inCart = dish.items.some((item) => quantityOf(item.key) > 0);
  // fixed when the card mounts, so cards already on the page keep their full reveal
  const [quick] = useState(refined);

  return (
    <li
      data-reveal="card"
      data-reveal-quick={quick ? "" : undefined}
      data-in-cart={inCart ? "" : undefined}
      className="group/dish flex flex-col overflow-hidden rounded-3xl border border-line-strong transition-colors duration-200 ease-brand hover:border-ink/40 data-in-cart:border-green"
    >
      {/* no inset: the card's corners and border frame the photo; the words come first for screen
          readers, the photo shows first */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-24 leading-snug text-ink">
          {dish.name}
          {/* after a space rather than a margin, so marks that wrap start flush with the name */}
          {(dish.diet || dish.spice) && " "}
          {(dish.diet || dish.spice) && (
            <span className="ml-1 inline-flex items-center gap-2 align-[0.15em] font-sans text-12 font-medium tracking-widest text-green uppercase">
              {dish.diet && <span>{dietLabel[dish.diet]}</span>}
              {dish.spice && (
                <span role="img" aria-label={spiceLabel[dish.spice]} className="inline-flex">
                  {Array.from({ length: dish.spice }, (_, i) => (
                    <Chilli key={i} className="size-3.5" />
                  ))}
                </span>
              )}
            </span>
          )}
        </h3>
        {dish.description && (
          <p className="mt-2 line-clamp-3 text-14 leading-[1.55] text-pretty text-body">{dish.description}</p>
        )}

        {/* price and Add along the foot, so cards side by side line up */}
        <div className="mt-auto pt-5">
          <ul className="border-t border-line pt-4">
            {dish.items.map((item) => (
              <li key={item.key} className="flex items-center justify-between gap-3 not-first:mt-2.5">
                <p className="flex min-w-0 items-baseline gap-2.5">
                  {/* one width for every choice, so the prices under each other line up */}
                  {item.choice && <span className="min-w-18 truncate text-15 text-body">{item.choice}</span>}
                  <span className={price}>{currency.format(item.price)}</span>
                </p>
                <ItemAction item={item} quantity={quantityOf(item.key)} onAdd={onAdd} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div data-card-photo className="relative order-first aspect-[4/3] overflow-hidden bg-mint">
        <div className="absolute inset-0 transition-[scale] duration-700 ease-brand motion-safe:group-hover/dish:scale-105">
          {/* the dish photo from the admin portal (a full URL, served as is) or a placeholder */}
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 34vw, (min-width: 640px) 46vw, 92vw"
            unoptimized={dish.image.startsWith("http")}
            className="object-cover"
          />
        </div>
        {/* a tick on the photo marks a dish that's in the cart */}
        {inCart && (
          <span
            aria-hidden
            className="absolute top-3 right-3 flex size-7 items-center justify-center rounded-full bg-primary text-on-primary shadow-[0_0.25rem_0.75rem_rgb(0_0_0/0.4)] transition-[opacity,scale] duration-300 ease-brand starting:opacity-0 motion-safe:starting:scale-0"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
              <path d="m3.5 8.5 3 3 6-7" />
            </svg>
          </span>
        )}
      </div>
    </li>
  );
}
