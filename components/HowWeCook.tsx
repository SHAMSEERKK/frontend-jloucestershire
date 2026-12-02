import Photo from "./Photo";

type Pillar = { title: string; body: string; image: string; imageClassName?: string };

// placeholder copy to confirm with NALA; the photos are stand-ins from the image library
const pillars: Pillar[] = [
  {
    title: "Spices ground at dawn",
    body: "Nothing comes from a jar. Whole spices are toasted and ground every morning, so each masala starts fresh.",
    image: "/images/the-seed-merchants-drawers-along-the-back-wall-of-the-dining.jpg",
  },
  {
    title: "The day’s best produce",
    body: "Vegetables, meat and fish arrive each morning, and the kitchen cooks with whatever is best that day.",
    image: "/images/a-crate-of-just-delivered-beetroot-radishes-and-cauliflower.jpg",
  },
  {
    title: "All the time it needs",
    body: "Dals simmer overnight and the tandoor is lit hours before service. Nothing leaves the kitchen until it’s ready.",
    image: "/images/mussels-cider-sea-beet.jpg",
    imageClassName: "object-[50%_55%]",
  },
  {
    title: "Recipes from royal courts",
    body: "From Lucknow’s slow dum to the spice coast of Malabar, every dish follows the kitchen of a royal court.",
    image: "/images/cracked-grain-brown-butter-herbs.jpg",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

// Four photo cards in a row on desktop, like the Signature Dishes on the home page.
export default function HowWeCook() {
  return (
    <section aria-labelledby="how-we-cook-title" className="bg-background">
      <div className="container-fill py-section">
        {/* heading and note side by side on desktop, as on the FAQ */}
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div>
            <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green uppercase">
              How We Cook
            </p>
            <h2
              data-reveal="lines"
              id="how-we-cook-title"
              className="mt-4 text-36 leading-[1.1] text-balance text-ink sm:text-48"
            >
              Four promises
              <br />
              from the royal kitchen
            </h2>
          </div>
          <p data-reveal="lines" className="mt-4 max-w-88 text-16 leading-[1.5] text-pretty text-body lg:mt-0">
            Recipes change from one royal court to the next. The rules in our kitchen never do.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {pillars.map((pillar, i) => (
            <li key={pillar.title} data-reveal="rise" className="rounded-3xl bg-mint p-3">
              <Photo
                src={pillar.image}
                alt=""
                sizes="(min-width: 1024px) 21vw, (min-width: 640px) 42vw, 90vw"
                className="rounded-2xl"
                imageClassName={`motion-safe:animate-settle ${pillar.imageClassName ?? ""}`}
              />
              <div className="px-3 pt-5 pb-4">
                <p className="text-12 font-medium tracking-widest text-green tabular-nums">{pad(i + 1)}</p>
                <h3 className="mt-2 text-28 text-balance text-ink">{pillar.title}</h3>
                <p className="mt-2 text-15 leading-[1.6] text-pretty text-body">{pillar.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
