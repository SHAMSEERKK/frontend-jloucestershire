import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import BookingButton from "@/components/BookingButton";
import { Arrow, primaryButton, secondaryButton } from "@/components/Confirmation";
import MenuDish, { Chilli } from "@/components/MenuDish";
import MenuNav from "@/components/MenuNav";
import PageBanner from "@/components/PageBanner";
import { menu } from "@/components/menu-data";
import { details } from "@/components/restaurant-details";
import biryani from "@/public/images/menu/sketch-biryani.png";
import burger from "@/public/images/menu/sketch-burger.png";
import curry from "@/public/images/menu/sketch-curry.png";
import dessert from "@/public/images/menu/sketch-dessert.png";
import dosa from "@/public/images/menu/sketch-dosa.png";
import karahi from "@/public/images/menu/sketch-karahi.png";
import naan from "@/public/images/menu/sketch-naan.png";
import rice from "@/public/images/menu/sketch-rice.png";
import seafood from "@/public/images/menu/sketch-seafood.png";
import skewers from "@/public/images/menu/sketch-skewers.png";
import tandoori from "@/public/images/menu/sketch-tandoori.png";

export const metadata: Metadata = {
  title: "Menu",
  description: "The NALA menu: Kerala curries, biryanis, dosas and tandoori, with the pub classics reimagined.",
  alternates: { canonical: "/menu" },
};

// line drawings from the printed menu, beside the courses they illustrate (drawn in gold, kept gold on the dark page)
const sketches: Record<string, StaticImageData> = {
  appetisers: skewers,
  tandoori,
  seafood,
  chicken: curry,
  lamb: karahi,
  vegetarian: dosa,
  biryanis: biryani,
  "pub-classics": burger,
  rice,
  breads: naan,
  desserts: dessert,
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function MenuPage() {
  return (
    <main data-dark-hero>
      {/* placeholder photo — a stand-in from the image library */}
      <PageBanner
        image="/images/hand-chopped-beef-tartare-with-a-cured-egg-yolk.jpg"
        imagePosition="object-[50%_65%]"
        page="Menu"
        title={
          <>
            Our <em>menu</em>
          </>
        }
        intro="From the Kerala coast to the clay oven: curries, biryanis, dosas and tandoori, with the pub classics reimagined along the way."
      >
        <p data-reveal="rise" className="mt-4 text-14 text-balance text-body">
          {details.hours}
        </p>
        <div data-reveal="rise" className="mt-8 flex flex-wrap items-center gap-3">
          <BookingButton className={primaryButton}>
            Reserve a Table
            <Arrow />
          </BookingButton>
          <Link href="/order" className={secondaryButton}>
            Order Online
          </Link>
        </div>
        <div data-reveal="rise" className="mt-8 flex max-w-[34rem] items-center gap-6 border-t border-line pt-6 text-12 text-body">
          <span className="flex items-center gap-2">
            <Chilli className="size-3 text-green" />
            Spiced
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-flex text-green">
              <Chilli className="size-3" />
              <Chilli className="size-3" />
            </span>
            Hot
          </span>
          <span className="flex items-center gap-2">
            <span className="text-12 font-medium tracking-widest text-green uppercase">Veg</span>
            Vegetarian
          </span>
        </div>
      </PageBanner>

      <div className="container-fill pb-section lg:grid lg:grid-cols-12 lg:gap-x-10">
        <MenuNav items={menu.map((course) => ({ id: course.id, label: course.short ?? course.name }))}>
          {/* the site's standard buttons, at one width */}
          <div className="grid w-max gap-3">
            <BookingButton className={`${primaryButton} justify-center`}>
              Reserve a Table
              <Arrow />
            </BookingButton>
            <Link href="/order" className={`justify-center ${secondaryButton}`}>
              Order Online
            </Link>
          </div>
        </MenuNav>

        <div className="lg:col-span-9">
          {menu.map((course, i) => {
            const sketch = sketches[course.id];
            return (
              // scroll margins clear the compact header, and on phones the course bar under it
              <section
                key={course.id}
                id={course.id}
                aria-labelledby={`${course.id}-name`}
                className="mt-16 scroll-mt-[calc(var(--spacing-header-compact)+5rem)] first:mt-10 sm:mt-20 lg:scroll-mt-[calc(var(--spacing-header-compact)+2.5rem)] lg:first:mt-0"
              >
                <div className="flex items-end justify-between gap-6 pb-6">
                  <div>
                    <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green tabular-nums">
                      {pad(i + 1)}
                    </p>
                    <h2
                      id={`${course.id}-name`}
                      data-reveal="lines"
                      className="mt-2 text-40 leading-[1.1] text-balance text-ink sm:text-48"
                    >
                      {course.name}
                    </h2>
                  </div>
                  {/* the wrapper fades in, so the drawing keeps its own softened opacity */}
                  {sketch && (
                    <div data-reveal="rise" className="shrink-0">
                      <Image
                        src={sketch}
                        alt=""
                        className="h-20 w-auto shrink-0 opacity-70 sm:h-28"
                      />
                    </div>
                  )}
                </div>
                <ul data-reveal="stagger" className="grid lg:grid-cols-2 lg:gap-x-12">
                  {course.dishes.map((dish) => (
                    <MenuDish key={dish.name} dish={dish} />
                  ))}
                </ul>
              </section>
            );
          })}

          <aside className="mt-20 rounded-3xl border border-line-strong px-6 py-8 text-center sm:px-12 sm:py-10">
            <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green uppercase">
              Allergens
            </p>
            <p data-reveal="lines" className="mx-auto mt-3 max-w-xl text-16 leading-[1.5] text-pretty text-body">
              For allergen information, please speak to your server. We take every care, but some dishes may contain
              traces of allergens or nuts, and alcohol may be present in certain dishes.
            </p>
            <p data-reveal="rise" className="mt-3 text-14 text-ink">
              All prices include VAT.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
