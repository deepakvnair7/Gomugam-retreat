"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { formatInr } from "@/lib/booking/date-utils";
import {
  DEV_SUITE_CATEGORIES,
  RESORT_IDENTITY,
} from "@/lib/data/dev-resort-data";
import type { SuiteCategory } from "@/types/resort";

interface AccommodationSectionProps {
  onReserveSuiteClick: () => void;
}

export function AccommodationSection({
  onReserveSuiteClick,
}: AccommodationSectionProps) {
  const [activeSuite, setActiveSuite] = useState<SuiteCategory | null>(null);

  useEffect(() => {
    if (!activeSuite) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSuite(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [activeSuite]);

  return (
    <section
      id="accommodation"
      aria-labelledby="accommodation-heading"
      className="py-20 lg:py-28 px-6 sm:px-10 xl:px-14 border-t border-sand bg-ivory scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Section Header */}
        <div className="max-w-[640px] mb-16 lg:mb-24">
          <p className="text-eyebrow text-gold mb-3">Accommodation</p>
          <h2
            id="accommodation-heading"
            className="text-editorial-h2 uppercase text-charcoal font-normal"
          >
            Suites &amp; Courtyard Residences
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted font-light">
            Each pavilion is oriented toward prevailing lagoon breezes and
            framed by native greenery, blending regional craft with quiet
            contemporary comfort.
          </p>
        </div>

        {/* Alternating Large-Image Editorial Compositions */}
        <div className="space-y-20 lg:space-y-28">
          {DEV_SUITE_CATEGORIES.map((suite, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={suite.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Large Architectural Photograph */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/40 group">
                    <Image
                      src={suite.image}
                      alt={suite.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                  }`}
                >
                  <p className="text-eyebrow text-gold mb-3">
                    {suite.categoryLabel}
                  </p>
                  <h3 className="text-editorial-h3 text-charcoal font-normal">
                    {suite.name}
                  </h3>
                  <p className="mt-4 text-sm sm:text-[15px] leading-[1.8] text-muted font-light">
                    {suite.description}
                  </p>

                  {/* Architectural Specification Grid */}
                  <dl className="mt-7 grid grid-cols-2 gap-y-4 gap-x-6 border-y border-sand py-5 text-xs">
                    <div>
                      <dt className="text-[10px] tracking-[0.18em] uppercase text-muted">
                        Interior &amp; Veranda
                      </dt>
                      <dd className="mt-1 text-charcoal font-medium">
                        {suite.sizeSqm} sq m ({suite.sizeSqft} sq ft)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] tracking-[0.18em] uppercase text-muted">
                        Occupancy
                      </dt>
                      <dd className="mt-1 text-charcoal font-medium">
                        Up to {suite.maxOccupancy} guests
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] tracking-[0.18em] uppercase text-muted">
                        Sample Rate (Dev)
                      </dt>
                      <dd className="mt-1 text-charcoal font-medium">
                        From {formatInr(suite.devSampleNightlyRateInr)} / night
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] tracking-[0.18em] uppercase text-muted">
                        Aspect
                      </dt>
                      <dd className="mt-1 text-charcoal font-medium">
                        {suite.viewType}
                      </dd>
                    </div>
                  </dl>

                  {/* Signature Facilities */}
                  <ul className="mt-6 space-y-2 text-xs text-charcoal/85">
                    {suite.facilities.map((facility) => (
                      <li key={facility} className="flex items-center gap-3">
                        <span className="w-3 h-px bg-gold shrink-0" />
                        <span>{facility}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => setActiveSuite(suite)}
                      className="px-6 py-3.5 bg-forest text-ivory text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-forest-deep transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                    >
                      <span>Explore Suite</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={onReserveSuiteClick}
                      className="editorial-link text-[11px] font-medium tracking-[0.2em] uppercase text-charcoal py-1 cursor-pointer"
                    >
                      Check Dates
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Suite Specification Modal (Phase 1 Preview before Phase 3 dedicated slug pages) */}
      {activeSuite && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="suite-modal-title"
          className="fixed inset-0 z-50 bg-charcoal/65 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveSuite(null)}
        >
          <div
            className="bg-ivory border border-sand max-w-[840px] w-full overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-charcoal">
              <Image
                src={activeSuite.image}
                alt={activeSuite.imageAlt}
                fill
                sizes="(max-width: 840px) 100vw, 840px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveSuite(null)}
                aria-label="Close suite details"
                className="absolute top-4 right-4 w-10 h-10 bg-ivory/95 text-charcoal flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-9">
              <p className="text-eyebrow text-gold">
                {activeSuite.categoryLabel}
              </p>
              <h3
                id="suite-modal-title"
                className="font-serif text-3xl text-charcoal mt-2"
              >
                {activeSuite.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {activeSuite.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-sand py-4 text-xs">
                <div>
                  <span className="block text-[10px] tracking-[0.18em] uppercase text-muted">
                    Bedding
                  </span>
                  <span className="mt-1 block text-charcoal font-medium">
                    {activeSuite.bedConfiguration}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.18em] uppercase text-muted">
                    Check-in / Check-out
                  </span>
                  <span className="mt-1 block text-charcoal font-medium">
                    {RESORT_IDENTITY.checkInTime} /{" "}
                    {RESORT_IDENTITY.checkOutTime}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.18em] uppercase text-muted">
                    Illustrative Rate (Dev)
                  </span>
                  <span className="mt-1 block text-charcoal font-medium">
                    {formatInr(activeSuite.devSampleNightlyRateInr)} / night +
                    taxes
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[11px] text-muted">
                  Sample specification preview. Full room details &amp; live PMS
                  booking open in Phase 3–5.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSuite(null);
                    onReserveSuiteClick();
                  }}
                  className="px-6 py-3.5 bg-forest text-ivory text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-forest-deep transition-colors cursor-pointer shrink-0"
                >
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
