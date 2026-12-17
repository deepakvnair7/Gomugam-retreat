export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  description: string;
  focalClass?: string;
}

export interface SuiteCategory {
  id: string;
  slug: string;
  name: string;
  categoryLabel: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  maxAdults: number;
  maxChildren: number;
  maxOccupancy: number;
  sizeSqm: number;
  sizeSqft: number;
  bedConfiguration: string;
  viewType: string;
  facilities: string[];
  /** Clearly marked development indicative rate in INR per night */
  devSampleNightlyRateInr: number;
  devSampleUnitsTotal: number;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  timing: string;
  duration: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface WellnessTherapy {
  id: string;
  name: string;
  sanskritSubtitle: string;
  duration: string;
  description: string;
}

export interface ResortPolicyRule {
  id: string;
  number: string;
  category: string;
  title: string;
  details: string[];
}

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  caption: string;
  locationNote: string;
  aspectClass: string;
}

export interface BookingQuery {
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  adults: number;
  children: number;
  childrenAges: number[];
}

export interface DevAvailabilityRoomResult {
  suite: SuiteCategory;
  unitsRemainingDev: number;
  nights: number;
  nightlyRateInr: number;
  roomSubtotalInr: number;
  estimatedTaxInr: number;
  totalEstimatedInr: number;
  conditions: string[];
}

export interface DevAvailabilityResponse {
  isDevelopmentSampleData: true;
  status: "available" | "unavailable" | "minimum_stay_not_met";
  message: string;
  nights: number;
  minimumStayRequired: number;
  alternativeSuggestion?: {
    checkIn: string;
    checkOut: string;
    label: string;
  };
  results: DevAvailabilityRoomResult[];
}
