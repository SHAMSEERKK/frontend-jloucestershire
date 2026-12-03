// NALA Gloucester's address and phone (shown in the footer, FAQ and the closing call to action). The email and
// opening hours are still placeholders: replace them with the real ones. The hours are kept in parts so the call to action can list them row by row.
const days = "Tuesday to Sunday";
const lunch = "12 until 3";
const dinner = "6 until 10.30";

export const details = {
  address: ["19 Worcester Street,", "Gloucester GL1 3AJ"],
  phone: "07572 414837",
  email: "table@nala.restaurant",
  days,
  lunch,
  dinner,
  hours: `${days}. Lunch ${lunch}, dinner ${dinner}.`,
};

// The same details in machine-readable form for search engines (structured data, sitemap, robots.txt and
// social previews). Keep it in step with `details` above, and set NEXT_PUBLIC_SITE_URL to
// the live address when the site is deployed.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nala.restaurant",
  name: "NALA",
  telephone: "+44 7572 414837",
  address: {
    streetAddress: "19 Worcester Street",
    addressLocality: "Gloucester",
    postalCode: "GL1 3AJ",
    addressCountry: "GB",
  },
  days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  lunch: { opens: "12:00", closes: "15:00" },
  dinner: { opens: "18:00", closes: "22:30" },
};
