import Image from "next/image";
import Link from "next/link";
import { secondaryButton } from "./Confirmation";

// The kitchen, full bleed: the copy over the photo's darkened foot, and on desktop a second photo set
// at a slight angle beside it, with a note on what's cooking.
export default function Welcome() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <Image
        src="/images/nala-chef-at-the-pass-wide.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[40%_50%] motion-safe:animate-settle"
      />
      {/* the page colour rising over the photo from the bottom, and from the left on desktop, behind the copy;
          and falling from the top, so the photo fades in out of the section above instead of starting at a hard edge */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 to-background/15" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-linear-to-r from-background/70 via-transparent to-transparent lg:block" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-64 bg-linear-to-b from-background via-background/75 to-transparent sm:h-80 lg:h-112" />

      <div className="container-fill grid min-h-[42rem] items-end gap-12 py-section sm:min-h-[48rem] lg:min-h-[max(46rem,100svh)] lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-7">
          <h2 data-reveal="lines" className="text-40 leading-[1.08] text-balance text-ink sm:text-56 lg:text-64">
            Spices ground at dawn. <em>Dinner when the dal is&nbsp;ready.</em>
          </h2>
          <p data-reveal="lines" className="mt-5 max-w-[34rem] text-16 leading-[1.6] text-pretty text-body sm:text-18">
            In India, food cooked to perfection is still called <em>nala&nbsp;paakam</em>&nbsp;— cooking worthy of King
            Nala himself. We took his name as a promise, and cook the slow way.
          </p>
          <div data-reveal="rise" className="mt-8 flex">
            <Link href="/about" className={secondaryButton}>
              Our story
            </Link>
          </div>
        </div>

        <figure
          data-reveal="rise"
          className="relative hidden aspect-4/5 rotate-2 overflow-hidden rounded-2xl bg-mint shadow-[0_2rem_4rem_-1rem_rgb(0_0_0/0.6)] lg:col-span-4 lg:col-start-9 lg:block lg:self-center"
        >
          <Image
            src="/images/nala-thalassery-biryani-lid-lifted-portrait.jpg"
            alt="The lid lifted off a pot of Thalassery biryani, with raita, pickle and pappadoms"
            fill
            sizes="30vw"
            className="object-cover"
          />
          <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-2.5 rounded-full border border-white/40 bg-black/45 px-4 py-2.5 text-14 text-white backdrop-blur-md">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className="size-3.5 shrink-0 text-green">
              <path d="M8 0c.4 3.9 2.1 6.6 8 8-5.9 1.4-7.6 4.1-8 8-.4-3.9-2.1-6.6-8-8 5.9-1.4 7.6-4.1 8-8Z" />
            </svg>
            Biryani sealed and slow-cooked on dum
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
