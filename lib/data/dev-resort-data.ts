import type {
  ExperienceItem,
  GalleryFrame,
  HeroSlide,
  ResortPolicyRule,
  SuiteCategory,
  WellnessTherapy,
} from "@/types/resort";

/**
 * DEVELOPMENT CONTENT & SAMPLE PROPERTY DATA
 * Replace all sample rates, suite counts, and pre-launch copy with verified
 * property records and live PMS data prior to production launch.
 */

export const RESORT_IDENTITY = {
  name: "Gomugam Retreat",
  shortName: "POOMUKHAM",
  subtitle: "KUMARAKOM · KERALA",
  tagline: "A Quiet Escape into Kerala's Natural Beauty",
  phoneDisplay: "+91 481 252 4900",
  phoneHref: "tel:+914812524900",
  emailDisplay: "reservations@gomugamretreat.in",
  emailHref: "mailto:reservations@gomugamretreat.in",
  addressLines: [
    "Vembanad West Peninsula, Kavanattinkara",
    "Kumarakom, Kottayam, Kerala 686563, India",
  ],
  coordinates: "9°37'04\"N 76°25'41\"E",
  mapsUrl: "https://maps.google.com/?q=Kumarakom+Kerala",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  maxAdultsPerBooking: 6,
  maxChildrenPerBooking: 4,
  maxTotalGuestsPerBooking: 8,
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "aerial-sanctuary",
    image: "/images/resort/hero-aerial-sanctuary.jpg",
    alt: "Aerial view of Gomugam Retreat's laterite and teakwood pool pavilion overlooking emerald Kerala backwaters",
    eyebrow: "VEMBANAD PENINSULA · KERALA",
    headline: "A Quiet Escape into Kerala's Natural Beauty",
    description:
      "Discover a thoughtfully crafted retreat where emerald backwaters, heritage laterite architecture, and unhurried stillness meet.",
    focalClass: "object-center",
  },
  {
    id: "gomugam-veranda",
    image: "/images/resort/hero-gomugam-dusk.jpg",
    alt: "Traditional carved teak Gomugam Retreat veranda with glowing brass nilavilakku oil lamps overlooking misty dusk backwaters",
    eyebrow: "HERITAGE VERANDA · TWILIGHT",
    headline: "Where Gomugam Retreat Opens to Still Water",
    description:
      "Carved Burma teak columns, brass nilavilakku lamps, and cool laterite stone framing the soft blue hour across Lake Vembanad.",
    focalClass: "object-center",
  },
  {
    id: "infinity-dawn",
    image: "/images/resort/hero-infinity-dawn.jpg",
    alt: "Dark stone infinity pool framed by coconut palms and morning mist along the Kerala lagoon",
    eyebrow: "DAWN STILLNESS · LAGOON EDGE",
    headline: "Architecture Shaped by Monsoon and Shade",
    description:
      "Private water horizons, classical Ayurveda pavilions, and fourteen acres of spice-scented coastal canopy.",
    focalClass: "object-center",
  },
];

