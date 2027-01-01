// Hosts the Next.js image optimizer may fetch and resize. next.config.ts reads this list.
// Images from any other host still show, but load straight from that host (no resizing),
// so a pasted URL from a new site can't break the page.
export const OPTIMIZED_IMAGE_HOSTS = [
  "image.thum.io", // website screenshots from Admin → Projects autofill
  "*.public.blob.vercel-storage.com", // Vercel Blob uploads
  "*.supabase.co", // Supabase Storage uploads
  "res.cloudinary.com",
  "images.unsplash.com",
];

// Generic pictures that ship with the site (public/images), used until a project has its own cover.
export function isStockImage(src: string | null | undefined): boolean {
  return !src || src.startsWith("/images/");
}

function hostMatches(host: string, pattern: string): boolean {
  return pattern.startsWith("*.") ? host.endsWith(pattern.slice(1)) : host === pattern;
}

// true → pass `unoptimized` to <Image> (non-allowed remote host). Local paths and data: URLs are fine as is.
export function needsUnoptimized(src: string | null | undefined): boolean {
  if (!src || !/^https?:\/\//i.test(src)) return false;
  try {
    const url = new URL(src);
    return url.protocol !== "https:" || !OPTIMIZED_IMAGE_HOSTS.some((p) => hostMatches(url.hostname, p));
  } catch {
    return true;
  }
}
