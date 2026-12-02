import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Checkout",
  // one guest's order in progress, so kept out of search results
  robots: { index: false },
};

// A short banner, then the form with the order beside it on desktop (CheckoutForm places its parts in this
// grid; its first row, where the heading used to be, stays empty). No overflow clipping here: it would
// stop the order summary sticking.
export default function Checkout() {
  return (
    <main data-dark-hero>
      {/* placeholder photo — a stand-in from the image library */}
      <PageBanner
        image="/images/black-truffle-shaved-over-handmade-pasta.jpg"
        imagePosition="object-[50%_70%]"
        eyebrow="Checkout"
        title={
          <>
            Your <em>details</em>
          </>
        }
        size="short"
      >
        <p data-reveal="rise" className="mt-5 flex items-center gap-2.5 text-16 text-pretty text-body">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-green" />
          Checking out as a guest — no account needed.
        </p>
        {/* orderPath, written out: order-data brings in the order handoff, which is client-only */}
        <Link
          href="/order"
          data-reveal="rise"
          className="group mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-line bg-background/40 px-4 text-14 font-medium text-ink outline-green backdrop-blur-md transition-colors duration-150 ease-brand hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="size-4 transition-transform duration-150 ease-brand group-hover:-translate-x-0.5"
          >
            <path d="M13 8H3M7 4 3 8l4 4" />
          </svg>
          Back to ordering
        </Link>
      </PageBanner>

      <div className="container-fill pt-4 pb-section lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-10">
        <CheckoutForm />
      </div>
    </main>
  );
}
