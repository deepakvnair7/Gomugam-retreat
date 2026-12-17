import React from "react";
import { Compass, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { RESORT_IDENTITY } from "@/lib/data/dev-resort-data";

export function DestinationSection() {
  return (
    <section
      id="contact"
      aria-labelledby="destination-heading"
      className="py-20 lg:py-28 px-6 sm:px-10 xl:px-14 bg-ivory border-t border-sand scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Arrival & Location Details */}
        <div className="lg:col-span-6">
          <p className="text-eyebrow text-gold mb-3">
            Destination &amp; Arrivals
          </p>
          <h2
            id="destination-heading"
            className="text-editorial-h2 uppercase text-charcoal font-normal"
          >
            Vembanad Peninsula, Kumarakom
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-muted font-light leading-[1.85] max-w-[520px]">
            Tucked along the tranquil western shore of Lake Vembanad, Gomugam Retreat
            Retreat sits within easy reach of Cochin International Airport
            while remaining sheltered from coastal highway noise.
          </p>

          <dl className="mt-8 border-t border-sand divide-y divide-sand text-xs sm:text-sm">
            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-[11px] tracking-[0.16em] uppercase text-muted">
                Cochin Int&apos;l Airport (COK)
              </dt>
              <dd className="text-charcoal font-medium text-right">
                78 km · ~75 min private car transfer
              </dd>
            </div>
            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-[11px] tracking-[0.16em] uppercase text-muted">
                Kottayam Railway Station
              </dt>
              <dd className="text-charcoal font-medium text-right">
                16 km · ~30 min scenic drive
              </dd>
            </div>
            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-[11px] tracking-[0.16em] uppercase text-muted">
                Kumarakom Bird Sanctuary
              </dt>
              <dd className="text-charcoal font-medium text-right">
                10 min by private motor launch
              </dd>
            </div>
            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-[11px] tracking-[0.16em] uppercase text-muted">
                Fort Kochi Heritage Quarter
              </dt>
              <dd className="text-charcoal font-medium text-right">
                54 km · ~90 min coastal drive
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Architectural Location Card & Direct Concierge */}
        <div className="lg:col-span-6 bg-white border border-sand p-7 sm:p-10">
          <div className="flex items-center justify-between border-b border-sand pb-5">
            <div>
              <p className="text-eyebrow text-gold">Coordinates</p>
              <p className="mt-1 font-serif text-2xl text-charcoal">
                {RESORT_IDENTITY.coordinates}
              </p>
            </div>
            <Compass className="w-6 h-6 text-forest" aria-hidden="true" />
          </div>

          <div className="mt-6 space-y-5 text-sm text-charcoal">
            <div className="flex items-start gap-3">
              <MapPin
                className="w-4 h-4 text-gold shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium">Gomugam Retreat</p>
                {RESORT_IDENTITY.addressLines.map((line) => (
                  <p key={line} className="text-muted font-light">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone
                className="w-4 h-4 text-gold shrink-0"
                aria-hidden="true"
              />
              <a
                href={RESORT_IDENTITY.phoneHref}
                className="hover:text-forest transition-colors"
              >
                {RESORT_IDENTITY.phoneDisplay} (Reservations &amp; Arrivals Desk)
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail
                className="w-4 h-4 text-gold shrink-0"
                aria-hidden="true"
              />
              <a
                href={RESORT_IDENTITY.emailHref}
                className="hover:text-forest transition-colors"
              >
                {RESORT_IDENTITY.emailDisplay}
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-sand flex flex-wrap items-center gap-4">
            <a
              href={RESORT_IDENTITY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-forest text-ivory text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-forest-deep transition-colors inline-flex items-center gap-2"
            >
              <span>Open Directions</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href={RESORT_IDENTITY.emailHref}
              className="px-6 py-3.5 border border-charcoal/35 text-charcoal text-[11px] font-medium tracking-[0.2em] uppercase hover:border-charcoal transition-colors"
            >
              Arrange Private Transfer
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
