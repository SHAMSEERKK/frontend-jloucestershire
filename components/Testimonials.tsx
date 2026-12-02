import TestimonialSlider, { type Testimonial } from "./TestimonialSlider";

// placeholder — replace with real guest reviews (used with permission) before launch;
// invented reviews must not go live
const testimonials: Testimonial[] = [
  {
    quote:
      "We came for our anniversary and were looked after like royalty from the moment we sat down. The Dal Makhani alone is worth the journey.",
    name: "Priya S.",
    occasion: "Anniversary dinner",
    highlight: "Dal Makhani",
  },
  {
    quote: "You can taste the patience in every dish. The Malabar King Fish Curry was the best thing we ate all year.",
    name: "James W.",
    occasion: "Dinner for two",
    highlight: "Malabar King Fish Curry",
  },
  {
    quote:
      "It felt like being a guest in a palace rather than a restaurant: candlelight, gold, and a welcome as warm as the spices.",
    name: "Ananya R.",
    occasion: "Family celebration",
    highlight: "Candlelit dining room",
  },
  {
    quote:
      "Our party of nine was handled beautifully. They called ahead, planned the evening with us and made my father’s birthday unforgettable.",
    name: "Daniel K.",
    occasion: "Birthday party",
    highlight: "Private party",
  },
  {
    quote: "Quietly grand. The Jhinga Til-Tala and NALA’s 65 had the whole table reaching across for more.",
    name: "Meera N.",
    occasion: "Weekend dinner",
    highlight: "Jhinga Til-Tala",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-mint">
      <div className="container-fill py-section">
        <TestimonialSlider
          heading={
            <h2 data-reveal="lines" id="reviews-title" className="text-40 leading-[1.08] text-balance text-ink sm:text-56">
              Fit for <em>a king</em>
            </h2>
          }
          testimonials={testimonials}
        />
      </div>
    </section>
  );
}
