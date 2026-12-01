import Image from "next/image";
import ReservationForm from "./ReservationForm";

// The booking section, on the linen: the title beside the form, in an outlined card. A /#reserve link
// lands it just below the compact sticky header.
export default function Reservation() {
  return (
    <section id="reserve" className="relative isolate scroll-mt-header-compact overflow-hidden bg-background">
      {/* the banner's linen, pre-blurred in the file (100px gaussian, not a CSS filter), tinted and dimmed
          further so the form reads clearly over it */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image src="/images/dark-linen-tablecloth-blurred.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-green mix-blend-color" />
        <div className="absolute inset-0 bg-background/75" />
      </div>

      <div className="container-fill grid gap-10 py-section lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <h2 data-reveal="lines" className="text-56 leading-none text-ink sm:text-80 lg:text-96">
            Reserve <em>a table</em>
          </h2>
          <p data-reveal="lines" className="mt-6 max-w-[26rem] text-16 leading-[1.6] text-pretty text-body sm:text-18">
            Choose a date, a time and how many of you are coming. We&rsquo;ll find the right table, and your booking is made there and then.
          </p>
        </div>
        <div data-reveal="rise" className="lg:col-span-7">
          <ReservationForm className="rounded-3xl border border-line-strong bg-background/80 p-5 backdrop-blur-sm sm:p-8" />
        </div>
      </div>
    </section>
  );
}
