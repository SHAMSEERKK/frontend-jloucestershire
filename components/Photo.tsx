import Image from "next/image";

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  /** the frame's shape, as a Tailwind aspect class */
  aspect?: string;
  className?: string;
  imageClassName?: string;
  /** fades the photo in as it scrolls into view (see RevealController) */
  reveal?: boolean;
};

// A photo in a soft rounded frame, as used across the site.
export default function Photo({
  src,
  alt,
  sizes,
  aspect = "aspect-4/5",
  className = "",
  imageClassName = "",
  reveal = false,
}: PhotoProps) {
  return (
    // overflow-hidden, so a photo zoomed by animate-settle stays inside its corners
    <div
      data-reveal={reveal ? "image" : undefined}
      className={`relative overflow-hidden rounded-3xl bg-surface ${aspect} ${className}`}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${imageClassName}`} />
    </div>
  );
}
