"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/editorial/HeroSection";
import { BookingBar } from "@/components/booking/BookingBar";
import { IntroductionSection } from "@/components/editorial/IntroductionSection";
import { AccommodationSection } from "@/components/editorial/AccommodationSection";
import { ExperiencesSection } from "@/components/editorial/ExperiencesSection";
import { DiningSection } from "@/components/editorial/DiningSection";
import { WellnessSection } from "@/components/editorial/WellnessSection";
import { GallerySection } from "@/components/editorial/GallerySection";
import { GuestNotesSection } from "@/components/editorial/GuestNotesSection";
import { ResortPolicySection } from "@/components/editorial/ResortPolicySection";
import { DestinationSection } from "@/components/editorial/DestinationSection";
import { BookingInvitationSection } from "@/components/editorial/BookingInvitationSection";
import {
  addDays,
  getTodayLocal,
  toIsoDateString,
} from "@/lib/booking/date-utils";

gsap.registerPlugin(ScrollTrigger);

export function HomeExperience() {
  const [checkIn, setCheckIn] = useState<string | null>(() =>
    toIsoDateString(addDays(getTodayLocal(), 3))
  );
  const [checkOut, setCheckOut] = useState<string | null>(() =>
    toIsoDateString(addDays(getTodayLocal(), 6))
  );
  const bookingDateTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      const revealBlocks = gsap.utils.toArray<HTMLElement>(".editorial-fade");
      revealBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: block,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToBookingPanel = () => {
    const panel = document.getElementById("booking-panel");
    if (panel) {
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      bookingDateTriggerRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <SiteHeader onBookNowClick={scrollToBookingPanel} />

      <main id="main-content" ref={mainRef} className="flex-1">
        {/* Section 01 — Cinematic Hero */}
        <HeroSection />

        {/* Section 02 — Signature Overlapping Booking Interface */}
        <BookingBar
          bookingTriggerRef={bookingDateTriggerRef}
          checkIn={checkIn}
          checkOut={checkOut}
          onDatesChange={(nextIn, nextOut) => {
            setCheckIn(nextIn);
            setCheckOut(nextOut);
          }}
        />

        {/* Section 03 — About Gomugam Retreat (between Home and Accommodation) */}
        <IntroductionSection />

        {/* Section 04 — Accommodation */}
        <div className="editorial-fade">
          <AccommodationSection onReserveSuiteClick={scrollToBookingPanel} />
        </div>

        {/* Section 05 — Signature Experiences */}
        <div className="editorial-fade">
          <ExperiencesSection />
        </div>

        {/* Section 06 — Dining */}
        <div className="editorial-fade">
          <DiningSection />
        </div>

        {/* Section 07 — Wellness (Ayurveda & Stillness) */}
        <div className="editorial-fade">
          <WellnessSection />
        </div>

        {/* Section 08 — Editorial Gallery */}
        <div className="editorial-fade">
          <GallerySection />
        </div>

        {/* Section 09 — Guest Notes & Hospitality Commitments */}
        <div className="editorial-fade">
          <GuestNotesSection />
        </div>

        {/* Section 10 — Resort Policy & House Rules */}
        <div className="editorial-fade">
          <ResortPolicySection />
        </div>

        {/* Section 11 — Destination & Location */}
        <div className="editorial-fade">
          <DestinationSection />
        </div>

        {/* Section 12 — Final Booking Invitation */}
        <div className="editorial-fade">
          <BookingInvitationSection
            onCheckAvailabilityClick={scrollToBookingPanel}
          />
        </div>
      </main>

      {/* Section 13 — Premium Footer */}
      <Footer />
    </div>
  );
}
