"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import BookingButton from "./BookingButton";
import CartButton from "./CartButton";
import { orderPath } from "./order-data";

// Tablets fit the header row by leaving out Home (the logo is the way home) and the end of a label.
const links = [
  { href: "/", label: "Home", tablet: false },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: orderPath, label: "Order Online" },
  { href: "/contact", label: "Contact", rest: " Us" },
];

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type LinksProps = { pathname: string | null; onNavigate: () => void };

// Phones: a list of large serif links in the drop-down menu. Tablets and up: a slim pill of links, the
// current page a filled chip inside it — frosted glass over the home page's banner, a soft panel elsewhere.
function Links({ pathname, onNavigate }: LinksProps) {
  return (
    <ul className="flex flex-col sm:flex-row sm:items-center sm:gap-0.5 sm:rounded-full sm:border sm:border-line sm:bg-mint/80 sm:p-1 sm:backdrop-blur-md sm:on-hero:border-white/20 sm:on-hero:bg-white/10">
      {links.map((link) => (
        <li key={link.href} className={link.tablet === false ? "sm:max-lg:hidden" : undefined}>
          <Link
            href={link.href}
            className="block border-b border-line py-4 font-heading text-32 whitespace-nowrap text-ink transition-colors duration-150 ease-brand hover:text-green aria-[current=page]:text-green sm:rounded-full sm:border-0 sm:px-4 sm:py-2 sm:font-sans sm:text-14 sm:font-medium sm:tracking-normal sm:text-body sm:hover:text-ink sm:aria-[current=page]:bg-card sm:aria-[current=page]:text-ink sm:aria-[current=page]:shadow-[0_1px_3px_rgb(0_0_0/0.12)] on-hero:text-white/80 on-hero:hover:text-white on-hero:aria-[current=page]:bg-white on-hero:aria-[current=page]:text-deep"
            aria-current={isActive(pathname, link.href) ? "page" : undefined}
            onClick={onNavigate}
          >
            {link.label}
            {link.rest && <span className="sm:max-lg:hidden">{link.rest}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// usePathname suspends on routes with unknown dynamic params (cacheComponents),
// so it is read inside a Suspense boundary with a no-active-state fallback.
function ActiveLinks({ onNavigate }: Omit<LinksProps, "pathname">) {
  const pathname = usePathname();
  return <Links pathname={pathname} onNavigate={onNavigate} />;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label="Main" className="flex items-center">
      {/* phones: the cart sits in the bar beside the menu button, outside the menu, which it closes */}
      <div data-reveal="drop" onClick={close} className="sm:hidden">
        <CartButton className="flex" />
      </div>
      <button
        type="button"
        data-reveal="drop"
        className="group -mr-2 flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full text-ink on-hero:text-white sm:hidden"
        aria-expanded={open}
        aria-controls="main-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="h-[1.5px] w-6 bg-current transition-transform duration-250 ease-brand group-aria-expanded:translate-y-[calc((1.5px+0.375rem)/2)] group-aria-expanded:rotate-45" />
        <span className="h-[1.5px] w-6 bg-current transition-transform duration-250 ease-brand group-aria-expanded:-translate-y-[calc((1.5px+0.375rem)/2)] group-aria-expanded:-rotate-45" />
      </button>
      <div
        id="main-menu"
        data-open={open ? "" : undefined}
        className="absolute inset-x-0 top-full hidden rounded-b-3xl border-b border-line bg-background px-4 pt-2 pb-10 shadow-[0_1.5rem_3rem_-1.5rem_rgb(0_0_0/0.5)] data-open:block sm:static sm:flex sm:items-center sm:gap-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none lg:gap-6"
      >
        {/* the reveal sits outside the Suspense boundary, which hydrates after the controller first runs;
            desktop centres the pill in the header (the header's row is its positioning box) */}
        <div data-reveal="drop" className="lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
          <Suspense fallback={<Links pathname={null} onNavigate={close} />}>
            <ActiveLinks onNavigate={close} />
          </Suspense>
        </div>
        {/* the site's green pill button (white over the home banner); BookingButton takes no extra
            props, so its reveal sits on a wrapper. Just "Reserve" on tablets, with the cart beside it */}
        <div data-reveal="drop" className="shrink-0 sm:flex sm:items-center sm:gap-2 lg:gap-3">
          <BookingButton
            onClick={close}
            className="group mt-8 flex h-13 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-primary px-6 text-15 font-medium whitespace-nowrap text-on-primary outline-green transition-colors duration-150 ease-brand hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 sm:mt-0 sm:h-10 sm:w-auto sm:px-5 sm:text-14 on-hero:bg-white on-hero:text-deep on-hero:outline-white on-hero:hover:bg-white/85"
          >
            <span>
              Reserve<span className="sm:max-lg:hidden"> a Table</span>
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="size-4 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 sm:max-lg:hidden"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </BookingButton>
          <CartButton framed className="hidden sm:flex" />
        </div>
      </div>
    </nav>
  );
}
