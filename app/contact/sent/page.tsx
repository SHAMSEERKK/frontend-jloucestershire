import type { Metadata } from "next";
import MessageConfirmation from "@/components/MessageConfirmation";
import PageCover from "@/components/PageCover";

export const metadata: Metadata = {
  title: "Message Sent",
  // shown to one guest just after they write to us, so kept out of search results
  robots: { index: false },
};

export default function MessageSent() {
  return (
    <main data-dark-hero>
      {/* NALA’s own photo (see public/images/nala-*) */}
      <PageCover image="/images/nala-gloucestershire-dining-room-portrait.jpg">
        <MessageConfirmation />
      </PageCover>
    </main>
  );
}
