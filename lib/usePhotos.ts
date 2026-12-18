"use client";

import { useEffect, useState } from "react";
import type { Photo } from "./photos";

type Photos = Record<string, Photo>;

// Shared across every component so the API is called once per page load.
let cache: Photos | null = null;
let pending: Promise<Photos> | null = null;

function load(): Promise<Photos> {
  pending ??= fetch("/api/photos")
    .then((r) => (r.ok ? r.json() : { photos: {} }))
    .then((d: { photos: Photos }) => (cache = d.photos))
    .catch(() => (cache = {}));
  return pending;
}

export function usePhotos(): Photos {
  const [photos, setPhotos] = useState<Photos>(cache ?? {});
  useEffect(() => {
    if (!cache) load().then(setPhotos);
  }, []);
  return photos;
}
