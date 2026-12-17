"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  addDays,
  addMonths,
  differenceInNights,
  formatFullDate,
  formatMonthTitle,
  formatShortDate,
  getMonthGridDays,
  isSameDay,
  parseIsoDate,
  toIsoDateString,
} from "@/lib/booking/date-utils";
import {
  getDevCalendarRules,
  getRequiredMinimumStay,
  rangeContainsUnavailableDate,
} from "@/lib/booking/dev-availability";

interface DateRangePickerProps {
  isOpen: boolean;
  onClose: () => void;
  checkIn: string | null;
  checkOut: string | null;
  onChangeRange: (checkIn: string | null, checkOut: string | null) => void;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function DateRangePicker({
  isOpen,
  onClose,
  checkIn,
  checkOut,
  onChangeRange,
}: DateRangePickerProps) {
  const rules = useMemo(() => getDevCalendarRules(), []);
  const [visibleMonth, setVisibleMonth] = useState<Date>(() => {
    if (checkIn) {
      const parsed = parseIsoDate(checkIn);
      return new Date(parsed.getFullYear(), parsed.getMonth(), 1);
    }
    return new Date(rules.minDate.getFullYear(), rules.minDate.getMonth(), 1);
  });
  const [hoveredIso, setHoveredIso] = useState<string | null>(null);
  const [calendarNotice, setCalendarNotice] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const secondMonth = addMonths(visibleMonth, 1);
  const canGoPrev =
    visibleMonth.getFullYear() > rules.minDate.getFullYear() ||
    (visibleMonth.getFullYear() === rules.minDate.getFullYear() &&
      visibleMonth.getMonth() > rules.minDate.getMonth());

  const canGoNext =
    visibleMonth.getFullYear() < rules.maxDate.getFullYear() ||
    (visibleMonth.getFullYear() === rules.maxDate.getFullYear() &&
      visibleMonth.getMonth() < rules.maxDate.getMonth() - 1);

  const handleDayClick = (date: Date) => {
    const iso = toIsoDateString(date);
    setCalendarNotice(null);

    if (date < rules.minDate || rules.unavailableDates.has(iso)) {
      return;
    }

    // Start new selection if none selected, or both already selected, or clicked before checkIn
    if (!checkIn || (checkIn && checkOut) || iso <= checkIn) {
      onChangeRange(iso, null);
      const minStay = getRequiredMinimumStay(iso, rules.peakMinimumStayDates);
      if (minStay > 1) {
        setCalendarNotice(
          `${formatShortDate(iso)} requires a ${minStay}-night minimum stay.`
        );
      }
      return;
    }

    // Selecting checkOut after checkIn
    const blocked = rangeContainsUnavailableDate(
      checkIn,
      iso,
      rules.unavailableDates
    );
    if (blocked) {
      setCalendarNotice(
        `Dates across ${formatShortDate(
          blocked
        )} are unavailable in sample inventory. Please select another range.`
      );
      return;
    }

    const nights = differenceInNights(checkIn, iso);
    const minStay = getRequiredMinimumStay(checkIn, rules.peakMinimumStayDates);
    if (nights < minStay) {
      setCalendarNotice(
        `Selected arrival requires at least ${minStay} nights. Please choose ${formatShortDate(
          toIsoDateString(addDays(parseIsoDate(checkIn), minStay))
        )} or later.`
      );
      return;
    }

    onChangeRange(checkIn, iso);
  };

  const handleDayKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    date: Date
  ) => {
    let deltaDays = 0;
    if (e.key === "ArrowRight") deltaDays = 1;
    else if (e.key === "ArrowLeft") deltaDays = -1;
    else if (e.key === "ArrowDown") deltaDays = 7;
    else if (e.key === "ArrowUp") deltaDays = -7;
    else return;

    e.preventDefault();
    const target = addDays(date, deltaDays);
    if (target < rules.minDate || target > rules.maxDate) return;

    const targetIso = toIsoDateString(target);
    const targetMonth = new Date(target.getFullYear(), target.getMonth(), 1);
    const secondMonthEnd = new Date(
      secondMonth.getFullYear(),
      secondMonth.getMonth() + 1,
      0
    );

    if (target < visibleMonth) {
      setVisibleMonth(targetMonth);
    } else if (target > secondMonthEnd) {
      setVisibleMonth(addMonths(targetMonth, -1));
    }

    requestAnimationFrame(() => {
      const btn = dialogRef.current?.querySelector<HTMLButtonElement>(
        `button[data-date="${targetIso}"]`
      );
      btn?.focus();
    });
  };