export const DEV_SUITE_CATEGORIES: SuiteCategory[] = [
  {
    id: "suite-waterfront-pavilion",
    slug: "waterfront-pool-pavilion",
    name: "Waterfront Pool Pavilion",
    categoryLabel: "PRIVATE CLIFF & LAGOON PAVILION",
    tagline: "Elevated laterite stone sanctuary with private saltwater plunge horizon.",
    description:
      "Set above a quiet cove on the western edge of the peninsula, each pavilion pairs hand-chiseled Kerala laterite walls with an open Burma teak veranda and an eight-metre black-granite plunge pool suspended over the water.",
    image: "/images/resort/waterfront-pavilion.jpg",
    imageAlt:
      "Waterfront Pool Pavilion featuring clay-tiled Kerala roof, teak veranda, and private infinity pool above the lagoon",
    maxAdults: 3,
    maxChildren: 2,
    maxOccupancy: 4,
    sizeSqm: 148,
    sizeSqft: 1590,
    bedConfiguration: "One King Teak Four-Poster · Optional Daybed",
    viewType: "Uninterrupted Vembanad Lagoon & Private Cove",
    facilities: [
      "8m private black-granite infinity pool",
      "Wraparound timber Gomugam Retreat veranda",
      "Outdoor monsoon garden rain shower",
      "Dedicated backwater butler service",
    ],
    devSampleNightlyRateInr: 46000,
    devSampleUnitsTotal: 4,
  },
  {
    id: "suite-nalukettu-residence",
    slug: "heritage-nalukettu-residence",
    name: "Heritage Nalukettu Residence",
    categoryLabel: "TWO-BEDROOM COURTYARD ESTATE",
    tagline: "Built around an open-to-sky lotus courtyard in the tradition of Kerala manor homes.",
    description:
      "Designed around a serene nadumuttam inner courtyard holding a tranquil lotus reflection pool, this two-bedroom residence offers generous privacy for families or extended retreats seeking timeless regional craft.",
    image: "/images/resort/nalukettu-courtyard.jpg",
    imageAlt:
      "Heritage Nalukettu courtyard residence with carved teak pillars, laterite walls, and central lotus reflection pool",
    maxAdults: 4,
    maxChildren: 3,
    maxOccupancy: 6,
    sizeSqm: 265,
    sizeSqft: 2850,
    bedConfiguration: "Two King Suites · Private Study & Veranda",
    viewType: "Private Lotus Courtyard & Spice Garden Canopy",
    facilities: [
      "Private open-air lotus courtyard",
      "Two separate bedroom pavilions",
      "In-residence dining & tea salon",
      "Private boat jetty access",
    ],
    devSampleNightlyRateInr: 72000,
    devSampleUnitsTotal: 2,
  },
  {
    id: "suite-lagoon-veranda",
    slug: "veranda-lagoon-suite",
    name: "Veranda Lagoon Suite",
    categoryLabel: "WATER-EDGE SUITE",
    tagline: "Intimate timber-and-linen retreat opening directly onto calm dawn waters.",
    description:
      "Crafted for quiet contemplation, the Veranda Lagoon Suite brings the water's rhythm steps from your bedside, anchored by aged teak beams, handloom Kerala cottons, and lantern-lit evenings.",
    image: "/images/resort/hero-gomugam-dusk.jpg",
    imageAlt:
      "Veranda Lagoon Suite looking out across misty Kerala backwaters with carved teakwood pillars and brass oil lamps",
    maxAdults: 2,
    maxChildren: 1,
    maxOccupancy: 3,
    sizeSqm: 96,
    sizeSqft: 1030,
    bedConfiguration: "One King Platform Bed · Veranda Lounger",
    viewType: "Direct Backwater Horizon",
    facilities: [
      "Waterfront timber reading veranda",
      "Deep-soaking terrazzo bath",
      "Curated Malabar single-estate tea bar",
      "Evening nilavilakku lighting ritual",
    ],
    devSampleNightlyRateInr: 32500,
    devSampleUnitsTotal: 6,
  },
];

export const SIGNATURE_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-kettuvallam",
    number: "01",
    title: "Dawn Kettuvallam Voyage",
    timing: "Daily at 6:15 AM · Private Charter",
    duration: "3 Hours",
    summary:
      "Glide across mirror-still Kumarakom canals in our restored, hand-stitched wooden kettuvallam as kingfishers stir and village life awakens along the palms.",
    image: "/images/resort/kettuvallam-cruise.jpg",
    imageAlt:
      "Handcrafted wooden Kerala kettuvallam gliding silently across misty dawn backwaters lined with coconut palms",
  },
  {
    id: "exp-spice-laterite",
    number: "02",
    title: "Botanical & Spice Sanctuary Walk",
    timing: "Mornings & Late Afternoon · Resident Naturalist",
    duration: "90 Minutes",
    summary:
      "Trace cardamom, black pepper, nutmeg, and medicinal ayurvedic flora growing across our fourteen-acre laterite peninsula, concluding with a chilled vetiver infusion.",
    image: "/images/resort/hero-infinity-dawn.jpg",
    imageAlt:
      "Lush Kerala palm and fern canopy beside a quiet dark-stone lagoon edge in soft morning light",
  },
  {
    id: "exp-twilight-lamp",
    number: "03",
    title: "Sandhya Deepam & Coastal Storytelling",
    timing: "Every Evening at Dusk · Main Gomugam Retreat",
    duration: "60 Minutes",
    summary:
      "As twilight settles over Vembanad, gather on the open teak veranda for the lighting of brass nilavilakku lamps accompanied by soft acoustic veena and heritage lore.",
    image: "/images/resort/veranda-nilavilakku.jpg",
    imageAlt:
      "Lit brass nilavilakku oil lamps along the dark teak veranda overlooking calm twilight backwaters",
  },
];

export const WELLNESS_THERAPIES: WellnessTherapy[] = [
  {
    id: "well-abhyanga",
    name: "Abhyanga & Swedana",
    sanskritSubtitle: "Warm Herbal Oil Synchrony",
    duration: "75 Minutes",
    description:
      "Two practitioners perform rhythmic, long-stroke warm medicated oil massage calibrated to your dosha, followed by a gentle herbal steam bath.",
  },
  {
    id: "well-shirodhara",
    name: "Taila Shirodhara",
    sanskritSubtitle: "Continuous Third-Eye Pour",
    duration: "60 Minutes",
    description:
      "A steady stream of warm sesame and brahmi oil poured from a suspended hammered-brass vessel to quiet the nervous system and restore deep sleep.",
  },
  {
    id: "well-njavara",
    name: "Njavarakizhi Renewal",
    sanskritSubtitle: "Warm Rice Bolus Therapy",
    duration: "90 Minutes",
    description:
      "Traditional Kerala rejuvenation using warm linen boluses of medicinal njavara rice simmered in Bala root decoction and cow's milk.",
  },
];

