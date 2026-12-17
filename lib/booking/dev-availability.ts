import { DEV_SUITE_CATEGORIES } from "@/lib/data/dev-resort-data";
import {
  addDays,
  differenceInNights,
  formatShortDate,
  getTodayLocal,
  toIsoDateString,
} from "@/lib/booking/date-utils";
import type {
  BookingQuery,
  DevAvailabilityResponse,
  DevAvailabilityRoomResult,
} from "@/types/resort";

/**
 * DEVELOPMENT SAMPLE AVAILABILITY ADAPTER
 * ---------------------------------------------------------------------------
 * IMPORTANT: This module supplies clearly labelled development/demonstration
 * inventory ONLY. It does NOT represent live PMS room availability.
 * In Phase 5, replace this adapter with verified AxisRooms / eZee / Hotelogix
 * PMS inventory calls via Next.js server routes.
 */

export function getDevCalendarRules() {
  const today = getTodayLocal();

  // Sample unavailable / sold-out dates relative to today for interactive testing
  const unavailableDates = new Set<string>([
    toIsoDateString(addDays(today, 9)),
    toIsoDateString(addDays(today, 10)),
    toIsoDateString(addDays(today, 22)),
    toIsoDateString(addDays(today, 23)),
  ]);

  // Sample minimum-stay dates (e.g., weekend / peak nights requiring 2+ nights)
  const peakMinimumStayDates = new Set<string>([
    toIsoDateString(addDays(today, 14)),
    toIsoDateString(addDays(today, 15)),
    toIsoDateString(addDays(today, 28)),
    toIsoDateString(addDays(today, 29)),
  ]);

  return {
    minDate: today,
    maxDate: addDays(today, 365),
    unavailableDates,
    peakMinimumStayDates,
    defaultMinimumStay: 1,
    peakMinimumStay: 2,
  };
}

export function rangeContainsUnavailableDate(
  checkInIso: string,
  checkOutIso: string,
  unavailableDates: Set<string>
): string | null {
  const nights = differenceInNights(checkInIso, checkOutIso);
  const start = new Date(`${checkInIso}T00:00:00`);
  for (let i = 0; i < nights; i++) {
    const dayIso = toIsoDateString(addDays(start, i));
    if (unavailableDates.has(dayIso)) {
      return dayIso;
    }
  }
  return null;
}

export function getRequiredMinimumStay(
  checkInIso: string,
  peakDates: Set<string>
): number {
  return peakDates.has(checkInIso) ? 2 : 1;
}

export async function queryDevAvailability(
  query: BookingQuery
): Promise<DevAvailabilityResponse> {
  // Brief simulated latency so UI loading/disabled states can be verified cleanly
  await new Promise((resolve) => setTimeout(resolve, 350));

  const rules = getDevCalendarRules();
  const nights = differenceInNights(query.checkIn, query.checkOut);
  const minStayRequired = getRequiredMinimumStay(
    query.checkIn,
    rules.peakMinimumStayDates
  );

  if (nights < minStayRequired) {
    const suggestedOut = toIsoDateString(
      addDays(new Date(`${query.checkIn}T00:00:00`), minStayRequired)
    );
    return {
      isDevelopmentSampleData: true,
      status: "minimum_stay_not_met",
      message: `Selected arrival (${formatShortDate(
        query.checkIn
      )}) carries a ${minStayRequired}-night minimum stay requirement in our sample seasonal calendar.`,
      nights,
      minimumStayRequired: minStayRequired,
      alternativeSuggestion: {
        checkIn: query.checkIn,
        checkOut: suggestedOut,
        label: `Extend checkout to ${formatShortDate(suggestedOut)} (${minStayRequired} nights)`,
      },
      results: [],
    };
  }

  const blockedDate = rangeContainsUnavailableDate(
    query.checkIn,
    query.checkOut,
    rules.unavailableDates
  );

  if (blockedDate) {
    const nextAvailableIn = toIsoDateString(
      addDays(new Date(`${blockedDate}T00:00:00`), 2)
    );
    const nextAvailableOut = toIsoDateString(
      addDays(new Date(`${nextAvailableIn}T00:00:00`), Math.max(nights, 2))
    );
    return {
      isDevelopmentSampleData: true,
      status: "unavailable",
      message: `Sample inventory indicates no suites available across ${formatShortDate(
        blockedDate
      )}. Try adjusting your dates below.`,
      nights,
      minimumStayRequired: minStayRequired,
      alternativeSuggestion: {
        checkIn: nextAvailableIn,
        checkOut: nextAvailableOut,
        label: `View ${formatShortDate(nextAvailableIn)} – ${formatShortDate(
          nextAvailableOut
        )} (${Math.max(nights, 2)} nights)`,
      },
      results: [],
    };
  }

  const totalGuests = query.adults + query.children;

  // Filter sample suites that satisfy occupancy rules
  const matchingSuites = DEV_SUITE_CATEGORIES.filter(
    (suite) =>
      query.adults <= suite.maxAdults &&
      query.children <= suite.maxChildren &&
      totalGuests <= suite.maxOccupancy
  );

  if (matchingSuites.length === 0) {
    return {
      isDevelopmentSampleData: true,
      status: "unavailable",
      message: `No single suite category accommodates ${query.adults} adults and ${query.children} children in one pavilion (max single-residence capacity is 6 guests). Please split into two suites or contact our reservations desk.`,
      nights,
      minimumStayRequired: minStayRequired,
      results: [],
    };
  }

  // Extra child pricing rule for ages >= 6 (demonstrating conditional age logic)
  const olderChildrenCount = query.childrenAges.filter((age) => age >= 6).length;
  const extraChildNightlyInr = olderChildrenCount * 4500;

  const results: DevAvailabilityRoomResult[] = matchingSuites.map((suite, idx) => {
    const nightlyRateInr = suite.devSampleNightlyRateInr + extraChildNightlyInr;
    const roomSubtotalInr = nightlyRateInr * nights;
    // Standard 18% GST tier for luxury accommodation above INR 7,500/night
    const estimatedTaxInr = Math.round(roomSubtotalInr * 0.18);
    const totalEstimatedInr = roomSubtotalInr + estimatedTaxInr;

    return {
      suite,
      unitsRemainingDev: Math.max(1, suite.devSampleUnitsTotal - (idx % 2)),
      nights,
      nightlyRateInr,
      roomSubtotalInr,
      estimatedTaxInr,
      totalEstimatedInr,
      conditions: [
        "Daily Kerala & Continental Breakfast Included",
        "18% GST shown as illustrative tax estimate",
        "Flexible modification up to 7 days prior (sample policy)",
      ],
    };
  });

  return {
    isDevelopmentSampleData: true,
    status: "available",
    message: `Showing ${results.length} illustrative suite ${
      results.length === 1 ? "category" : "categories"
    } for ${nights} ${nights === 1 ? "night" : "nights"}.`,
    nights,
    minimumStayRequired: minStayRequired,
    results,
  };
}