  const renderMonth = (monthDate: Date, hideOnMobile = false) => {
    const year = monthDate.getFullYear();
    const monthIndex = monthDate.getMonth();
    const days = getMonthGridDays(year, monthIndex);

    return (
      <div className={hideOnMobile ? "hidden md:block" : "block"}>
        <div className="text-center font-serif text-lg tracking-[0.06em] text-charcoal mb-3">
          {formatMonthTitle(year, monthIndex)}
        </div>
        <div
          role="row"
          className="grid grid-cols-7 text-center text-[10px] tracking-[0.18em] uppercase text-muted mb-2"
        >
          {WEEKDAYS.map((day) => (
            <div key={day} className="py-1" role="columnheader">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1">
          {days.map((date, idx) => {
            if (!date) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }

            const iso = toIsoDateString(date);
            const isPast = date < rules.minDate;
            const isUnavailable = rules.unavailableDates.has(iso);
            const isPeakMinStay = rules.peakMinimumStayDates.has(iso);
            const isDisabled = isPast || isUnavailable;
            const isToday = isSameDay(date, rules.minDate);

            const isStart = checkIn === iso;
            const isEnd = checkOut === iso;

            const previewEnd =
              checkIn && !checkOut && hoveredIso && hoveredIso > checkIn
                ? hoveredIso
                : checkOut;

            const isInRange =
              Boolean(checkIn && previewEnd) &&
              iso > (checkIn as string) &&
              iso < (previewEnd as string);

            return (
              <div
                key={iso}
                className={`relative h-10 flex items-center justify-center ${
                  isInRange ? "bg-sand/55" : ""
                } ${isStart && previewEnd ? "bg-gradient-to-r from-transparent to-sand/55" : ""} ${
                  isEnd && checkIn ? "bg-gradient-to-l from-transparent to-sand/55" : ""
                }`}
              >
                <button
                  type="button"
                  data-date={iso}
                  disabled={isDisabled}
                  onClick={() => handleDayClick(date)}
                  onMouseEnter={() => setHoveredIso(iso)}
                  onMouseLeave={() => setHoveredIso(null)}
                  onKeyDown={(e) => handleDayKeyDown(e, date)}
                  aria-label={`${formatFullDate(iso)}${
                    isUnavailable
                      ? ", unavailable in sample calendar"
                      : isPeakMinStay
                        ? ", 2-night minimum stay"
                        : ""
                  }${isStart ? ", selected check-in" : ""}${
                    isEnd ? ", selected check-out" : ""
                  }`}
                  aria-pressed={isStart || isEnd}
                  className={`w-9 h-9 text-xs font-medium flex flex-col items-center justify-center transition-colors relative ${
                    isStart || isEnd
                      ? "bg-forest text-ivory font-semibold cursor-pointer"
                      : isDisabled
                        ? "text-muted/45 line-through cursor-not-allowed"
                        : "text-charcoal hover:bg-forest/10 cursor-pointer"
                  } ${isToday && !isStart && !isEnd ? "border border-gold" : ""}`}
                >
                  <span>{date.getDate()}</span>
                  {isPeakMinStay && !isDisabled && !isStart && !isEnd && (
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-gold absolute bottom-1"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-label="Select check-in and check-out dates"
      className="mt-3 md:mt-0 md:absolute md:left-0 md:top-full md:mt-3 w-full md:w-[680px] bg-white border border-sand shadow-[0_24px_60px_-15px_rgba(24,26,24,0.2)] p-5 sm:p-6 z-50"
    >
      {/* Header Controls */}
      <div className="flex items-center justify-between border-b border-sand pb-3 mb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={() => setVisibleMonth(addMonths(visibleMonth, -1))}
            aria-label="Previous month"
            className="p-2 border border-sand text-charcoal disabled:opacity-35 hover:border-charcoal transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => setVisibleMonth(addMonths(visibleMonth, 1))}
            aria-label="Next month"
            className="p-2 border border-sand text-charcoal disabled:opacity-35 hover:border-charcoal transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-[11px] tracking-[0.16em] uppercase text-muted">
          {checkIn && !checkOut
            ? `Check-in: ${formatShortDate(checkIn)} — Select check-out`
            : checkIn && checkOut
              ? `${formatShortDate(checkIn)} to ${formatShortDate(checkOut)} (${differenceInNights(
                  checkIn,
                  checkOut
                )} nights)`
              : "Select check-in date"}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close calendar"
          className="p-1.5 text-muted hover:text-charcoal transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Dual Month Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {renderMonth(visibleMonth, false)}
        {renderMonth(secondMonth, true)}
      </div>

      {/* Validation / Calendar Notice */}
      {calendarNotice && (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 text-xs text-error bg-ivory border-l-2 border-error px-3 py-2"
        >
          {calendarNotice}
        </p>
      )}

      {/* Legend & Footer Actions */}
      <div className="mt-5 pt-4 border-t border-sand flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-[10px] tracking-[0.12em] uppercase text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-forest inline-block" />
            Selected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-gold inline-block" />
            2-Night Min. Stay
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="line-through text-muted/65">12</span>
            Unavailable (Sample)
          </span>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => {
              onChangeRange(null, null);
              setCalendarNotice(null);
            }}
            className="text-[11px] tracking-[0.18em] uppercase text-muted hover:text-charcoal px-2 py-1.5 cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-forest text-ivory text-[11px] tracking-[0.18em] uppercase hover:bg-forest-deep transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
