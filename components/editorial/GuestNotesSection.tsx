import React from "react";

/**
 * Per PRD Section 10: Do not generate fictional ratings or testimonials.
 * This section presents verified hospitality pledges and clearly marks where
 * verified post-stay guestbook notes will be published upon property opening.
 */
export function GuestNotesSection() {
  return (
    <section
      aria-labelledby="guest-notes-heading"
      className="py-20 lg:py-24 px-6 sm:px-10 xl:px-14 bg-sand/25 border-t border-sand"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center max-w-[660px] mx-auto">
          <p className="text-eyebrow text-gold mb-3">
            Guest Experiences &amp; Hospitality Standard
          </p>
          <h2
            id="guest-notes-heading"
            className="text-editorial-h2 uppercase text-charcoal font-normal"
          >
            A Quiet Commitment to Authentic Reviews
          </h2>
          <p className="mt-4 text-sm text-muted font-light leading-relaxed">
            Verified guest reflections will appear here directly from our
            in-residence guestbook once the sanctuary welcomes its inaugural
            guests. Until launch, we share the three principles guiding every
            stay.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-sand pt-10">
          <div>
            <p className="text-eyebrow text-forest">01 · Unhurried Arrival</p>
            <p className="mt-3 font-serif text-2xl text-charcoal">
              No Front Desk Queues
            </p>
            <p className="mt-2.5 text-xs sm:text-sm text-muted font-light leading-relaxed">
              Guests arrive directly at the shaded Gomugam Retreat veranda
              or private boat jetty with chilled tender coconut and quiet
              in-suite registration.
            </p>
          </div>

          <div>
            <p className="text-eyebrow text-forest">02 · Direct Stewardship</p>
            <p className="mt-3 font-serif text-2xl text-charcoal">
              Crafted with Local Artisans
            </p>
            <p className="mt-2.5 text-xs sm:text-sm text-muted font-light leading-relaxed">
              Every brass <em>nilavilakku</em>, handloom cotton drape, and carved
              teak column is produced alongside generational craftspeople from
              Kottayam and Thrissur.
            </p>
          </div>

          <div>
            <p className="text-eyebrow text-forest">03 · Transparent Stays</p>
            <p className="mt-3 font-serif text-2xl text-charcoal">
              Direct Reservation Parity
            </p>
            <p className="mt-2.5 text-xs sm:text-sm text-muted font-light leading-relaxed">
              Direct bookings receive clear rate breakdowns without hidden
              surcharges, priority suite allocation, and personal pre-arrival
              concierge planning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
