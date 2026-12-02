import Image from "next/image";
import Link from "next/link";
import { secondaryButton } from "./Confirmation";
import Logo from "./Logo";

type PhotoProps = { src: string; shape: "plate" | "capsule"; className?: string };

// Photos sit inline in the heading, sized in em so they scale and wrap with the type: a plate seen from
// above, or a wide capsule.
function Photo({ src, shape, className = "" }: PhotoProps) {
  return (
    <span
      aria-hidden
      className={`relative mx-[0.1em] inline-block h-[0.95em] overflow-hidden rounded-full bg-mint align-[-0.14em] shadow-[0_0.5rem_1.25rem_rgb(0_0_0/0.45)] ${
        shape === "plate" ? "w-[0.95em]" : "w-[1.9em]"
      }`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 12vw, (min-width: 640px) 16vw, 24vw"
        className={`object-cover ${shape === "plate" ? "scale-110" : ""} ${className}`}
      />
    </span>
  );
}

// One line on who NALA is named for, set large with its photos in the text, then the legend's byline.
export default function Statement() {
  return (
    <section className="bg-background">
      <div className="container-fill py-section">
        <h2 data-reveal="lines" className="text-40 leading-[1.12] text-pretty text-ink sm:text-56 lg:text-72">
          Long before NALA, <Photo src="/images/heirloom-tomatoes-with-burrata-on-a-green-plate.jpg" shape="plate" />{" "}
          <em>there was Nala</em>, the warrior king who mastered{" "}
          <Photo src="/images/black-truffle-shaved-over-handmade-pasta.jpg" shape="capsule" className="object-[50%_60%]" />{" "}
          <em>the royal kitchen.</em>
        </h2>

        <div data-reveal="rise" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 sm:mt-14">
          <div className="flex items-center gap-3.5">
            <span aria-hidden className="flex size-12 items-center justify-center rounded-full border border-line-strong text-ink">
              <Logo variant="emblem" className="h-6 w-auto" />
            </span>
            <span>
              <span className="block font-heading text-22 leading-tight text-ink italic">Nala of Nishadha</span>
              <span className="mt-0.5 block text-13 text-subtle">Warrior king and cook, from the Mahabharata</span>
            </span>
          </div>
          <Link href="/about#legend" className={secondaryButton}>
            Read the legend
          </Link>
        </div>
      </div>
    </section>
  );
}
