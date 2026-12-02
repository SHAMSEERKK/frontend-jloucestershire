import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumb from "./Breadcrumb";
import { label } from "./form-styles";

type PageBannerProps = {
  /** the photo behind the banner */
  image: string;
  /** where the photo's subject sits, as an object-position class, so it survives the crop */
  imagePosition?: string;
  /** the page's name, shown as the breadcrumb's last step */
  page?: string;
  /** a small label over the title, for pages outside the main navigation */
  eyebrow?: ReactNode;
  /** the heading; an <em> gives it the italic half, as the home page's titles have */
  title: ReactNode;
  intro?: ReactNode;
  /** under the intro: buttons, a note, a legend */
  children?: ReactNode;
  /** beside the copy on desktop, under it on smaller screens: a card of details, a search */
  aside?: ReactNode;
  /** tall for the main pages; short for checkout and the policies, where the content is the point */
  size?: "tall" | "short";
};

const heights = {
  tall: "min-h-[26rem] sm:min-h-[30rem] lg:min-h-[max(30rem,56svh)]",
  short: "min-h-[20rem] sm:min-h-[22rem] lg:min-h-[24rem]",
};

const titles = {
  tall: "text-44 sm:text-56 lg:text-64",
  short: "text-40 sm:text-48 lg:text-56",
};

// The opening of every inner page, in the home banner's manner: a photo running up behind the header
// (its <main> carries data-dark-hero, so the header goes clear over it), drained toward the page's
// near-black and solid at the foot so it melts into the page, with the title set large over it.
export default function PageBanner({
  image,
  imagePosition = "object-center",
  page,
  eyebrow,
  title,
  intro,
  children,
  aside,
  size = "tall",
}: PageBannerProps) {
  return (
    <section className="relative isolate -mt-header overflow-hidden bg-background">
      <Image src={image} alt="" fill preload sizes="100vw" className={`-z-10 object-cover ${imagePosition}`} />
      {/* darker over all, darker still behind the copy (the foot, and the left on desktop), and solid at
          the very bottom; a band at the top keeps the clear header readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-background/35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/70 to-background/10" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-linear-to-r from-background/70 via-background/20 to-transparent lg:block" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[calc(var(--spacing-header)+5rem)] bg-linear-to-b from-background/80 to-transparent" />

      <div
        className={`container-fill grid content-end items-end gap-8 pt-[calc(var(--spacing-header)+2rem)] pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-x-10 lg:pb-14 ${heights[size]}`}
      >
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          {page && <Breadcrumb page={page} />}
          {eyebrow && (
            <p data-reveal="rise" className={label}>
              {eyebrow}
            </p>
          )}
          <h1
            data-reveal="lines"
            className={`text-balance text-ink leading-[1.05] ${page || eyebrow ? "mt-4" : ""} ${titles[size]}`}
          >
            {title}
          </h1>
          {intro && (
            <p data-reveal="lines" className="mt-4 max-w-[34rem] text-16 leading-[1.6] text-pretty text-body sm:text-18">
              {intro}
            </p>
          )}
          {children}
        </div>
        {aside && <div className="lg:col-span-5 lg:col-start-8">{aside}</div>}
      </div>
    </section>
  );
}
