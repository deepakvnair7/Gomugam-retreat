"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarCheck, Info, X } from "lucide-react";
import { formatInr, formatShortDate } from "@/lib/booking/date-utils";
import type {
  BookingQuery,
  DevAvailabilityResponse,
  DevAvailabilityRoomResult,
} from "@/types/resort";

interface AvailabilityPanelProps {
  query: BookingQuery;
  response: DevAvailabilityResponse;
  onApplyAlternative: (checkIn: string, checkOut: string) => void;
  onDismiss: () => void;
}

export function AvailabilityPanel({
  query,
  response,
  onApplyAlternative,
  onDismiss,
}: AvailabilityPanelProps) {
  const [selectedSuite, setSelectedSuite] =
    useState<DevAvailabilityRoomResult | null>(null);

  return (
    <section
      aria-label="Suite availability results"
      className="max-w-[1160px] mx-auto mt-5 bg-white border border-sand shadow-[0_18px_48px_-16px_rgba(24,26,24,0.12)]"
    >
      {/* Development Data Transparency Notice */}
      <div className="bg-ivory border-b border-sand px-5 sm:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2.5 text-xs text-charcoal">
          <Info
            className="w-4 h-4 text-gold shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          />
          <p>
            <strong className="font-medium uppercase tracking-[0.12em] text-[10px] mr-2 text-forest">
              Development Sample Data
            </strong>
            Illustrative suite rates and sample availability for Phase 1
            preview. Live PMS inventory will connect in Phase 5.
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close availability results"
          className="self-end sm:self-auto inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-muted hover:text-charcoal cursor-pointer"
        >
          <span>Close</span>
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Summary Bar */}
      <div className="px-5 sm:px-8 py-5 border-b border-sand flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <p className="text-eyebrow text-muted">
            {formatShortDate(query.checkIn)} — {formatShortDate(query.checkOut)}{" "}
            · {response.nights} {response.nights === 1 ? "Night" : "Nights"} ·{" "}
            {query.adults} {query.adults === 1 ? "Adult" : "Adults"}
            {query.children > 0
              ? `, ${query.children} ${
                  query.children === 1 ? "Child" : "Children"
                }`
              : ""}
          </p>
          <p className="mt-1 font-serif text-xl sm:text-2xl text-charcoal">
            {response.message}
          </p>
        </div>

        {response.alternativeSuggestion && (
          <button
            type="button"
            onClick={() =>
              onApplyAlternative(
                response.alternativeSuggestion!.checkIn,
                response.alternativeSuggestion!.checkOut
              )
            }
            className="self-start md:self-auto px-5 py-2.5 bg-forest text-ivory text-[11px] tracking-[0.18em] uppercase hover:bg-forest-deep transition-colors cursor-pointer"
          >
            {response.alternativeSuggestion.label}
          </button>
        )}
      </div>

      {/* Results List */}
      {response.results.length > 0 && (
        <div className="divide-y divide-sand">
          {response.results.map((item) => (
            <article
              key={item.suite.id}
              className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-[280px_1fr_240px] gap-6 items-start"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
                <Image
                  src={item.suite.image}
                  alt={item.suite.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 280px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-3">
                <p className="text-eyebrow text-gold">
                  {item.suite.categoryLabel}
                </p>
                <h3 className="font-serif text-2xl text-charcoal">
                  {item.suite.name}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.suite.tagline}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-charcoal/85 pt-1">
                  <span>
                    Size: {item.suite.sizeSqm} sq m ({item.suite.sizeSqft} sq ft)
                  </span>
                  <span>Max Occupancy: {item.suite.maxOccupancy} guests</span>
                  <span>{item.suite.bedConfiguration}</span>
                </div>
                <ul className="pt-2 space-y-1">
                  {item.conditions.map((cond) => (
                    <li
                      key={cond}
                      className="text-xs text-muted flex items-center gap-2"
                    >
                      <span className="w-1 h-1 bg-gold inline-block" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t lg:border-t-0 lg:border-l border-sand pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-between h-full">
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-muted">
                    Indicative Sample Rate
                  </p>
                  <p className="font-serif text-2xl text-charcoal mt-1">
                    {formatInr(item.nightlyRateInr)}
                    <span className="text-xs font-sans text-muted font-normal">
                      {" "}
                      / night
                    </span>
                  </p>

                  <dl className="mt-3 space-y-1 text-xs text-muted border-t border-sand pt-3">
                    <div className="flex justify-between">
                      <dt>
                        {item.nights} {item.nights === 1 ? "night" : "nights"}
                      </dt>
                      <dd className="text-charcoal">
                        {formatInr(item.roomSubtotalInr)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Est. Taxes (18% GST)</dt>
                      <dd className="text-charcoal">
                        {formatInr(item.estimatedTaxInr)}
                      </dd>
                    </div>
                    <div className="flex justify-between font-medium text-charcoal pt-1.5 border-t border-sand/60">
                      <dt>Est. Total</dt>
                      <dd>{formatInr(item.totalEstimatedInr)}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedSuite(item)}
                    className="w-full py-3 bg-forest text-ivory text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-forest-deep transition-colors cursor-pointer"
                  >
                    Select Suite
                  </button>
                  <p className="mt-2 text-[10px] text-center text-muted tracking-[0.08em]">
                    Sample inventory: {item.unitsRemainingDev}{" "}
                    {item.unitsRemainingDev === 1 ? "suite" : "suites"} shown
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Selected Suite Phase-1 Confirmation Drawer */}
      {selectedSuite && (
        <div
          role="status"
          aria-live="polite"
          className="bg-forest text-ivory px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CalendarCheck
              className="w-5 h-5 text-gold shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
                Selection Staged (Development Preview)
              </p>
              <p className="text-sm text-ivory/90 mt-1">
                <strong>{selectedSuite.suite.name}</strong> for{" "}
                {formatShortDate(query.checkIn)} –{" "}
                {formatShortDate(query.checkOut)} (Est.{" "}
                {formatInr(selectedSuite.totalEstimatedInr)} incl. taxes).
                Full guest checkout and payment gateway integration open in
                Phase 4–5.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedSuite(null)}
            className="self-start sm:self-auto px-4 py-2 border border-ivory/35 text-[10px] tracking-[0.2em] uppercase hover:bg-ivory hover:text-charcoal transition-colors cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}
    </section>
  );
}
