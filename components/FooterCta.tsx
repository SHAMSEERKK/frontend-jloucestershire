import Link from "next/link";
import BookingButton from "./BookingButton";
import { Arrow, primaryButton, secondaryButton } from "./Confirmation";
import { details } from "./restaurant-details";

const rows = [
  { label: "Open", value: details.days },
  { label: "Lunch", value: details.lunch },
  { label: "Dinner", value: details.dinner },
  { label: "Where", value: details.address[0].replace(/,$/, "") },
  { label: "Call", value: details.phone, href: `tel:${details.phone.replaceAll(" ", "")}` },
];

// Closing call to action on every page, with the essentials beside it: an outlined card, just above
// the footer.
export default function FooterCta() {
  return (
    <section className="bg-background">
      <div className="container-fill pb-section">
        <div className="grid gap-10 rounded-3xl border border-line-strong p-6 sm:p-10 lg:grid-cols-12 lg:gap-x-10 lg:p-14">
          <div className="lg:col-span-6 lg:self-center">
            <h2 data-reveal="lines" className="text-40 leading-[1.08] text-balance text-ink sm:text-56">
              Join us at <em>the king’s table</em>
            </h2>
            <p data-reveal="lines" className="mt-4 max-w-[27rem] text-16 leading-[1.6] text-pretty text-body">
              Book online, or call us and we’ll find you a table.
            </p>

            <div data-reveal="rise" className="mt-7 flex flex-wrap items-center gap-3">
              <BookingButton className={primaryButton}>
                Reserve a Table
                <Arrow />
              </BookingButton>
              <Link href="/menu" className={`${secondaryButton} bg-card`}>
                View the Menu
              </Link>
            </div>
          </div>

          <dl data-reveal="stagger" className="rounded-2xl bg-card px-5 py-2 sm:px-6 lg:col-span-5 lg:col-start-8">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-6 border-t border-line py-3.5 first:border-t-0"
              >
                <dt className="text-12 font-medium tracking-widest text-subtle uppercase">{row.label}</dt>
                <dd className="text-right text-16 text-ink">
                  {row.href ? (
                    <a href={row.href} className="transition-colors duration-150 ease-brand hover:text-green">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
