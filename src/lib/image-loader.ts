/**
 * Custom `next/image` loader.
 *
 * The site is fully static, so images are resized and served in modern formats
 * (AVIF / WebP through content negotiation) by their source CDN instead of a
 * Next.js image-optimization server.
 *
 * - Unsplash CDN: accepts arbitrary `w` widths, `q` quality and `auto=format`.
 * - Wikimedia Commons: only a fixed list of thumbnail widths is allowed when
 *   hotlinking (https://w.wiki/GHai), so the requested width is rounded up to
 *   the next allowed step.
 */
const WIKIMEDIA_STEPS = [250, 330, 500, 960, 1280, 1920, 3840];

type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  if (src.startsWith("https://images.unsplash.com/")) {
    const params = new URLSearchParams({ auto: "format", fit: "max", w: String(width), q: String(quality ?? 72) });
    return `${src}?${params.toString()}`;
  }

  if (src.includes("wikimedia.org")) {
    const step = WIKIMEDIA_STEPS.find((s) => s >= width) ?? WIKIMEDIA_STEPS.at(-1) ?? 1920;
    return src.replace(/\/(\d+)px-/, `/${step}px-`);
  }

  return src;
}
