import type { Metadata } from "next";
import BookingConfirmation from "@/components/BookingConfirmation";
import PageCover from "@/components/PageCover";

export const metadata: Metadata = {
  title: "Request Received",
  // shown to one guest just after they book, so kept out of search results
  robots: { index: false },
};

export default function ReservationConfirmed() {
  return (
    <main data-dark-hero>
      {/* placeholder photo — a stand-in from the image library */}
      <PageCover image="/images/the-dining-room-laid-for-dinner-beside-tall-windows.jpg">
        <BookingConfirmation />
      </PageCover>
    </main>
  );
}
