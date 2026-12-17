import React from "react";
import Image from "next/image";
import { WELLNESS_THERAPIES } from "@/lib/data/dev-resort-data";

export function WellnessSection() {
  return (
    <section
      id="wellness"
      aria-labelledby="wellness-heading"
      className="py-20 lg:py-28 px-6 sm:px-10 xl:px-14 bg-ivory border-t border-sand scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Calm Imagery */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
            <Image
              src="/images/resort/lotus-courtyard-detail.jpg"
              alt="Quiet stone lotus courtyard framed by dark teak pillars for Ayurveda and dawn meditation"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-[11px] tracking-[0.14em] uppercase text-muted">
            The Vaidyashala · Open-air treatment pavilions &amp; rain garden
          </p>
        </div>

        {/* Right Classical Ayurveda Narrative & Therapies */}
        <div className="lg:col-span-6 order-1 lg:order-2">
          <p className="text-eyebrow text-gold mb-3">
            Ayurveda &amp; Stillness
          </p>
          <h2
            id="wellness-heading"
            className="text-editorial-h2 uppercase text-charcoal font-normal"
          >
            Classical Kerala Restoration
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-[1.85] text-muted font-light">
            Guided by our resident Ayurvedic <em>Vaidya</em>, therapies are
            prepared fresh with cold-pressed herbal oils and botanicals
            cultivated on the peninsula. Dawn pranayama takes place overlooking
            the lotus court before the backwaters warm.
          </p>

          <div className="mt-8 border-t border-sand divide-y divide-sand">
            {WELLNESS_THERAPIES.map((therapy) => (
              <div key={therapy.id} className="py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-charcoal">
                    {therapy.name}
                  </h3>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-gold shrink-0">
                    {therapy.duration}
                  </span>
                </div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-forest mt-1">
                  {therapy.sanskritSubtitle}
                </p>
                <p className="mt-2 text-sm text-muted font-light leading-relaxed">
                  {therapy.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
