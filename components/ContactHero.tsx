import PageBanner from "./PageBanner";
import { details } from "./restaurant-details";

const address = details.address.join(" ");
// Google Maps' documented search link: opens the address in Maps, ready for directions
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const label = "text-12 font-medium tracking-widest text-green uppercase";
const link = "transition-colors duration-150 ease-brand hover:text-green";

// Opening of the Contact page, over the dining room seen from the street at night, with the essentials
// on a frosted card beside the title, so they're the first thing you see.
export default function ContactHero() {
  return (
    // placeholder photo — a stand-in from the image library; replace with NALA's own front window
    <PageBanner
      image="/images/the-dining-room-through-the-front-window-at-night.jpg"
      page="Contact Us"
      title={
        <>
          We’d love to <em>hear from you</em>
        </>
      }
      intro="Book a table, plan a celebration or tell us how your evening was. However you get in touch, we’ll reply as soon as we can."
      aside={
        <div data-reveal="stagger" className="rounded-3xl border border-line-strong bg-background/60 p-6 backdrop-blur-md sm:p-8">
          <address className="not-italic">
            <p className={label}>Visit Us</p>
            <p className="mt-2 font-heading text-24 leading-snug text-ink">
              {details.address[0]}
              <br />
              {details.address[1]}
            </p>
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-card px-4 text-14 font-medium text-green transition-colors duration-150 ease-brand hover:bg-primary hover:text-on-primary"
            >
              Get directions
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="size-3.5 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path d="M5 11 11 5M6 5h5v5" />
              </svg>
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>

            {/* call and email sit side by side on desktop, where the card is wide enough for the address */}
            <div className="mt-6 grid gap-6 border-t border-line-strong/70 pt-6 lg:grid-cols-2">
              <div>
                <p className={label}>Call</p>
                <a href={`tel:${details.phone.replaceAll(" ", "")}`} className={`mt-2 block text-16 text-ink ${link}`}>
                  {details.phone}
                </a>
              </div>
              <div>
                <p className={label}>Email</p>
                <a href={`mailto:${details.email}`} className={`mt-2 block text-16 text-ink ${link}`}>
                  {details.email}
                </a>
              </div>
            </div>
          </address>

          <div className="mt-6 border-t border-line-strong/70 pt-6">
            <p className={label}>Opening Hours</p>
            <p className="mt-2 text-16 text-ink">{details.days}</p>
            <p className="mt-1 text-14 text-body">
              Lunch {details.lunch} &middot; Dinner {details.dinner}
            </p>
          </div>
        </div>
      }
    />
  );
}
