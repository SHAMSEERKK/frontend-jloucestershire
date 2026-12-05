import Image from "next/image";
import Link from "next/link";
import { menu } from "./menu-data";

// NALA's signature dishes, from the menu: `menu` is the dish's name there (its description comes from
// the menu, so the two never disagree), `title` what the card shows, `origin` where the dish comes from.
// Every photo is NALA's own: the biryani and noodles from the October 2026 shoot (cropped and graded
// for the cards), the other four from the Redhill shoot, as the Redhill site uses them.
type Pick = { menu: string; title: string; origin: string; image: string; description?: string };

const picks: Pick[] = [
  {
    menu: "NALA Special Thalassery Biryani",
    title: "Thalassery Biryani",
    origin: "Malabar dum biryani",
    image: "/images/nala-thalassery-biryani-served-at-the-table.jpg",
  },
  {
    menu: "Noodles",
    title: "Wok-Tossed Noodles",
    origin: "Indo-Chinese wok",
    image: "/images/nala-noodles-lifted-from-the-bowl.jpg",
    // the menu's line is only the choices
    description: "Noodles tossed hot in the wok with spring onion, peppers and carrot; vegetable, egg or chicken.",
  },
  { menu: "Samosa Chana Chaat", title: "Samosa Chana Chaat", origin: "Street-style chaat", image: "/images/nala-chaat-on-a-dark-table.jpg" },
  { menu: "Jhinga Til-Tala", title: "Jhinga Til-Tala", origin: "Sesame-crusted prawns", image: "/images/nala-crispy-prawns-with-dips.jpg" },
  { menu: "NALA’s 65", title: "NALA’s 65", origin: "Gunpowder spiced", image: "/images/nala-mixed-starter-platter.jpg" },
  { menu: "Devil Chicken", title: "Devil Chicken", origin: "Tangy and spicy", image: "/images/nala-glazed-bowl-with-herbs.jpg" },
];

const dishes = picks.map((pick) => {
  const dish = menu.flatMap((course) => course.dishes).find((d) => d.name === pick.menu);
  return { ...pick, description: pick.description ?? dish?.description ?? "" };
});

// a small outlined pill, for the details under each dish
const chip = "inline-flex h-8 items-center gap-1.5 rounded-full border border-line-strong px-3 text-13 text-ink";
const smallButton =
  "flex h-9 shrink-0 items-center rounded-full border border-line-strong px-4 text-14 font-medium whitespace-nowrap text-ink outline-green transition-colors duration-150 ease-brand hover:border-green hover:text-green focus-visible:outline-2 focus-visible:outline-offset-4";

function Pin() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-3.5 text-green">
      <path d="M8 14.5s4.5-4.2 4.5-8a4.5 4.5 0 0 0-9 0c0 3.8 4.5 8 4.5 8Z" />
      <circle cx="8" cy="6.5" r="1.5" />
    </svg>
  );
}

// The signature dishes as cards, three abreast on desktop: an outlined, rounded card with the photo
// running edge to edge across its top, then the name, the description, and the court it comes from
// beside a way to the menu.
export default function SignatureDishes() {
  return (
    <section className="bg-background">
      <div className="container-fill py-section">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          <h2 data-reveal="lines" className="text-40 leading-[1.08] text-balance text-ink sm:text-56 lg:text-64">
            The dishes we’re
            <br />
            <em>known for</em>
          </h2>
          <p data-reveal="lines" className="mt-5 max-w-[26rem] text-16 leading-[1.6] text-pretty text-body lg:mt-0">
            From Thalassery biryani lifted from its pot at the table to sesame-crusted Jhinga Til-Tala, these are the
            six our guests come back for, and every one is on our menu.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {dishes.map((dish) => (
            <li key={dish.menu}data-reveal="rise" className="flex flex-col overflow-hidden rounded-3xl border border-line-strong">
              {/* no inset: the card's corners and border frame the photo */}
              <div className="relative aspect-[4/3] overflow-hidden bg-mint">
                <Image
                  src={dish.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                  className="object-cover object-[50%_60%] motion-safe:animate-settle"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-32 leading-[1.05] text-ink">{dish.title}</h3>
                <p className="mt-2.5 text-15 leading-[1.6] text-pretty text-body">{dish.description}</p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                  <span className={chip}>
                    <Pin />
                    {dish.origin}
                  </span>
                  <Link href="/menu" className={smallButton}>
                    See the menu
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
