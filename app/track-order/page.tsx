import type { Metadata } from "next";
import PageCover from "@/components/PageCover";
import TrackOrder from "@/components/TrackOrder";

export const metadata: Metadata = {
  title: "Track Your Order",
  // one guest's private order: kept out of search results, and no referrer is sent onwards
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

// Opened from the "Track Your Order" button in the confirmation email: /track-order#<token>.
export default function TrackOrderPage() {
  return (
    <main data-dark-hero>
      {/* placeholder photo — a stand-in from the image library, as on the other thank-you pages */}
      <PageCover image="/images/chef-plating-a-dish-under-the-pass-lamp.jpg">
        <TrackOrder />
      </PageCover>
    </main>
  );
}
