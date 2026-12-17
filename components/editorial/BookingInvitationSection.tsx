"use client";

import React from "react";
import Image from "next/image";

interface BookingInvitationSectionProps {
  onCheckAvailabilityClick: () => void;
}

export function BookingInvitationSection({
  onCheckAvailabilityClick,
}: BookingInvitationSectionProps) {
  return (
    <section
      aria-labelledby="final-invitation-heading"
      className="relative py-28 sm:py-36 lg:py-44 px-6 sm:px-10 overflow-hidden bg-charcoal text-ivory"
    >
      <Image
        src="/images/resort/hero-infinity-dawn.jpg"
        alt="Serene infinity pool overlooking misty Kerala backwaters at golden dawn"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-charcoal/55"
      />

      <div className="relative z-10 max-w-[680px] mx-auto text-center">
        <p className="text-eyebrow text-gold mb-4">Direct Reservations</p>
        <h2
          id="final-invitation-heading"
          className="text-editorial-h2 uppercase text-ivory font-normal"
        >
          Begin Your Quiet Escape
        </h2>
        <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ivory/90 font-light max-w-[480px] mx-auto">
          Select your seasonal dates and let our Kumarakom concierge prepare a
          stay shaped around water, craft, and stillness.
        </p>

        <div className="mt-9">
          <button
            type="button"
            onClick={onCheckAvailabilityClick}
            className="px-8 py-4 bg-ivory text-charcoal text-[11px] font-medium tracking-[0.24em] uppercase hover:bg-sand transition-colors cursor-pointer"
          >
            Check Suite Availability
          </button>
        </div>
      </div>
    </section>
  );
}
