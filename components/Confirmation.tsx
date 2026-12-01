import type { ReactNode } from "react";
import { details } from "./restaurant-details";
import { PhoneLink } from "./site-contact";

// the site's standard buttons, as pills: solid green, then outlined
export const primaryButton =
  "group flex h-12 items-center gap-2.5 rounded-full bg-primary px-6 text-15 font-medium whitespace-nowrap text-on-primary outline-green transition-colors duration-150 ease-brand hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4";
export const secondaryButton =
  "flex h-12 items-center rounded-full border border-line-strong px-6 text-15 font-medium whitespace-nowrap text-ink outline-green transition-colors duration-150 ease-brand hover:border-green hover:text-green focus-visible:outline-2 focus-visible:outline-offset-4";

export function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-4 transition-transform duration-150 ease-brand group-hover:translate-x-0.5"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function CallUs() {
  // the restaurant's number as managed in the admin portal
  return <PhoneLink className="whitespace-nowrap text-ink transition-colors duration-150 ease-brand hover:text-green" />;
}

/** Holds the space while the page hydrates, before the browser's copy of the form is read. */
export function ConfirmationPending() {
  return <div aria-hidden className="min-h-96" />;
}

type ConfirmationProps = {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  /** what the guest sent, as label and value */
  rows?: [string, string][];
  /** after the rows */
  children?: ReactNode;
  actions: ReactNode;
};

// Content of the thank-you pages, on the page cover's green card: what the guest sent, read back to
// them on a white card, and where to go next.
export default function Confirmation({ eyebrow, title, intro, rows, children, actions }: ConfirmationProps) {
  return (
    <>
      <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green uppercase">{eyebrow}</p>
      <h1 data-reveal="rise" className="mt-3 text-48 text-balance text-ink sm:text-56">{title}</h1>
      <p data-reveal="rise" className="mx-auto mt-4 max-w-100 text-16 leading-[1.5] text-pretty text-body">{intro}</p>
      {rows && (
        <dl data-reveal="stagger" className="mt-8 rounded-2xl bg-card px-5 py-2 text-left">
          {rows.map(([term, value]) => (
            <div key={term} className="flex items-baseline justify-between gap-6 border-t border-line py-3 first:border-t-0">
              <dt className="shrink-0 text-12 font-medium tracking-widest text-subtle uppercase">{term}</dt>
              <dd className="min-w-0 text-right text-16 text-pretty break-words text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {children}
      <div data-reveal="rise" className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
    </>
  );
}
