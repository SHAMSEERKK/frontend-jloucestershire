import Link from "next/link";

// Where an inner page sits under the home page: Home / Page, as a small frosted pill over the banner.
export default function Breadcrumb({ page }: { page: string }) {
  return (
    <nav aria-label="Breadcrumb" data-reveal="rise">
      <ol className="inline-flex items-center gap-2 rounded-full border border-line bg-background/40 px-3.5 py-1.5 text-13 font-medium backdrop-blur-md">
        <li>
          <Link href="/" className="text-body transition-colors duration-150 ease-brand hover:text-green">
            Home
          </Link>
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="text-subtle">
            /
          </span>
          <span aria-current="page" className="text-green">
            {page}
          </span>
        </li>
      </ol>
    </nav>
  );
}
