import PageBanner from "./PageBanner";

// Opening of the About page, over the kitchen at the pass.
export default function AboutHero() {
  return (
    // placeholder photo — a stand-in from the image library; replace with NALA's own kitchen
    <PageBanner
      image="/images/chefs-plating-at-the-pass-under-copper-lamps.jpg"
      imagePosition="object-[50%_40%]"
      page="About"
      title={
        <>
          Named for the king <em>who cooked</em>
        </>
      }
      intro="NALA takes its name from Nala of Nishadha, the warrior king of the Mahabharata remembered as a legendary cook. We cook in his honour: slowly, with whole spices, and for every guest as if for royalty."
    />
  );
}
