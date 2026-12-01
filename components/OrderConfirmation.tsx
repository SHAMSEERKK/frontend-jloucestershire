"use client";

import Link from "next/link";
import DishThumb from "./DishThumb";
import Confirmation, { Arrow, CallUs, ConfirmationPending, primaryButton, secondaryButton } from "./Confirmation";
import { itemCount } from "./FloatingCart";
import { useHandoff } from "./handoff";
import { currency } from "./menu-data";
import { itemLabel, orderHandoff, orderPath } from "./order-data";
import { OrderStatusSteps, trackHref, useTrackedOrder } from "./order-tracking";
import type { OrderStatus } from "./rms-api";

// The order thank-you page's content: the order checkout just handed over, read back as a receipt.
export default function OrderConfirmation() {
  const order = useHandoff(orderHandoff);

  if (order === undefined) return <ConfirmationPending />;

  // nothing handed over, or an order kept in an older shape this page can't read
  if (
    !order ||
    typeof order.reference !== "string" ||
    typeof order.name !== "string" ||
    typeof order.address !== "string" ||
    !Array.isArray(order.lines)
  ) {
    return (
      <Confirmation
        eyebrow="Order Online"
        title="No order to show"
        intro={
          <>
            Your order appears here just after you place it. To order, use the button below or call us on <CallUs />.
          </>
        }
        actions={
          <>
            <Link href={orderPath} className={primaryButton}>
              Order Online
              <Arrow />
            </Link>
            <Link href="/menu" className={secondaryButton}>
              View the Menu
            </Link>
          </>
        }
      />
    );
  }

  const rows: [string, string][] = [
    ["Order number", order.reference],
    // already one line: the checkout joins the lines it was typed on
    ["Deliver to", order.address],
    ["Name", order.name],
    ["WhatsApp", order.whatsapp],
    ["Email", order.email],
  ];

  const count = order.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <Confirmation
      eyebrow="Order received"
      title={`Thank you, ${order.name.trim().split(/\s+/)[0]}.`}
      intro={
        <>
          Your order <span className="whitespace-nowrap text-ink">{order.reference}</span> is with the restaurant.
          We&rsquo;ve emailed you a confirmation with a private link to follow it.
        </>
      }
      rows={rows}
      actions={
        <>
          <Link href={orderPath} className={primaryButton}>
            Order Again
            <Arrow />
          </Link>
          <Link href="/" className={secondaryButton}>
            Back to Home
          </Link>
        </>
      }
    >
      <div className="mt-8">
        {order.trackingToken ? (
          <LiveProgress token={order.trackingToken} initial={order.status} />
        ) : (
          <OrderStatusSteps status={order.status} />
        )}
      </div>
      {order.trackingToken && (
        <p className="mt-4 text-14 text-body">
          <Link
            href={trackHref(order.trackingToken)}
            className="text-ink underline decoration-green/40 underline-offset-4 hover:decoration-green"
          >
            Track your order
          </Link>{" "}
          — the same private link as in your email.
        </p>
      )}

      {/* the receipt: what was ordered and what it comes to. No reveal: it's read from the browser
          after the page has loaded, so it shows as it arrives */}
      <section aria-labelledby="receipt" className="mt-8 rounded-2xl bg-card px-5 py-6 text-left sm:px-7">
        <div className="flex items-center justify-between gap-6">
          <h2
            id="receipt"
            className="flex items-center gap-2.5 font-sans text-12 font-medium tracking-widest text-green uppercase"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-green" />
            Your order
          </h2>
          <p className="text-12 text-subtle tabular-nums">{itemCount(count)}</p>
        </div>

        <ul className="mt-4 border-t border-line">
          {order.lines.map((line, i) => (
            <li key={i} className="flex items-center gap-4 border-b border-line py-3">
              {/* an order kept from before photos were added has none */}
              {line.image && <DishThumb src={line.image} className="w-10 sm:w-11" />}
              <div className="min-w-0 flex-1">
                <p className="text-16 leading-[1.4] text-pretty break-words text-ink">
                  <span className="text-green tabular-nums">{line.quantity} &times;</span> {itemLabel(line)}
                </p>
                {line.quantity > 1 && (
                  <p className="mt-0.5 text-12 text-subtle tabular-nums">{currency.format(line.price)} each</p>
                )}
              </div>
              <p className="shrink-0 text-16 text-ink tabular-nums">{currency.format(line.price * line.quantity)}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-4 text-14 text-body">
          <div className="flex justify-between gap-4">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{currency.format(order.subtotal)}</dd>
          </div>
          <div className="mt-2 flex justify-between gap-4">
            <dt>Delivery</dt>
            <dd className="tabular-nums">{order.deliveryFee ? currency.format(order.deliveryFee) : "Free"}</dd>
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line-strong pt-3">
            <dt className="text-12 font-medium tracking-widest text-green uppercase">Total</dt>
            <dd className="font-heading text-32 text-ink tabular-nums">{currency.format(order.total)}</dd>
          </div>
        </dl>

        <p className="mt-4 border-t border-line pt-4 text-14 text-pretty text-body">{order.payment}</p>
      </section>

      <p className="mt-6 text-14 text-pretty text-body">
        Need to change anything? Call us on <CallUs />.
      </p>
    </Confirmation>
  );
}

// The order's live status, from the restaurant's system (the first status is the one checkout got).
function LiveProgress({ token, initial }: { token: string; initial: OrderStatus }) {
  const tracked = useTrackedOrder(token);
  const order = tracked.state === "ready" ? tracked.order : null;
  return <OrderStatusSteps status={order?.status ?? initial} reason={order?.cancellation_reason} />;
}
