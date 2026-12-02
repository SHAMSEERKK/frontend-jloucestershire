"use client";

import { useCart } from "./cart";
import { useOpenCart } from "./CartDrawer";
import { BagIcon, itemCount } from "./FloatingCart";

// The round count on a cart icon: green, hidden while empty and before the browser's cart has
// been read. It's keyed on the count, so each change mounts it afresh and it settles from a little
// larger (a bump; none with reduced motion).
function CountBadge({ count, className = "" }: { count: number; className?: string }) {
  return (
    <span
      key={count}
      aria-hidden
      className={`pointer-events-none absolute flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1 on-hero:bg-white on-hero:text-deep text-11 leading-none font-medium text-on-primary tabular-nums transition-[scale] duration-300 ease-brand starting:scale-150 motion-reduce:transition-none ${className}`}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

/**
 * The header's way into the cart drawer. `framed` gives it the round outline it wears beside the
 * Reserve button; without, it's a bare icon like the phone menu button. The caller sets its display
 * (flex, or hidden sm:flex) so it can be shown at some widths only.
 */
export default function CartButton({ framed = false, className = "" }: { framed?: boolean; className?: string }) {
  const { ready, count } = useCart();
  const openCart = useOpenCart();
  const shown = ready && count > 0;

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={shown ? `Open your order, ${itemCount(count)}` : "Open your order"}
      onClick={openCart}
      className={`relative shrink-0 cursor-pointer items-center justify-center rounded-full text-ink outline-green transition-colors duration-150 ease-brand hover:text-green focus-visible:outline-2 ${
        framed
          ? "size-10 border border-line-strong hover:border-green focus-visible:outline-offset-4 on-hero:border-white/50 on-hero:text-white on-hero:outline-white on-hero:hover:border-white on-hero:hover:text-white"
          : "size-11 focus-visible:-outline-offset-2 on-hero:text-white on-hero:hover:text-white"
      } ${className}`}
    >
      <BagIcon className={framed ? "size-5" : "size-6"} />
      {shown && <CountBadge count={count} className={framed ? "-top-1 -right-1" : "top-1 right-0"} />}
    </button>
  );
}
