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
      {/* NALA’s own photo (see public/images/nala-*) */}
      <PageCover image="/images/nala-gloucestershire-biryani-and-a-cocktail-in-the-dining-room.jpg">
        <BookingConfirmation />
      </PageCover>
    </main>
  );
}
