import Image from "next/image";
import Link from "next/link";

type Dish = { name: string; origin: string; description: string; image: string };

// placeholder — replace with NALA's signature dishes; the photos are stand-ins from the image library
const dishes: Dish[] = [
  {
    name: "Nalli Nihari",
    origin: "Old Delhi",
    description: "Lamb shank and marrow bone simmered overnight, then finished at dawn with ginger, green chilli and lime.",
    image: "/images/hogget-autumn-greens-anchovy.jpg",
  },
  {
    name: "Kaddu Dum Biryani",
    origin: "Lucknow",
    description: "Saffron rice, vegetables and whole spices sealed inside a roasted pumpkin and cooked slowly on dum.",
    image: "/images/baked-squash-oakley-grain-sage.jpg",
  },
  {
    name: "Meen Pollichathu",
    origin: "Travancore",
    description: "Whole fish rubbed with red masala and curry leaf, wrapped in banana leaf and charred over coals.",
    image: "/images/turbot-on-the-bone-for-two.jpg",
  },
  {
    name: "Laal Maas",
    origin: "Mewar",
    description: "Mutton slow-cooked with fiery Mathania chillies, garlic and yoghurt, as Rajputana’s hunting kitchens made it.",
    image: "/images/potatoes-in-beef-fat.jpg",
  },
  {
    name: "Rogan Josh",
    origin: "Kashmir",
    description: "Lamb braised in a deep red gravy of Kashmiri chilli, fennel and dry ginger, rich with ghee.",
    image: "/images/sirloin-five-weeks-bone-marrow.jpg",
  },
  {
    name: "Double ka Meetha",
    origin: "Hyderabad",
    description: "Bread fried in ghee and soaked in saffron and cardamom milk, finished with almonds and silver leaf.",
    image: "/images/brown-butter-tart-creme-fraiche.jpg",
  },
];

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
            From six royal kitchens
            <br />
            <em>to your table</em>
          </h2>
          <p data-reveal="lines" className="mt-5 max-w-[26rem] text-16 leading-[1.6] text-pretty text-body lg:mt-0">
            Every royal court in India had a dish its cooks were famous for. These six never leave our menu, and we still
            cook each one the way its court did.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {dishes.map((dish) => (
            <li key={dish.name} data-reveal="rise" className="flex flex-col overflow-hidden rounded-3xl border border-line-strong">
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
                <h3 className="text-32 leading-[1.05] text-ink">{dish.name}</h3>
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
