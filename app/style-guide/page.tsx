import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Style Guide",
  // internal design reference, kept out of search results
  robots: { index: false, follow: false },
};

const brandColors = [
  { name: "Green", token: "green", hex: "#93C3A3", role: "Labels, links, dots, focus rings", swatch: "bg-green" },
  { name: "Green Dark", token: "green-dark", hex: "#B6D8C1", role: "Hover on green", swatch: "bg-green-dark" },
  { name: "Deep", token: "deep", hex: "#090C0A", role: "Footer background", swatch: "bg-deep" },
  { name: "Mint", token: "mint", hex: "#151C18", role: "Tinted sections, panels", swatch: "bg-mint" },
  { name: "Mint Strong", token: "mint-strong", hex: "#1B231E", role: "Hover and selected fills", swatch: "bg-mint-strong" },
];

const supportingColors = [
  { name: "Ink", token: "ink", hex: "#EEE9DF", role: "Headings and strong text", swatch: "bg-ink" },
  { name: "Body", token: "body", hex: "#AAB1A8", role: "Body copy", swatch: "bg-body" },
  { name: "Subtle", token: "subtle", hex: "#8C948B", role: "Captions, meta", swatch: "bg-subtle" },
  { name: "Line", token: "line", hex: "Cream 12%", role: "Hairlines", swatch: "bg-line" },
  { name: "Line Strong", token: "line-strong", hex: "Cream 30%", role: "Cards, inputs, outlined buttons", swatch: "bg-line-strong" },
];

const semanticColors = [
  { name: "Background", token: "background", hex: "→ night", role: "bg-background", swatch: "bg-background" },
  { name: "Surface", token: "surface", hex: "→ mint", role: "bg-surface", swatch: "bg-surface" },
  { name: "Foreground", token: "foreground", hex: "→ ink", role: "text-foreground", swatch: "bg-foreground" },
  { name: "Muted", token: "muted", hex: "→ subtle", role: "text-muted", swatch: "bg-muted" },
  { name: "Accent", token: "accent", hex: "→ green", role: "text-accent", swatch: "bg-accent" },
  { name: "Border", token: "border", hex: "→ line", role: "border-border", swatch: "bg-border" },
];

const families = [
  { name: "Instrument Serif", label: "Primary typeface", token: "font-heading", usage: "Headings, display, dish names", font: "font-heading" },
  { name: "Geist", label: "Secondary typeface", token: "font-sans", usage: "Body copy, UI, labels (default)", font: "font-sans" },
];

const headings = [
  { use: "Display", classes: "text-48 sm:text-64 lg:text-72", px: "48 / 64 / 72px" },
  { use: "H1", classes: "text-48 sm:text-56 lg:text-64", px: "48 / 56 / 64px" },
  { use: "H2", classes: "text-36 sm:text-44 lg:text-48", px: "36 / 44 / 48px" },
  { use: "H3", classes: "text-28 sm:text-32 lg:text-36", px: "28 / 32 / 36px" },
  { use: "H4", classes: "text-24 sm:text-28", px: "24 / 28px" },
];

const bodySizes = [
  { use: "Lead", classes: "text-18 sm:text-20", px: "18 / 20 / 20px" },
  { use: "Body", classes: "text-16", px: "16px" },
  { use: "Label", classes: "text-14", px: "14px" },
  { use: "Caption", classes: "text-12", px: "12px" },
  { use: "Eyebrow", classes: "text-11 tracking-widest uppercase", px: "11px" },
];

const weights = [
  { name: "Light", classes: "font-light", value: 300 },
  { name: "Regular", classes: "font-normal", value: 400 },
  { name: "Medium", classes: "font-medium", value: 500 },
  { name: "Semibold", classes: "font-semibold", value: 600 },
  { name: "Bold", classes: "font-bold", value: 700 },
];

const spacing = [
  { classes: "w-1", px: 4 },
  { classes: "w-2", px: 8 },
  { classes: "w-3", px: 12 },
  { classes: "w-4", px: 16 },
  { classes: "w-6", px: 24 },
  { classes: "w-8", px: 32 },
  { classes: "w-12", px: 48 },
  { classes: "w-16", px: 64 },
  { classes: "w-24", px: 96 },
  { classes: "w-32", px: 128 },
];

// what each radius is for across the site
const radii = [
  { classes: "rounded-xl", px: "12px · inputs, thumbnails" },
  { classes: "rounded-2xl", px: "16px · inner cards, FAQ" },
  { classes: "rounded-3xl", px: "24px · photos, cards, dialogs" },
  { classes: "rounded-full", px: "full · buttons, chips, badges" },
];

const code = "font-mono text-12 text-green";
const eyebrow = "text-12 font-medium tracking-widest text-green uppercase";
const section = "grid gap-6 border-t border-border pt-12";
const row = "grid items-center gap-2 border-b border-border py-4 sm:grid-cols-[14rem_1fr] sm:gap-6";

type Swatch = (typeof brandColors)[number];

