/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import type { Media } from "@/content/portfolio";

function ExpandableImage({ item }: { item: Media }) {
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <a
        className="media-open"
        href={item.src}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (!dialog.current?.showModal) return;
          event.preventDefault();
          dialog.current.showModal();
        }}
      >
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6M6 10h8M10 6v8" />
        </svg>
      </a>
      <dialog
        ref={dialog}
        aria-label={item.caption}
        className="lightbox"
        onClose={() => setZoom(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="lightbox-actions">
          <button
            type="button"
            aria-label="원본 크기"
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="2">
              <path d={zoom ? "M4 12h16" : "M4 12h16M12 4v16"} />
            </svg>
          </button>
          <button type="button" aria-label="닫기" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="2">
              <path d="m5 5 14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        <div className="lightbox-scroll" tabIndex={0} data-zoom={zoom}>
          <img src={item.src} alt={item.alt} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}

export function MediaGallery({ items }: { items: Media[] }) {
  if (!items.length) return null;
  return (
    <div className="media-grid">
      {items.map((item) => (
        <figure key={item.src} className={item.portrait ? "is-portrait" : undefined}>
          {item.type === "video" ? (
            <video src={item.src} poster={item.poster} controls playsInline preload="none" aria-label={item.alt}>
              {item.alt}
            </video>
          ) : (
            <ExpandableImage item={item} />
          )}
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
