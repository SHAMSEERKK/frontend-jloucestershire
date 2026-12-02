import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import MenuPreview from "@/components/MenuPreview";
import Reservation from "@/components/Reservation";
import RestaurantJsonLd from "@/components/RestaurantJsonLd";
import SignatureDishes from "@/components/SignatureDishes";
import Statement from "@/components/Statement";
import Testimonials from "@/components/Testimonials";
import Welcome from "@/components/Welcome";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// data-dark-hero: the banner runs up behind the header, which goes clear over it (on-hero, in
// globals.css)
export default function Home() {
  return (
    <main data-dark-hero>
      <RestaurantJsonLd />
      <Hero />
      <Statement />
      <Welcome />
      <SignatureDishes />
      <MenuPreview />
      <Reservation />
      <Faq standalone />
      <Testimonials />
      <Gallery />
    </main>
  );
}
