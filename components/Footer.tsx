import { cacheLife } from "next/cache";
import Link from "next/link";
import Logo from "./Logo";
import { details } from "./restaurant-details";
import BookingButton from "./BookingButton";
import { policies } from "./policies";

const columns = [
  {
    title: "Dine",
    links: [
      { href: "/menu", label: "Menu" },
      // orderPath, written out: order-data.ts brings in a client hook, which this server component can't import
      { href: "/order", label: "Order Online" },
      { href: "/#reserve", label: "Reserve a Table", booking: true },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "Our Story" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
];

const label = "font-sans text-12 font-medium tracking-widest text-subtle uppercase";
const link = "transition-colors duration-150 ease-brand hover:text-white";

// cached so the year can be read during prerender (Cache Components); refreshes daily
async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-deep text-16 leading-normal text-body">
      <div className="container-fill pt-16 pb-8 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-12 lg:gap-x-10">
          <div data-reveal="rise" className="col-span-2 sm:col-span-3 lg:col-span-4">
            <Link href="/" className="inline-block text-white" aria-label="NALA home">
              <Logo className="h-16 w-auto sm:h-20" />
            </Link>
            <p className="mt-6 max-w-88 text-pretty text-body">
              Royal Indian cooking, done the slow way. Named for King Nala, whose cooking was so good that India still
              calls a perfect dish <em className="text-white">nala&nbsp;paakam</em>.
            </p>
          </div>

          {columns.map((column, i) => (
            <nav
              key={column.title}
              aria-label={column.title}
              data-reveal="rise"
              className={i === 0 ? "lg:col-span-2 lg:col-start-6" : "lg:col-span-2"}
            >
              <h2 className={label}>{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((item) => (
                  <li key={item.label}>
                    {"booking" in item ? (
                      <BookingButton className={link}>{item.label}</BookingButton>
                    ) : (
                      <Link href={item.href} className={link}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div data-reveal="rise" className="col-span-2 sm:col-span-1 lg:col-span-3 lg:col-start-10">
            <h2 className={label}>Find Us</h2>
            <address className="mt-5 space-y-3 not-italic">
              <p>
                {details.address[0]}
                <br />
                {details.address[1]}
              </p>
              <p>
                <a href={`tel:${details.phone.replaceAll(" ", "")}`} className={`block ${link}`}>
                  {details.phone}
                </a>
                <a href={`mailto:${details.email}`} className={`block ${link}`}>
                  {details.email}
                </a>
              </p>
              <p className="text-pretty text-body">{details.hours}</p>
            </address>
          </div>
        </div>

        <div
          data-reveal="rise"
          className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-14 text-subtle sm:mt-16 lg:mt-20 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
        >
          <p>
            &copy; <Year /> NALA
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {policies.map((policy) => (
                <li key={policy.href}>
                  <Link href={policy.href} className={link}>
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p>Legacy you can taste, from the kitchen of a king.</p>
        </div>
      </div>
    </footer>
  );
}
