import Link from "next/link";
import type { ReactNode } from "react";
import PageBanner from "./PageBanner";
import { policies, type PolicyHref } from "./policies";

// links and lists inside policy text
const prose =
  "[&_a]:text-ink [&_a]:underline [&_a]:decoration-green/40 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:decoration-green [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5";

type PolicyPageProps = {
  href: PolicyHref;
  title: string;
  /** e.g. "29 November 2026" */
  updated: string;
  intro: ReactNode;
  children: ReactNode;
};

// Shared layout for the policy pages: a short banner, then the text in a readable column beside a list
// of all the policies (above it on mobile).
export default function PolicyPage({ href, title, updated, intro, children }: PolicyPageProps) {
  return (
    <main data-dark-hero>
      {/* placeholder photo — a stand-in from the image library */}
      <PageBanner image="/images/the-seed-merchants-drawers-along-the-back-wall-of-the-dining.jpg" eyebrow="Policies" title={title} size="short">
        <div data-reveal="rise" className={`mt-5 max-w-160 text-16 leading-[1.6] text-pretty text-body sm:text-18 ${prose}`}>
          {intro}
        </div>
        <p data-reveal="rise" className="mt-5 text-14 text-subtle">
          Last updated {updated}
        </p>
      </PageBanner>

      <div className="container-fill grid gap-10 pt-4 pb-section lg:grid-cols-12 lg:gap-x-10">
        <nav aria-label="Policies" data-reveal="rise" className="lg:col-span-3">
          <div className="rounded-3xl bg-mint p-5 lg:sticky lg:top-[calc(var(--spacing-header-compact)+2rem)]">
            <p className="px-3 text-12 font-medium tracking-widest text-subtle uppercase">All policies</p>
            <ul className="mt-3 flex flex-wrap gap-1 lg:flex-col">
              {policies.map((policy) => (
                <li key={policy.href}>
                  <Link
                    href={policy.href}
                    aria-current={policy.href === href ? "page" : undefined}
                    className="block rounded-full px-3 py-1.5 text-15 text-ink transition-colors duration-150 ease-brand hover:bg-card hover:text-green aria-[current=page]:bg-card aria-[current=page]:text-green"
                  >
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <article
          className={`space-y-12 text-16 leading-[1.6] text-pretty text-body marker:text-green lg:col-span-8 lg:col-start-5 lg:max-w-160 ${prose}`}
        >
          {children}
        </article>
      </div>
    </main>
  );
}

export function PolicySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-reveal="rise"
      className="scroll-mt-[calc(var(--spacing-header-compact)+2rem)]"
    >
      <h2 id={`${id}-title`} className="text-28 text-ink sm:text-32">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

// Label / value rows, in the style of the closing call to action's details list.
export function PolicyDetails({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="rounded-2xl bg-mint px-5 py-1">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid gap-1 border-t border-line-strong/70 py-3 first:border-t-0 sm:grid-cols-[7rem_1fr] sm:gap-6"
        >
          <dt className="text-12 font-medium tracking-widest text-subtle uppercase sm:pt-1">{row.label}</dt>
          <dd className="text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
