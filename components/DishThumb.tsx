import Image from "next/image";

// A dish's photo as a small rounded square, for order lists: the cart drawer, the checkout summary and
// the receipt. Decorative: the dish's name is always right beside it.
export default function DishThumb({ src, className = "w-14" }: { src: string; className?: string }) {
  return (
    // self-start: in a row, it keeps to its own size rather than stretching to the row's height
    <div className={`relative aspect-square shrink-0 self-start overflow-hidden rounded-xl bg-surface ${className}`}>
      <Image src={src} alt="" fill sizes="4.5rem" unoptimized={src.startsWith("http")} className="object-cover" />
    </div>
  );
}
