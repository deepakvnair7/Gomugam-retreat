import React from "react";
import Image from "next/image";

export function DiningSection() {
  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="py-20 lg:py-28 px-6 sm:px-10 xl:px-14 bg-forest text-ivory scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Editorial Narrative */}
        <div className="lg:col-span-5">
          <p className="text-eyebrow text-gold mb-3">Coastal Gastronomy</p>
          <h2
            id="dining-heading"
            className="text-editorial-h2 uppercase text-ivory font-normal"
          >
            Oottupura &amp; The Water Pavilion
          </h2>

          <div aria-hidden="true" className="w-12 h-px bg-gold my-7" />

          <div className="space-y-4 text-sm sm:text-[15px] leading-[1.85] text-ivory/85 font-light">
            <p>
              Our kitchen follows the daily rhythms of the Vembanad catch and
              our peninsular spice garden. Mornings open with fermented
              toddy-leavened appams, heirloom red rice porridge, and estate
              single-origin filter coffee served on the shaded terrace.
            </p>
            <p>
              By twilight, the Water Pavilion sets five candlelit tables above
              the lagoon for clay-pot pearl spot, crushed Tellicherry pepper
              crab, and botanical infusions crafted without compromise.
            </p>
          </div>

          <dl className="mt-8 pt-6 border-t border-ivory/15 grid grid-cols-2 gap-6 text-xs">
            <div>
              <dt className="text-[10px] tracking-[0.2em] uppercase text-gold">
                Morning Veranda
              </dt>
              <dd className="mt-1.5 text-ivory/90">7:00 AM – 10:30 AM</dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.2em] uppercase text-gold">
                Water Pavilion Supper
              </dt>
              <dd className="mt-1.5 text-ivory/90">7:00 PM – 10:30 PM</dd>
            </div>
          </dl>
        </div>

        {/* Right Culinary Photograph */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-ivory/15">
            <Image
              src="/images/resort/dining-pavilion.jpg"
              alt="Candlelit open-air teakwood dining pavilion overlooking tranquil Kerala backwaters with artisanal coastal cuisine"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
