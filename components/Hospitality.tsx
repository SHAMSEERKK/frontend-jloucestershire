// The house rule of the dining room, set large and centred on white.
export default function Hospitality() {
  return (
    <section aria-labelledby="hospitality-title" className="bg-background">
      <div className="container-fill py-section">
        <div className="mx-auto max-w-240 text-center">
          <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green uppercase">
            Our Welcome
          </p>
          <h2
            data-reveal="lines"
            id="hospitality-title"
            className="mt-4 text-44 leading-[1.05] text-balance text-ink sm:text-64 lg:text-72"
          >
            Atithi Devo Bhava
          </h2>
          <p data-reveal="lines" className="mt-3 font-heading text-24 text-green italic sm:text-28">
            &ldquo;The guest is god&rdquo;
          </p>
          <p data-reveal="lines" className="mx-auto mt-6 max-w-[34rem] text-16 leading-[1.6] text-pretty text-body">
            It&rsquo;s one of India&rsquo;s oldest teachings, from the Taittiriya Upanishad, and it&rsquo;s how we run
            our dining room: every guest who comes through the door is welcomed like royalty.
          </p>
        </div>
      </div>
    </section>
  );
}
