import manifest from "@/image-manifest.json";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const variants: Record<string, number[]> = manifest;

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Fill the nearest positioned ancestor, as next/image's `fill` did. */
  fill?: boolean;
  width?: number;
  height?: number;
  /** Viewport-relative rendered width, so the browser picks the right file. */
  sizes?: string;
  /** Eager-load and raise priority. Use for above-the-fold images only. */
  priority?: boolean;
};

/**
 * Plain <picture> rather than next/image.
 *
 * The site is a static export with `images.unoptimized`, so next/image gave
 * us no resizing and no modern formats — every device downloaded the full
 * JPEG. This serves pre-generated WebP at several widths and falls back to
 * the original file. It also applies the GitHub Pages basePath, which a
 * static export does not add to image srcs.
 */
export default function Img({
  src,
  alt,
  className = "",
  fill = false,
  width,
  height,
  sizes,
  priority = false,
}: Props) {
  const withBase = (p: string) => (p.startsWith("/") ? `${BASE}${p}` : p);

  const widths = variants[src];
  const srcSet = widths
    ? widths
        .map((w) => `${withBase(src.replace(/\.(jpe?g|png)$/i, `-${w}.webp`))} ${w}w`)
        .join(", ")
    : undefined;

  const fillStyle = fill
    ? ({
        position: "absolute" as const,
        inset: 0,
        width: "100%",
        height: "100%",
      })
    : undefined;

  return (
    <picture>
      {srcSet && <source type="image/webp" srcSet={srcSet} sizes={sizes} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase(src)}
        alt={alt}
        className={className}
        style={fillStyle}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
