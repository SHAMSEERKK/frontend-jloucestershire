"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { removeFromCart, useCart } from "./cart";
import { Arrow, primaryButton, secondaryButton } from "./Confirmation";
import DishThumb from "./DishThumb";
import FloatingCart, { BagIcon, itemCount } from "./FloatingCart";
import { label } from "./form-styles";
import { currency } from "./menu-data";
import { checkoutPath, itemLabel, orderPath, type OrderSettings } from "./order-data";
import QuantityStepper from "./QuantityStepper";

const OpenCartContext = createContext<() => void>(() => {});

/** Opens the cart drawer from anywhere inside the layout. */
export const useOpenCart = () => useContext(OpenCartContext);

// £15 rather than £15.00 in a sentence
const amount = (n: number) => (Number.isInteger(n) ? `£${n}` : currency.format(n));

// What delivery costs and how guests pay, and, below the minimum, how much more it takes: a green
// bar fills toward the minimum as dishes are added.
function DeliveryNote({ subtotal, settings: orderSettings }: { subtotal: number; settings: OrderSettings }) {
  const short = Math.round((orderSettings.deliveryMinimum - subtotal) * 100) / 100;
  return (
    <div className="mt-1.5 text-14 leading-[1.5] text-pretty text-body">
      <p>
        Delivery {amount(orderSettings.deliveryFee)} · minimum order {amount(orderSettings.deliveryMinimum)}
      </p>
      <p className="text-subtle">{orderSettings.payment}</p>
      {short > 0 && (
        <div className="mt-3">
          <p className="flex items-center gap-2.5 text-ink">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-green" />
            Add {currency.format(short)} more to reach the minimum.
          </p>
          <div aria-hidden className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-mint">
            <div
              className="h-full rounded-full bg-green transition-[width] duration-300 ease-brand motion-reduce:transition-none"
              style={{ width: `${(subtotal / orderSettings.deliveryMinimum) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// A bag in a soft green circle, for the empty cart.
function EmptyIcon() {
  return (
    <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-mint text-green">
      <BagIcon className="size-7" />
    </span>
  );
}

// Tells screen readers how the order stands each time something is added or taken away, wherever
// that happens (the order page, the drawer, the checkout, another tab). Quiet on page load.
function CartStatus({ ready, count, subtotal }: { ready: boolean; count: number; subtotal: number }) {
  const [message, setMessage] = useState("");
  const previous = useRef<number | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (previous.current !== null && previous.current !== count) {
      setMessage(count ? `Your order: ${itemCount(count)}, ${currency.format(subtotal)}` : "Your order is empty");
    }
    previous.current = count;
  }, [ready, count, subtotal]);

  return (
    <p role="status" className="sr-only">
      {message}
    </p>
  );
}

// usePathname can suspend under cacheComponents (see Nav), so it's read inside a Suspense boundary.
// Closes the drawer when the page changes underneath it (the browser's back button, say).
function CloseOnNavigate({ close }: { close: () => void }) {
  const pathname = usePathname();
  useEffect(() => close(), [pathname, close]);
  return null;
}

// The site-wide cart, wrapping the layout like BookingDialog: a drawer from the right with what's in
// the order, opened by the header's cart button and the floating order bar; and the floating bar
// itself. A native modal <dialog>: focus stays inside, Escape or a click beside it closes it, focus
// returns to the button that opened it, and the page underneath doesn't scroll.
export default function CartDrawer({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pressedBackdrop = useRef(false);
  const { ready, lines, count, subtotal, settings, unavailable } = useCart();

  const open = useCallback(() => {
    const el = dialog.current;
    if (!el || el.open) return;
    el.showModal();
    document.documentElement.classList.add("overflow-hidden");
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);

  // to the order page, or, already there, back to it by just closing
  const browse = (event: MouseEvent) => {
    if (window.location.pathname === orderPath) event.preventDefault();
    close();
  };

  // Taking a line away (Remove, or − on the last one) removes the button that had focus; rather than
  // drop focus out of the drawer, move it to the heading.
  useEffect(() => {
    const el = dialog.current;
    if (el?.open && !el.contains(document.activeElement)) heading.current?.focus();
  }, [lines.length]);

  return (
    <OpenCartContext value={open}>
      {children}
      <FloatingCart onOpen={open} />
      <CartStatus ready={ready} count={count} subtotal={subtotal} />
      <Suspense fallback={null}>
        <CloseOnNavigate close={close} />
      </Suspense>
      <dialog
        ref={dialog}
        aria-labelledby="cart-title"
        onClose={() => document.documentElement.classList.remove("overflow-hidden")}
        // close on a click that starts and ends on the backdrop (the drawer's content fills the dialog)
        onPointerDown={(e) => (pressedBackdrop.current = e.target === e.currentTarget)}
        onClick={(e) => {
          if (pressedBackdrop.current && e.target === e.currentTarget) close();
        }}
        className="inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-full overflow-hidden bg-background p-0 text-ink translate-x-full transition-[translate,display,overlay] transition-discrete duration-300 ease-brand backdrop:bg-ink/40 backdrop:backdrop-blur-xs open:translate-x-0 starting:open:translate-x-full motion-reduce:transition-none sm:max-w-md sm:rounded-l-3xl"
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 pt-6 pb-5 sm:px-7 sm:pt-7">
            <div className="min-w-0">
              <p className={label}>Online Order</p>
              <h2
                ref={heading}
                id="cart-title"
                tabIndex={-1}
                className="mt-2 text-40 leading-[1.1] text-ink focus:outline-none"
              >
                Your Order
              </h2>
              {/* the line holds its place until the browser's cart has been read */}
              <p className="mt-1 h-[1.5em] text-14 text-body tabular-nums">{ready && count > 0 && itemCount(count)}</p>
            </div>
            <button
              type="button"
              aria-label="Close your order"
              onClick={close}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-mint text-ink outline-green transition-colors duration-150 ease-brand hover:bg-mint-strong focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden className="size-4">
                <path d="m4 4 8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7">
            {!ready ? null : lines.length ? (
              <ul>
                {lines.map(({ item, quantity, total }) => (
                  <li key={item.key} className="flex gap-4 border-b border-line py-5 last:border-b-0">
                    {/* in from the left by the outline's overhang */}
                    <DishThumb src={item.image} className="w-14 sm:w-16" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="min-w-0 text-22 leading-snug text-pretty text-ink">{itemLabel(item)}</h3>
                        <p className="shrink-0 text-16 font-medium text-ink tabular-nums">{currency.format(total)}</p>
                      </div>
                      <p className="mt-0.5 text-14 text-subtle tabular-nums">{currency.format(item.price)} each</p>
                      <div className="mt-3 flex items-center justify-between gap-4">
                        <QuantityStepper itemKey={item.key} quantity={quantity} label={itemLabel(item)} />
                        <button
                          type="button"
                          aria-label={`Remove ${itemLabel(item)} from your order`}
                          onClick={() => removeFromCart(item.key)}
                          className="-mr-2 flex h-10 cursor-pointer items-center rounded-full px-3 text-14 text-subtle underline-offset-4 outline-green transition-colors duration-150 ease-brand hover:text-green hover:underline focus-visible:outline-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex min-h-full flex-col items-center justify-center py-12 text-center">
                <EmptyIcon />
                <h3 className="mt-6 text-32 text-ink">Your order is empty</h3>
                <p className="mt-2 max-w-72 text-16 leading-[1.5] text-pretty text-body">
                  Pick a few dishes from the menu and we&rsquo;ll cook them fresh for you.
                </p>
                <Link href={orderPath} onClick={browse} className={`${primaryButton} mt-7`}>
                  Order Online
                  <Arrow />
                </Link>
              </div>
            )}
          </div>

          {ready && lines.length > 0 && (
            <div className="shrink-0 border-t border-line px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-7 sm:pb-7">
              <div className="flex items-baseline justify-between gap-4">
                <p className={label}>Subtotal</p>
                <p className="text-20 font-medium text-ink tabular-nums">{currency.format(subtotal)}</p>
              </div>
              {settings && <DeliveryNote subtotal={subtotal} settings={settings} />}
              {unavailable > 0 && (
                <p className="mt-2 text-14 text-pretty text-body">
                  {unavailable === 1 ? "One item in your cart is" : `${String(unavailable)} items in your cart are`} no
                  longer available and won&rsquo;t be ordered.
                </p>
              )}
              <div className="mt-5 grid gap-2.5">
                <Link href={checkoutPath} onClick={close} className={`${primaryButton} w-full justify-center`}>
                  Checkout
                  <Arrow />
                </Link>
                <Link href={orderPath} onClick={browse} className={`${secondaryButton} w-full justify-center`}>
                  Add more dishes
                </Link>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </OpenCartContext>
  );
}
