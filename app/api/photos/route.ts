import { NextResponse } from "next/server";
import { PHOTO_QUERIES, Photo } from "@/lib/photos";

// Run on request (not at build time) so a newly added key takes effect; the fetches themselves are cached.
export const dynamic = "force-dynamic";

// Unsplash's demo tier allows 50 requests an hour, so results are cached for a day.
const ONE_DAY = 60 * 60 * 24;

interface UnsplashPhoto {
  id: string;
  color: string | null;
  alt_description: string | null;
  urls: { raw: string; small: string };
  links: { html: string; download_location: string };
  user: { name: string; links: { html: string } };
}

async function search(key: string, query: string, match?: string[]): Promise<Photo | null> {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=15&orientation=landscape&content_filter=high`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
    next: { revalidate: ONE_DAY },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { results: UnsplashPhoto[] };
  const describes = (p: UnsplashPhoto) =>
    !match || match.some((w) => (p.alt_description ?? "").toLowerCase().includes(w));
  const p = data.results.find(describes) ?? data.results[0];
  if (!p) return null;

  // Unsplash asks apps to register a "download" when a photo is used.
  fetch(p.links.download_location, {
    headers: { Authorization: `Client-ID ${key}` },
    next: { revalidate: ONE_DAY },
  }).catch(() => {});

  return {
    url: `${p.urls.raw}&w=1200&q=80&fm=jpg&fit=crop`,
    thumb: p.urls.small,
    color: p.color ?? "#e0eed9",
    alt: p.alt_description ?? query,
    author: p.user.name,
    authorUrl: p.user.links.html,
    photoUrl: p.links.html,
  };
}

export async function GET() {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) return NextResponse.json({ enabled: false, photos: {} });

  const entries = await Promise.all(
    Object.entries(PHOTO_QUERIES).map(async ([id, { q, match }]) => [id, await search(key, q, match).catch(() => null)] as const),
  );
  const photos = Object.fromEntries(entries.filter(([, p]) => p));
  return NextResponse.json(
    { enabled: true, photos },
    { headers: { "Cache-Control": `public, s-maxage=${ONE_DAY}, stale-while-revalidate=${ONE_DAY}` } },
  );
}
