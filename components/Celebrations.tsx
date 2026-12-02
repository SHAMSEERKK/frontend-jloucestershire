import { primaryButton, secondaryButton } from "./Confirmation";
import Photo from "./Photo";
import { details } from "./restaurant-details";

// placeholder copy to confirm with NALA; it promises only what the FAQ already does
const points = ["Tables for seven or more", "A menu planned with you", "Birthdays, anniversaries and family feasts"];

// Large parties and occasions, laid out like the home page's Welcome: photo, then the copy. Follows
// the FAQ on the same white, so it needs no top padding of its own.
export default function Celebrations() {
  return (
    <section aria-labelledby="celebrations-title" className="bg-background">
      <div className="container-fill grid items-center gap-12 pb-section lg:grid-cols-12 lg:gap-x-10">
        {/* placeholder photo — a stand-in from the image library */}
        <Photo
          src="/images/the-seed-rooms-long-table-by-candlelight-beside-the-old-seed.jpg"
          alt="A long table set by candlelight for a private dinner"
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 92vw"
          className="max-w-md lg:col-span-5 lg:max-w-none"
          imageClassName="motion-safe:animate-settle"
          reveal
        />

        <div className="lg:col-span-6 lg:col-start-7">
          <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green uppercase">Celebrations</p>
          {/* type, spacing and buttons follow the other sections */}
          <h2
            id="celebrations-title"
            data-reveal="lines"
            className="mt-4 text-36 leading-[1.1] text-balance text-ink sm:text-48"
          >
            Planning something
            <br />
            bigger?
          </h2>
          <p data-reveal="lines" className="mt-4 max-w-[27rem] text-16 leading-[1.5] text-pretty text-body">
            For a large party, or an occasion that deserves a little ceremony, tell us what you have in mind and
            we&rsquo;ll plan the evening with you.
          </p>
          {/* green ticks in soft circles */}
          <ul data-reveal="stagger" className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-16 text-ink">
                <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-green">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-3">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div data-reveal="rise" className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#enquiry" className={primaryButton}>
              Send an Enquiry
              {/* points up: the form is further up this page */}
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="size-4 transition-transform duration-150 ease-brand group-hover:-translate-y-0.5"
              >
                <path d="M8 13V3M4 7l4-4 4 4" />
              </svg>
            </a>
            <a href={`tel:${details.phone.replaceAll(" ", "")}`} className={secondaryButton}>
              Call {details.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