function Swatches({ colors }: { colors: Swatch[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(12.5rem,1fr))] gap-6">
      {colors.map((c) => (
        <div key={c.token} className="overflow-hidden rounded-3xl border border-border bg-white">
          <div className={`h-30 border-b border-border ${c.swatch}`} />
          <div className="grid gap-1 p-4">
            <strong>{c.name}</strong>
            <span>{c.hex}</span>
            <code className={code}>{c.token}</code>
            <span className="text-14 text-subtle">{c.role}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Label({ title, classes, detail }: { title?: string; classes: string; detail: string | number }) {
  return (
    <div className="grid gap-1 text-14">
      {title && <strong>{title}</strong>}
      <code className={code}>{classes}</code>
      <span className="text-subtle">{detail}</span>
    </div>
  );
}

export default function StyleGuide() {
  return (
    <main className="container-fill grid gap-24 py-24">
      <header className="grid gap-4">
        <p className={eyebrow}>Brand system</p>
        <h1>NALA Style Guide</h1>
        <p className="max-w-[60ch] text-18 sm:text-20">
          Tailwind tokens for the NALA site: white and soft green, Instrument Serif headings and rounded corners
          throughout. All values live in the <code className={code}>@theme</code> blocks of{" "}
          <code className={code}>app/globals.css</code>.
        </p>
      </header>

      <section className={section}>
        <h2>Colors</h2>
        <h3 className="mt-4 font-sans text-20 font-medium tracking-tight sm:text-22 lg:text-24">Brand</h3>
        <Swatches colors={brandColors} />
        <h3 className="mt-4 font-sans text-20 font-medium tracking-tight sm:text-22 lg:text-24">Supporting</h3>
        <Swatches colors={supportingColors} />
        <h3 className="mt-4 font-sans text-20 font-medium tracking-tight sm:text-22 lg:text-24">Semantic</h3>
        <Swatches colors={semanticColors} />
        <p className="max-w-[70ch] text-14 text-subtle">
          Ink, Body, Subtle and Green all pass AA for body text on White, Mint and Mint Strong. White text on Green
          is 6.4:1. In the footer, on Deep, use white or Mint at 60% and above.
        </p>
      </section>

      <section className={section}>
        <h2>Font family</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(17.5rem,1fr))] gap-6">
          {families.map((f) => (
            <div key={f.token} className="grid gap-1 rounded-3xl bg-surface p-8">
              <span className={`mb-4 text-[5rem] leading-none text-ink sm:text-[7rem] ${f.font}`}>aA</span>
              <p className={eyebrow}>{f.label}</p>
              <h3 className={f.font}>{f.name}</h3>
              <code className={code}>{f.token}</code>
              <span className="text-14 text-subtle">{f.usage}</span>
            </div>
          ))}
        </div>
        <p className="max-w-[70ch] text-14 text-subtle">
          Both load from Google Fonts through next/font (see app/layout.tsx). Instrument Serif has one weight, with an
          italic for emphasis, so headings are never bolded.
        </p>
      </section>

      <section className={section}>
        <h2>Font size</h2>
        <p className="max-w-[70ch] text-14 text-subtle">
          Sizes are named by px at the design widths: mobile 393 / tablet 744 / desktop 1440. Headings step up with{" "}
          <code className={code}>sm:</code> and <code className={code}>lg:</code>; bare h1–h4 tags get these
          sizes by default.
        </p>
        <div className="grid">
          {headings.map((s) => (
            <div key={s.use} className={row}>
              <Label title={s.use} classes={s.classes} detail={s.px} />
              <p className={`truncate font-heading ${s.classes}`}>A culinary temple of legacy and taste</p>
            </div>
          ))}
          {bodySizes.map((s) => (
            <div key={s.use} className={row}>
              <Label title={s.use} classes={s.classes} detail={s.px} />
              <p className={`truncate ${s.classes}`}>A culinary temple of legacy and taste</p>
            </div>
          ))}
        </div>
      </section>

      <section className={section}>
        <h2>Font weight</h2>
        <div className="grid">
          {weights.map((w) => (
            <div key={w.classes} className={row}>
              <Label title={w.name} classes={w.classes} detail={w.value} />
              <p className={`truncate ${w.classes}`}>King Nala, master chef and symbol of divine hospitality</p>
            </div>
          ))}
        </div>
      </section>

      <section className={section}>
        <h2>Spacing</h2>
        <p className="max-w-[70ch] text-14 text-subtle">
          Tailwind&apos;s default scale: 1 unit = 4px at the design widths (p-4 = 16px, gap-6 = 24px).
        </p>
        <div className="grid">
          {spacing.map((s) => (
            <div key={s.classes} className={row}>
              <Label classes={s.classes} detail={`${s.px}px`} />
              <div className={`h-4 rounded-full bg-green ${s.classes}`} />
            </div>
          ))}
        </div>
      </section>

      <section className={section}>
        <h2>Radius</h2>
        <div className="flex flex-wrap gap-8">
          {radii.map((r) => (
            <div key={r.classes} className="grid justify-items-center gap-2">
              <div className={`size-24 border border-green bg-surface ${r.classes}`} />
              <code className={code}>{r.classes}</code>
              <span className="text-14 text-subtle">{r.px}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
