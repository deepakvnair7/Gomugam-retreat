"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SIGNATURE_EXPERIENCES } from "@/lib/data/dev-resort-data";

export function ExperiencesSection() {
  const [selectedId, setSelectedId] = useState(SIGNATURE_EXPERIENCES[0].id);
  const activeExp =
    SIGNATURE_EXPERIENCES.find((e) => e.id === selectedId) ??
    SIGNATURE_EXPERIENCES[0];

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="py-20 lg:py-28 px-6 sm:px-10 xl:px-14 bg-sand/35 border-t border-sand scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Column + Interactive Experience Selector */}
        <div className="lg:col-span-5">
          <p className="text-eyebrow text-gold mb-3">Signature Experiences</p>
          <h2
            id="experiences-heading"
            className="text-editorial-h2 uppercase text-charcoal font-normal"
          >
            Following Kerala&apos;s Natural Cadence
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted font-light">
            From mist-wrapped dawn passages on Vembanad to dusk lamp-lighting
            gatherings on the veranda, every experience is guided privately at
            your pace.
          </p>

          <div
            role="tablist"
            aria-label="Curated resort experiences"
            className="mt-10 border-t border-charcoal/15 divide-y divide-charcoal/15"
          >
            {SIGNATURE_EXPERIENCES.map((item) => {
              const isSelected = item.id === activeExp.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left py-5 transition-colors cursor-pointer group ${
                    isSelected ? "opacity-100" : "opacity-65 hover:opacity-95"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="inline-flex items-baseline gap-4">
                      <span className="text-[11px] tracking-[0.2em] text-gold font-medium">
                        {item.number}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-charcoal group-hover:text-forest transition-colors">
                        {item.title}
                      </span>
                    </span>
                    <span className="text-[10px] tracking-[0.18em] uppercase text-muted shrink-0">
                      {item.duration}
                    </span>
                  </div>

                  {isSelected && (
                    <div className="mt-3 pl-8 space-y-2">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-forest">
                        {item.timing}
                      </p>
                      <p className="text-sm leading-relaxed text-muted font-light">
                        {item.summary}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Asymmetrical Imagery Composition */}
        <div className="lg:col-span-7 grid grid-cols-12 gap-5 items-end">
          <div className="col-span-12 sm:col-span-10 sm:col-start-2 relative aspect-[4/3] overflow-hidden bg-charcoal">
            <Image
              key={activeExp.id}
              src={activeExp.image}
              alt={activeExp.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover transition-opacity duration-500"
            />
          </div>

          <div className="col-span-12 sm:col-span-8 sm:col-start-1 bg-ivory border border-sand p-5 sm:p-6 sm:-mt-16 relative z-10">
            <p className="text-eyebrow text-gold">
              Curated Private Concierge · {activeExp.number}
            </p>
            <p className="mt-2 font-serif text-xl text-charcoal">
              {activeExp.title}
            </p>
            <p className="mt-1.5 text-xs text-muted leading-relaxed">
              Arranged privately for resident guests through our Kumarakom
              concierge team, timed to seasonal tides and light.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
