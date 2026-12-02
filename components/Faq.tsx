import { details } from "./restaurant-details";

// placeholder answers — confirm each with NALA before launch; contact details and hours come from restaurant-details
const faqs = [
  {
    question: "How do I reserve a table?",
    answer: `Use Reserve a Table to choose a date, the number of guests, a time and how long you’d like to stay. We’ll seat you at a table that suits your party. Leave your name, number and email, and you’ll see your booking and its reference straight away. You can also call us on ${details.phone}.`,
  },
  {
    question: "When are you open?",
    answer: details.hours,
  },
  {
    question: "Can I change or cancel my booking?",
    answer: `Of course. Call us on ${details.phone} and we’ll move or cancel it for you. Letting us know early means we can offer the table to another guest.`,
  },
  {
    question: "Do you take bookings for large groups?",
    answer: "Yes. For seven or more guests, please call us so we can plan the evening and seat you together.",
  },
  {
    question: "Can you cater for allergies and dietary needs?",
    answer:
      "Tell us about any allergies or dietary needs when you book, and again when you arrive. Our team will talk you through the dishes that suit you.",
  },
  {
    question: "Can I celebrate a special occasion with you?",
    answer: `We’d love to host it. Mention the occasion when you book, or email ${details.email} for larger celebrations and we’ll plan the details with you.`,
  },
  {
    question: "Is there a dress code?",
    answer: "There’s no formal dress code. Come as you are and make an evening of it.",
  },
  {
    question: "Why is the restaurant called NALA?",
    answer:
      "NALA is named for King Nala of the Mahabharata, a warrior king remembered as a legendary cook. In India, food cooked to perfection is still called nala paakam.",
  },
];

// FAQPage structured data for search engines; `<` is escaped so the JSON can't close the script tag.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const contactLink =
  "text-ink underline decoration-green/40 underline-offset-4 transition-colors duration-150 ease-brand hover:text-green";

// By default it continues the section before it (the enquiry form): same background, no top padding
// (that section's bottom padding is the gap), and the form's 60rem width so their edges line up.
// `standalone` gives it top padding of its own, for when it follows a different background.
export default function Faq({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className={`container-fill pb-section ${standalone ? "pt-section" : ""}`}>
        <div className="mx-auto max-w-240">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
            <h2 id="faq-title" data-reveal="lines" className="text-40 leading-[1.08] text-balance text-ink sm:text-56">
              Questions, <em>answered</em>
            </h2>
            <p data-reveal="rise" className="mt-4 max-w-88 text-16 leading-[1.6] text-pretty text-body lg:mt-0">
              Can&rsquo;t find what you&rsquo;re looking for? Call us on{" "}
              <a href={`tel:${details.phone.replaceAll(" ", "")}`} className={contactLink}>
                {details.phone}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${details.email}`} className={contactLink}>
                {details.email}
              </a>
              .
            </p>
          </div>

          {/* Native disclosure: keyboard and screen-reader support built in; sharing a name opens one answer at a time. */}
          <div data-reveal="stagger" className="mt-10 border-t border-line sm:mt-12">
            {faqs.map(({ question, answer }, i) => (
              <details key={question} name="faq" open={i === 0} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center gap-6 py-6 text-ink outline-green transition-colors duration-150 ease-brand hover:text-green focus-visible:outline-2 focus-visible:outline-offset-2 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 font-heading text-24 text-pretty sm:text-32">{question}</span>
                  {/* plus that becomes a minus, in an outlined circle that fills when open */}
                  <span
                    aria-hidden
                    className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-colors duration-150 ease-brand group-open:border-transparent group-open:bg-primary group-open:text-on-primary"
                  >
                    <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                    <span className="absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-200 ease-brand group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-160 pb-7 text-16 leading-[1.6] text-pretty text-body sm:pr-16">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
