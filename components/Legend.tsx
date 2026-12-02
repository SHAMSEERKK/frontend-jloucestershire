// The tale of Nala and Damayanti from the Mahabharata (the Nalopakhyana), retold in four chapters
const chapters = [
  {
    place: "Nishadha",
    title: "A king with a gift",
    body: "Nala ruled the kingdom of Nishadha, famed for his way with horses and his gift in the kitchen. The princess Damayanti chose him as her husband over the gods themselves.",
  },
  {
    place: "The forest",
    title: "A kingdom lost",
    body: "Tricked in a game of dice, Nala lost his throne to his own brother. He was sent into the forest with nothing, and there he and Damayanti were parted.",
  },
  {
    place: "Ayodhya",
    title: "The cook in disguise",
    body: "Changed beyond recognition by the serpent Karkotaka, Nala found work at the court of King Rituparna under a new name, Bahuka: royal charioteer, and royal cook.",
  },
  {
    place: "Vidarbha",
    title: "Known by taste",
    body: "Still searching for him, Damayanti sent for a dish that Bahuka had cooked. One taste and she knew, for no one else could cook like Nala. The two were reunited, and the king won back his kingdom.",
  },
];

// The home page's "Read the Legend" links here. Four chapters as white cards on soft green, numbered,
// two abreast from tablet up.
export default function Legend() {
  return (
    <section id="legend" aria-labelledby="legend-title" className="scroll-mt-header-compact bg-mint">
      <div className="container-fill py-section">
        <div className="mx-auto max-w-240">
          <div className="mx-auto max-w-[34rem] text-center">
            <p data-reveal="rise" className="text-12 font-medium tracking-widest text-green uppercase">
              The Legend
            </p>
            <h2
              data-reveal="lines"
              id="legend-title"
              className="mt-4 text-36 leading-[1.1] text-balance text-ink sm:text-48"
            >
              Nala of Nishadha
            </h2>
            <p data-reveal="lines" className="mt-5 text-16 leading-[1.6] text-pretty text-body">
              His story is told in the Mahabharata, the great epic of ancient India: a king who lost everything, and was
              found again by the taste of his cooking.
            </p>
          </div>

          <ol data-reveal="stagger" className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
            {chapters.map((chapter, i) => (
              <li key={chapter.title} className="rounded-3xl bg-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mint text-14 font-medium text-green tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <p className="text-12 font-medium tracking-widest text-green uppercase">{chapter.place}</p>
                </div>
                <h3 className="mt-5 text-32 text-ink">{chapter.title}</h3>
                <p className="mt-3 text-16 leading-[1.6] text-pretty text-body">{chapter.body}</p>
              </li>
            ))}
          </ol>

          {/* the legend's legacy: the phrase his name left behind */}
          <div className="mx-auto mt-16 max-w-[40rem] text-center sm:mt-20">
            <p data-reveal="lines" className="font-heading text-32 leading-[1.2] text-balance text-ink sm:text-44">
              In India, food cooked to perfection is still called{" "}
              <em className="text-green">nala&nbsp;paakam</em>.
            </p>
            <p data-reveal="lines" className="mx-auto mt-5 max-w-[30rem] text-16 leading-[1.6] text-pretty text-body">
              Tradition even names Nala as the author of a Sanskrit book on cooking, the Pakadarpanam. We took his name as
              a promise to cook the way he did.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