export const RESORT_POLICY_RULES: ResortPolicyRule[] = [
  {
    id: "policy-checkin",
    number: "01",
    category: "Arrivals & Identification",
    title: "Check-In, Check-Out & Registration",
    details: [
      "Check-in begins at 2:00 PM; check-out is by 11:00 AM.",
      "Early check-in and late check-out are accommodated subject to suite availability.",
      "Original government-issued photo identification (or valid passport and visa for international guests) is mandatory for every adult at registration.",
    ],
  },
  {
    id: "policy-occupancy",
    number: "02",
    category: "Suites & Visitors",
    title: "Occupancy, Children & Day Visitors",
    details: [
      "Maximum suite occupancy (3 to 6 guests depending on category) is strictly maintained for safety and architectural serenity.",
      "Children are warmly welcomed; parents or guardians are asked to accompany young guests near private plunge pools, open lagoons, and wooden jetties.",
      "External visitors may join resident guests only in public dining spaces with prior concierge registration; overnight stay is limited to registered guests.",
    ],
  },
  {
    id: "policy-tranquillity",
    number: "03",
    category: "Sanctuary Etiquette",
    title: "Quiet Hours, Smoking & Privacy",
    details: [
      "Quiet hours are observed between 10:00 PM and 7:00 AM across all verandas, courtyards, and waterfront paths.",
      "All indoor suites, bathrooms, and Ayurveda treatment pavilions are strictly non-smoking; discreet designated outdoor garden areas are provided.",
      "Unmanned aerial drones are prohibited anywhere over the peninsula to safeguard guest privacy and resident birdlife.",
    ],
  },
  {
    id: "policy-bookings",
    number: "04",
    category: "Reservations & Stewardship",
    title: "Cancellations, Pets & Backwater Care",
    details: [
      "Standard direct bookings may be modified or cancelled without charge up to 7 days before arrival (14 days during peak December–January dates).",
      "Pets cannot be accommodated in order to protect native sanctuary flora and nesting Vembanad waterbirds (registered service animals excepted with advance notice).",
      "Single-use plastics are not permitted on the estate; filtered glass hydration is replenished daily in every suite.",
    ],
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "gal-1",
    src: "/images/resort/hero-aerial-sanctuary.jpg",
    alt: "Aerial sanctuary view of the cliffside pool pavilion and backwater cove",
    caption: "The West Cove Pavilion",
    locationNote: "Vembanad Peninsula",
    aspectClass: "md:col-span-7 aspect-[16/10]",
  },
  {
    id: "gal-2",
    src: "/images/resort/nalukettu-courtyard.jpg",
    alt: "Nalukettu central courtyard with lotus reflection pond",
    caption: "Nadumuttam Lotus Court",
    locationNote: "Heritage Residence Wing",
    aspectClass: "md:col-span-5 aspect-[4/3]",
  },
  {
    id: "gal-3",
    src: "/images/resort/kettuvallam-cruise.jpg",
    alt: "Wooden kettuvallam crossing calm backwater channels at sunrise",
    caption: "Morning Passage",
    locationNote: "Kumarakom Waterways",
    aspectClass: "md:col-span-5 aspect-[4/3]",
  },
  {
    id: "gal-4",
    src: "/images/resort/dining-pavilion.jpg",
    alt: "Open-air backwater dining pavilion set with stoneware and brass lanterns",
    caption: "Twilight at the Water Table",
    locationNote: "Oottupura & Pavilion",
    aspectClass: "md:col-span-7 aspect-[16/10]",
  },
  {
    id: "gal-5",
    src: "/images/resort/hero-infinity-dawn.jpg",
    alt: "Dark-stone infinity pool overlooking tranquil tropical waters at dawn",
    caption: "Dawn Horizon Pool",
    locationNote: "Wellness & Lagoon Lawn",
    aspectClass: "md:col-span-6 aspect-[16/10]",
  },
  {
    id: "gal-6",
    src: "/images/resort/veranda-nilavilakku.jpg",
    alt: "Teak pillars and glowing brass oil lamps along the dusk veranda",
    caption: "Sandhya Deepam Hour",
    locationNote: "Main Gomugam Retreat",
    aspectClass: "md:col-span-6 aspect-[16/10]",
  },
];

export const MAIN_NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Accommodation", href: "#accommodation" },
  { label: "Experiences", href: "#experiences" },
  { label: "Dining", href: "#dining" },
  { label: "Wellness", href: "#wellness" },
  { label: "Gallery", href: "#gallery" },
  { label: "Resort Policy", href: "#resort-policy" },
  { label: "Contact", href: "#contact" },
] as const;
