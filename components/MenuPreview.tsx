import Image from "next/image";
import Link from "next/link";
import { Arrow, primaryButton, secondaryButton } from "./Confirmation";
import { Chilli } from "./MenuDish";
import { currency, dish } from "./menu-data";
import { details } from "./restaurant-details";

// a taste of the menu: three appetisers and three curries, each with a placeholder photo of a plate seen
// from above — stand-ins from the image library (see public/images/manifest.json), not NALA's dishes
const dishes = [
  { name: "Jhinga Til-Tala", image: "langoustine-crudo-on-a-pale-blue-plate" },
  { name: "NALA’s 65", image: "sliced-duck-breast-on-a-grey-plate" },
  { name: "Hara Bhara Kebab", image: "heirloom-tomatoes-with-burrata-on-a-green-plate" },
  { name: "Angamaly Chicken Curry", image: "seared-scallops-with-hazelnuts-on-a-cream-plate" },
  { name: "Malabar King Fish Curry", image: "black-cod-with-greens-in-a-white-bowl" },
  { name: "Dal Makhani", image: "beetroot-tartare-on-a-black-plate" },
].map(({ name, image }) => ({ ...dish(name), image: `/images/${image}.jpg` }));

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const dietLabel = { veg: "Veg", vegan: "Vegan" };
const spiceLabel = { 1: "Spiced", 2: "Hot" };

// "Tonight": the hours and the ways in beside a numbered list of dishes, each on its own ruled line with
// its plate in a small round photo.
export default function MenuPreview() {
  return (
    <section className="border-t border-line bg-mint">
      <div className="container-fill grid gap-12 py-section lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          {/* desktop: holds still while the list scrolls past beside it */}
          <div className="lg:sticky lg:top-[calc(var(--spacing-header-compact)+2rem)]">
            <h2 data-reveal="lines" className="text-80 text-ink italic sm:text-96">
              Tonight
            </h2>
            <p data-reveal="lines" className="mt-6 max-w-[24rem] text-16 leading-[1.6] text-pretty text-body">
              À la carte, from the Malabar coast to the tandoor. Here is a taste; the full menu adds biryanis, dosas and
              the pub classics, reimagined.
            </p>
            <p data-reveal="rise" className="mt-7 flex flex-wrap items-baseline gap-x-3">
              <span className="font-heading text-44 leading-none text-ink">{details.dinner}</span>
              <span className="text-14 text-subtle">{details.days}</span>
            </p>
            <div data-reveal="rise" className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/menu" className={primaryButton}>
                View the full menu
                <Arrow />
              </Link>
              <Link href="/order" className={secondaryButton}>
                Order online
              </Link>
            </div>
          </div>
        </div>

        <ol data-reveal="stagger" className="lg:col-span-7 lg:col-start-6">
          {dishes.map((item, i) => (
            <li
              key={item.name}
              className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-x-4 border-b border-line py-6 first:pt-0 sm:grid-cols-[3rem_5rem_1fr_auto] sm:gap-x-6 sm:py-7"
            >
              {/* phones leave out the numerals, to give the names room */}
              <span aria-hidden className="hidden font-heading text-18 text-subtle italic sm:block">
                {numerals[i]}
              </span>
              <span
                aria-hidden
                className="relative aspect-square overflow-hidden rounded-full bg-card shadow-[0_0.75rem_1.5rem_rgb(0_0_0/0.45),0_0.25rem_0.5rem_rgb(0_0_0/0.3)]"
              >
                <Image src={item.image} alt="" fill sizes="5rem" className="scale-110 object-cover" />
              </span>
              <div className="min-w-0">
                <h3 className="text-28 leading-tight text-ink sm:text-32">
                  {item.name}
                  {(item.diet || item.spice) && (
                    <span className="ml-2.5 inline-flex items-center gap-1.5 align-[0.3em] font-sans text-11 font-medium tracking-widest text-green uppercase">
                      {item.diet && <span>{dietLabel[item.diet]}</span>}
                      {item.spice && (
                        <span role="img" aria-label={spiceLabel[item.spice]} className="inline-flex">
                          {Array.from({ length: item.spice }, (_, n) => (
                            <Chilli key={n} className="size-3" />
                          ))}
                        </span>
                      )}
                    </span>
                  )}
                </h3>
                {item.description && <p className="mt-1.5 text-14 leading-[1.5] text-pretty text-subtle">{item.description}</p>}
              </div>
              <span className="font-heading text-24 text-ink tabular-nums">
                {typeof item.price === "number" ? currency.format(item.price) : `from ${currency.format(Math.min(...item.price.map((o) => o.price)))}`}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
