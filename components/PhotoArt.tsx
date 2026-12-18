"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";
import { withUtm } from "@/lib/photos";

interface Props {
  photo?: Photo;
  /** Shown while loading or when no photo is available */
  emoji: string;
  gradient: string;
  emojiClass?: string;
  /** Slow drifting zoom (Ken Burns) even when not hovered */
  drift?: boolean;
  className?: string;
}

export default function PhotoArt({ photo, emoji, gradient, emojiClass = "text-7xl", drift, className = "" }: Props) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // A cached photo can finish loading before React attaches onLoad.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth) setLoaded(true);
  }, [photo?.url]);
  const show = photo && loaded;

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`} style={photo ? { backgroundColor: photo.color } : undefined}>
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={photo.url}
          alt={photo.alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,filter,transform] duration-[1200ms] ease-out group-hover:scale-110 ${
            show ? "scale-100 opacity-100 blur-0" : "scale-110 opacity-0 blur-xl"
          } ${drift && show ? "animate-kenburns" : ""}`}
        />
      )}

      {/* Emoji art: the fallback, and a placeholder while the photo loads */}
      <span
        aria-hidden
        className={`absolute inset-0 grid place-items-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.18)] transition-all duration-700 group-hover:-rotate-6 group-hover:scale-125 ${emojiClass} ${
          show ? "scale-50 opacity-0" : photo ? "animate-pulse" : ""
        }`}
      >
        {emoji}
      </span>

      {/* Soft shade so the badges on top stay readable */}
      {show && <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />}

      {show && (
        <p className="absolute bottom-2 right-3 z-10 text-[10px] text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,.6)]">
          Photo by{" "}
          <a href={withUtm(photo.authorUrl)} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
            {photo.author}
          </a>{" "}
          on{" "}
          <a href={withUtm("https://unsplash.com")} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
            Unsplash
          </a>
        </p>
      )}
    </div>
  );
}
