import Image from "next/image";

type Photo = { src: string; alt: string; title: string; caption: string; sizes: string; className: string };

// NALA's own photos: the dining room from the Gloucestershire shoot, the dishes and tables from the
// Redhill shoot
const photos: Photo[] = [
  {
    src: "/images/nala-gloucestershire-dining-room-portrait.jpg",
    alt: "Thalassery biryani and a cocktail on a table in the lamplit dining room",
    title: "The dining room",
    caption: "Biryani and a cocktail, lamps lit behind",
    sizes: "(min-width: 1024px) 25vw, 50vw",
    className: "",
  },
  {
    src: "/images/nala-starters-portrait.jpg",
    alt: "NALA’s 65 with two chutneys, a burger and fries behind",
    title: "From the kitchen",
    caption: "NALA’s 65, straight from the fryer",
    sizes: "(min-width: 1024px) 25vw, 50vw",
    className: "lg:row-span-2",
  },
  {
    src: "/images/nala-plates-on-a-dark-table.jpg",
    alt: "A table laid with starters, chaat and chutneys to share",
    title: "The table",
    caption: "Laid with starters to share",
    sizes: "(min-width: 1024px) 50vw, 100vw",
    className: "col-span-2",
  },
  {
    src: "/images/nala-spritz-and-sizzling-starter.jpg",
    alt: "A spritz beside a plate of crisp fried starters",
    title: "The bar",
    caption: "A spritz beside a sizzling starter",
    sizes: "(min-width: 1024px) 25vw, 50vw",
    className: "",
  },
  {
    src: "/images/nala-chef-at-the-pass-wide.jpg",
    alt: "A NALA chef arranging starters on a table of dishes",
    title: "The pass",
    caption: "Every plate finished by hand",
    sizes: "50vw",
    className: "lg:col-span-2",
  },
];

// Bento grid: two columns on mobile and tablet, pairs either side of the wide table photo; four on
// desktop, the starters running two rows tall in the middle between a stacked pair and two wide photos.
export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-background">
      <div className="container-fill py-section">
        <h2 data-reveal="lines" id="gallery-title" className="text-center text-40 leading-[1.08] text-balance text-ink sm:text-56">
          An evening <em>at NALA</em>
        </h2>

        <div className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:mt-12 sm:auto-rows-[15rem] sm:gap-4 lg:auto-rows-[17rem] lg:grid-cols-4">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              data-reveal="image"
              className={`group relative overflow-hidden rounded-3xl bg-surface ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={photo.sizes}
                className="object-cover motion-safe:animate-settle"
              />
              {/* desktop: the caption rises in on hover; the alt text carries it everywhere else */}
              <figcaption className="absolute inset-x-0 bottom-0 hidden h-2/5 items-end bg-scrim p-6 opacity-0 transition-opacity duration-300 ease-brand group-hover:opacity-100 lg:flex">
                <span>
                  <span className="block font-heading text-24 text-white">{photo.title}</span>
                  <span className="mt-1 block text-14 text-white">{photo.caption}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
