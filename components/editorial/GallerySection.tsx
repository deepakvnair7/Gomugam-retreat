"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_FRAMES } from "@/lib/data/dev-resort-data";

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_FRAMES.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  const activeFrame =
    lightboxIndex !== null ? GALLERY_FRAMES[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 lg:py-28 px-6 sm:px-10 xl:px-14 bg-ivory border-t border-sand scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-[620px] mb-12 lg:mb-16">
          <p className="text-eyebrow text-gold mb-3">Visual Chronicle</p>
          <h2
            id="gallery-heading"
            className="text-editorial-h2 uppercase text-charcoal font-normal"
          >
            Light, Laterite &amp; Backwater Calm
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-muted font-light leading-relaxed">
            Select any photograph to view full-screen architectural detail.
          </p>
        </div>

        {/* Balanced 12-Column Editorial Photography Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_FRAMES.map((frame, index) => (
            <figure
              key={frame.id}
              className={`${frame.aspectClass} relative overflow-hidden bg-sand/30 group`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open full-screen view: ${frame.caption}`}
                className="relative block w-full h-full text-left cursor-pointer"
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between text-ivory sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                  <div>
                    <span className="block font-serif text-xl">
                      {frame.caption}
                    </span>
                    <span className="block text-[10px] tracking-[0.2em] uppercase text-ivory/75 mt-0.5">
                      {frame.locationNote}
                    </span>
                  </div>
                  <Expand className="w-4 h-4 text-ivory/90" aria-hidden="true" />
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Keyboard-Accessible Lightbox */}
      {activeFrame && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery viewer: ${activeFrame.caption}`}
          className="fixed inset-0 z-50 bg-charcoal/95 text-ivory flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] tracking-[0.22em] uppercase text-ivory/70">
              {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
              {String(GALLERY_FRAMES.length).padStart(2, "0")} ·{" "}
              {activeFrame.locationNote}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery viewer"
              className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex-1 my-4 max-w-[1180px] w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeFrame.src}
              alt={activeFrame.alt}
              fill
              sizes="95vw"
              className="object-contain"
            />
          </div>

          <div
            className="flex items-center justify-between max-w-[1180px] w-full mx-auto pt-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-serif text-xl sm:text-2xl">
                {activeFrame.caption}
              </p>
              <p className="text-xs text-ivory/70 mt-0.5">{activeFrame.alt}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_FRAMES.length) %
                      GALLERY_FRAMES.length
                  )
                }
                aria-label="Previous gallery image"
                className="p-2.5 border border-ivory/25 hover:border-ivory transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_FRAMES.length)
                }
                aria-label="Next gallery image"
                className="p-2.5 border border-ivory/25 hover:border-ivory transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
