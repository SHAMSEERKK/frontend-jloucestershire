import type { Metadata } from "next";
import { CallUs } from "@/components/Confirmation";
import OrderMenu from "@/components/OrderMenu";

export const metadata: Metadata = {
  title: "Order Online",
  description:
    "Order from NALA for delivery: Kerala curries, biryanis, dosas and tandoori, cooked to order and brought to your door. No account needed.",
  alternates: { canonical: "/order" },
};

// Its animations play briskly: it's a page to use, not linger on; and they wait until the order menu has
// rendered (data-reveal-wait, see OrderMenu). data-dark-hero: its banner runs up behind the header.
export default function OrderPage() {
  return (
    <main data-dark-hero data-reveal-pace="brisk" data-reveal-wait>
      <OrderMenu>
        <aside className="rounded-3xl border border-line-strong px-6 py-8 text-center sm:px-12 sm:py-10">
          <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green uppercase">
            Allergens
          </p>
          <p data-reveal="lines" className="mx-auto mt-3 max-w-xl text-16 leading-[1.5] text-pretty text-body">
            If you have an allergy, please call us on <CallUs /> before you order. We take every care, but some dishes
            may contain traces of allergens or nuts, and alcohol may be present in certain dishes.
          </p>
          <p data-reveal="rise" className="mt-3 text-14 text-ink">
            All prices include VAT.
          </p>
        </aside>
      </OrderMenu>
    </main>
  );
}
