"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown, Loader2 } from "lucide-react";
import { DateRangePicker } from "@/components/booking/DateRangePicker";
import { GuestStepper } from "@/components/booking/GuestStepper";
import { AvailabilityPanel } from "@/components/booking/AvailabilityPanel";
import {
  differenceInNights,
  formatShortDate,
} from "@/lib/booking/date-utils";
import { queryDevAvailability } from "@/lib/booking/dev-availability";
import { RESORT_IDENTITY } from "@/lib/data/dev-resort-data";
import type { BookingQuery, DevAvailabilityResponse } from "@/types/resort";

interface BookingBarProps {
  bookingTriggerRef?: React.RefObject<HTMLButtonElement | null>;
  checkIn: string | null;
  checkOut: string | null;
  onDatesChange: (checkIn: string | null, checkOut: string | null) => void;
}

export function BookingBar({
  bookingTriggerRef,
  checkIn,
  checkOut,
  onDatesChange,
}: BookingBarProps) {
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [childrenAges, setChildrenAges] = useState<number[]>([]);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [availabilityResult, setAvailabilityResult] =
    useState<DevAvailabilityResponse | null>(null);
  const [lastQuery, setLastQuery] = useState<BookingQuery | null>(null);
  const [showMobileStickyBar, setShowMobileStickyBar] = useState(false);

  const barContainerRef = useRef<HTMLDivElement>(null);

  // Close calendar when clicking outside container
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        barContainerRef.current &&
        !barContainerRef.current.contains(event.target as Node)
      ) {
        setCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Show the mobile sticky booking trigger after the booking panel scrolls behind the header
  useEffect(() => {
    const handleScroll = () => {
      if (!barContainerRef.current) return;
      const rect = barContainerRef.current.getBoundingClientRect();
      setShowMobileStickyBar(rect.bottom < 64);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (showMobileStickyBar) {
      document.body.style.paddingBottom = "calc(60px + env(safe-area-inset-bottom))";
    } else {
      document.body.style.paddingBottom = "";
    }
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [showMobileStickyBar]);

  const handleChildrenChange = (nextChildren: number) => {
    setChildren(nextChildren);
    setChildrenAges((prev) => {
      if (nextChildren === 0) return [];
      if (nextChildren > prev.length) {
        return [
          ...prev,
          ...Array(nextChildren - prev.length).fill(5),
        ];
      }
      return prev.slice(0, nextChildren);
    });
    setValidationError(null);
  };

  const handleChildAgeChange = (index: number, age: number) => {
    setChildrenAges((prev) => prev.map((v, i) => (i === index ? age : v)));
  };

  const runAvailabilitySearch = async (
    targetIn: string | null,
    targetOut: string | null
  ) => {
    setValidationError(null);

    if (!targetIn || !targetOut) {
      setValidationError(
        "Please select both a check-in and check-out date to check suite availability."
      );
      setCalendarOpen(true);
      return;
    }

    const nights = differenceInNights(targetIn, targetOut);
    if (nights < 1) {
      setValidationError(
        "Check-out date must be at least one night after your check-in date."
      );
      setCalendarOpen(true);
      return;
    }

    if (adults < 1) {
      setValidationError("At least one adult guest is required per reservation.");
      return;
    }

    if (adults + children > RESORT_IDENTITY.maxTotalGuestsPerBooking) {
      setValidationError(
        `Online availability checks support up to ${RESORT_IDENTITY.maxTotalGuestsPerBooking} guests per search. For multi-pavilion family estates, please contact our reservations desk.`
      );
      return;
    }

    const query: BookingQuery = {
      checkIn: targetIn,
      checkOut: targetOut,
      adults,
      children,
      childrenAges,
    };

    setCalendarOpen(false);
    setIsChecking(true);
    try {
      const response = await queryDevAvailability(query);
      setLastQuery(query);
      setAvailabilityResult(response);
    } finally {
      setIsChecking(false);
    }
  };

  const dateSummaryText =
    checkIn && checkOut
      ? `${formatShortDate(checkIn)} — ${formatShortDate(checkOut)} · ${differenceInNights(
          checkIn,
          checkOut
        )} ${differenceInNights(checkIn, checkOut) === 1 ? "Night" : "Nights"}`
      : checkIn
        ? `${formatShortDate(checkIn)} — Select Checkout`
        : "Select Dates";

  return (
    <>
      <div
        id="booking-panel"
        ref={barContainerRef}
        className="relative z-30 px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 lg:-mt-14 scroll-mt-28"
      >
        <div className="max-w-[1160px] mx-auto bg-white border border-sand shadow-[0_20px_50px_-18px_rgba(24,26,24,0.16)] p-5 sm:p-7 lg:px-9 lg:py-7">
          {/* Note: Strictly NO promo code field included per PRD Section 07 */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runAvailabilitySearch(checkIn, checkOut);
            }}
            noValidate
            aria-label="Suite availability search"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.65fr_1fr_1fr_auto] gap-6 lg:gap-8 items-end">
              {/* 1. Check-In / Check-Out Date Range */}
              <div className="relative md:col-span-2 lg:col-span-1">
                <label
                  htmlFor="booking-date-trigger"
                  className="block text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal mb-2.5"
                >
                  Check-In / Check-Out
                </label>
                <button
                  ref={bookingTriggerRef}
                  id="booking-date-trigger"
                  type="button"
                  onClick={() => setCalendarOpen((prev) => !prev)}
                  aria-expanded={calendarOpen}
                  aria-haspopup="dialog"
                  className="w-full flex items-center justify-between gap-3 border-b border-charcoal/40 hover:border-charcoal pb-2.5 pt-1 text-left transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] tracking-[0.08em] uppercase text-charcoal font-medium">
                    <Calendar
                      className="w-4 h-4 text-muted shrink-0"
                      aria-hidden="true"
                    />
                    <span>{dateSummaryText}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted transition-transform duration-200 ${
                      calendarOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <DateRangePicker
                  isOpen={calendarOpen}
                  onClose={() => setCalendarOpen(false)}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  onChangeRange={(nextIn, nextOut) => {
                    onDatesChange(nextIn, nextOut);
                    setValidationError(null);
                  }}
                />
              </div>

              {/* 2. Adults Counter */}
              <GuestStepper
                id="booking-adults-counter"
                label="Adults"
                value={adults}
                min={1}
                max={RESORT_IDENTITY.maxAdultsPerBooking}
                onChange={(val) => {
                  setAdults(val);
                  setValidationError(null);
                }}
                helperText="18+ yrs"
              />

              {/* 3. Children Counter */}
              <GuestStepper
                id="booking-children-counter"
                label="Children"
                value={children}
                min={0}
                max={RESORT_IDENTITY.maxChildrenPerBooking}
                onChange={handleChildrenChange}
                helperText="0–17 yrs"
              />

              {/* 4. Check Availability Submit Button */}
              <div className="md:col-span-2 lg:col-span-1">
                <button
                  type="submit"
                  disabled={isChecking}
                  className="w-full lg:w-auto min-w-[210px] px-7 py-4 bg-forest text-ivory text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-forest-deep transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  {isChecking && (
                    <Loader2
                      className="w-4 h-4 animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {isChecking ? "Checking..." : "Check Availability"}
                  </span>
                </button>
              </div>
            </div>

            {/* Conditional Children's Ages (shown ONLY when children > 0 for pricing accuracy) */}
            {children > 0 && (
              <div className="mt-5 pt-4 border-t border-sand flex flex-wrap items-center gap-4">
                <span className="text-[10px] tracking-[0.18em] uppercase text-muted">
                  Children&apos;s Ages (for suite bedding &amp; tariff accuracy):
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {childrenAges.map((age, index) => (
                    <label
                      key={index}
                      className="inline-flex items-center gap-2 text-xs text-charcoal"
                    >
                      <span className="text-[11px] text-muted">
                        Child {index + 1}
                      </span>
                      <select
                        value={age}
                        onChange={(e) =>
                          handleChildAgeChange(index, Number(e.target.value))
                        }
                        aria-label={`Age of child ${index + 1}`}
                        className="border border-sand bg-ivory px-2.5 py-1 text-xs text-charcoal focus:border-forest"
                      >
                        <option value={0}>Under 1 yr</option>
                        {Array.from({ length: 17 }, (_, i) => i + 1).map(
                          (yr) => (
                            <option key={yr} value={yr}>
                              {yr} {yr === 1 ? "yr" : "yrs"}
                            </option>
                          )
                        )}
                      </select>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Inline Validation Message */}
            {validationError && (
              <p
                role="alert"
                className="mt-4 text-xs text-error bg-ivory border-l-2 border-error px-3.5 py-2.5"
              >
                {validationError}
              </p>
            )}
          </form>
        </div>

        {/* Availability Results Panel */}
        {availabilityResult && lastQuery && (
          <AvailabilityPanel
            query={lastQuery}
            response={availabilityResult}
            onApplyAlternative={(nextIn, nextOut) => {
              onDatesChange(nextIn, nextOut);
              void runAvailabilitySearch(nextIn, nextOut);
            }}
            onDismiss={() => setAvailabilityResult(null)}
          />
        )}
      </div>

      {/* Mobile Sticky Booking Trigger (after scrolling past hero booking bar) */}
      {showMobileStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-ivory/98 border-t border-sand px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3 shadow-[0_-8px_24px_-12px_rgba(24,26,24,0.16)]">
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.18em] uppercase text-muted truncate">
              {checkIn && checkOut
                ? `${formatShortDate(checkIn)} – ${formatShortDate(checkOut)}`
                : "Select Stay Dates"}
            </p>
            <p className="text-xs font-medium text-charcoal">
              {adults} {adults === 1 ? "Adult" : "Adults"}
              {children > 0 ? `, ${children} Child.` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              barContainerRef.current?.scrollIntoView({ behavior: "smooth" });
              setCalendarOpen(true);
            }}
            className="px-5 py-2.5 bg-forest text-ivory text-[10px] font-medium tracking-[0.2em] uppercase shrink-0 cursor-pointer"
          >
            Check Availability
          </button>
        </div>
      )}
    </>
  );
}
