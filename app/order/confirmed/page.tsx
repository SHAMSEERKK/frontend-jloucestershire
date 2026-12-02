import type { Metadata } from "next";
import OrderConfirmation from "@/components/OrderConfirmation";
import PageCover from "@/components/PageCover";

export const metadata: Metadata = {
  title: "Order Received",
  // shown to one guest just after they order, so kept out of search results
  robots: { index: false },
};

export default function OrderConfirmed() {
  return (
    <main data-dark-hero>
      {/* placeholder photo — a stand-in from the image library */}
      <PageCover image="/images/chef-plating-a-dish-under-the-pass-lamp.jpg">
        <OrderConfirmation />
      </PageCover>
    </main>
  );
}
