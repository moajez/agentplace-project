export interface VenuePackage {
  id: string;
  name: string;
  tagline: string;
  guestRange: string;
  minGuests: number;
  maxGuests: number;
  startingPrice: number;
  inclusions: string[];
  bestFor: string;
}

export interface DayEstimate {
  packageId: string;
  packageName: string;
  guestCount: number;
  seasonName: string;
  dayType: string;
  baseVenueFee: number;
  seasonAdjustment: number;
  dayAdjustment: number;
  estimatedTotalVenue: number;
  estimatedFAndBRange: [number, number];
  estimatedTotalRange: [number, number];
}

export const VENUE_INFO = {
  name: "Hollis Hall Conservatory",
  shortName: "Hollis Hall",
  headline: "A historic setting for your celebration",
  tagline: "A lovely place to begin.",
  address: "142 Riverstone Way, Hudson Valley, NY 12572",
  phone: "(845) 555-0192",
  email: "concierge@hollishallestate.com",
  capacity: {
    min: 20,
    max: 225,
    seatedDinner: 225,
    cocktailReception: 260,
  },
  spaces: [
    {
      name: "The 1890 Glass Conservatory",
      desc: "Historic iron-and-glass greenhouse with 24-foot vaulted ceilings, tropical palms, and climate control.",
      capacity: 225,
    },
    {
      name: "The Weeping Willow Lawn",
      desc: "Lush ceremony lawn bordered by mature perennial gardens and a private reflecting pond.",
      capacity: 225,
    },
    {
      name: "Stone Veranda & Terrace",
      desc: "Bluestone terrace ideal for sunset cocktail hour with bistro lighting and copper firepits.",
      capacity: 200,
    },
    {
      name: "Bridal Cottage & Groom's Quarters",
      desc: "Two private prep suites with full vanity stations, lounge seating, and private garden patio.",
    },
  ],
  policies: {
    deposit: "25% non-refundable deposit to secure your date, 50% at 6 months out, and the final balance 30 days prior.",
    rainPlan: "Guaranteed indoor transition to the conservatory within 45 minutes. The conservatory provides a stunning garden aesthetic even in heavy rain.",
    musicCutoff: "11:00 PM for outdoor amplification; 12:00 AM (midnight) inside the sound-insulated glasshouse.",
    catering: "Choose from our 6 curated culinary partners, or bring your own licensed & insured caterer ($850 kitchen fee).",
    alcohol: "BYO alcohol permitted with zero corkage fee! Must be poured by TIPS-certified bartenders.",
    parking: "Complimentary on-site valet and parking for up to 100 vehicles; coach bus turnaround ready.",
    pets: "Dogs are welcome for ceremonies and photos (must have a designated handler).",
    accessibility: "Fully ADA compliant throughout the conservatory, ceremony paths, and restrooms.",
  },
};

export const PACKAGES: VenuePackage[] = [
  {
    id: "glasshouse_evening",
    name: "The Glasshouse Evening",
    tagline: "Our most popular choice for timeless elegance",
    guestRange: "60 – 120 guests",
    minGuests: 60,
    maxGuests: 120,
    startingPrice: 14500,
    bestFor: "Couples looking for a focused, romantic evening celebration in the conservatory.",
    inclusions: [
      "8 hours exclusive estate access",
      "Full Conservatory ceremony & seated dinner",
      "Stone terrace cocktail hour with bistro lighting",
      "Custom handcrafted farm tables & fruitwood chairs",
      "Private bridal suite for wedding morning",
      "Dedicated day-of venue manager and setup team",
    ],
  },
  {
    id: "grand_estate",
    name: "The Grand Estate Celebration",
    tagline: "The complete luxury weekend experience",
    guestRange: "120 – 225 guests",
    minGuests: 120,
    maxGuests: 225,
    startingPrice: 19800,
    bestFor: "Larger celebrations wanting full private estate exclusivity and unhurried prep.",
    inclusions: [
      "12 hours full estate exclusivity (only wedding that day)",
      "Choice of Weeping Willow lawn or Conservatory ceremony",
      "Both Bridal Cottage & Groom's Quarters all day",
      "Complimentary 1-hour rehearsal walk-through prior day",
      "Full valet team for up to 100 vehicles",
      "Fire pit lounge setup with firewood and attendant",
      "End-of-night champagne departure staging",
    ],
  },
  {
    id: "intimate_botanical",
    name: "Intimate Botanical",
    tagline: "Romantic, effortless, and refined",
    guestRange: "Up to 60 guests",
    minGuests: 20,
    maxGuests: 60,
    startingPrice: 8900,
    bestFor: "Intimate weddings, micro-weddings, or weekday and off-peak soirees.",
    inclusions: [
      "6 hours access to the Conservatory and gardens",
      "Seated ceremony and candlelight dinner setup",
      "Complimentary sparkling wine greeting for guests",
      "Lounge vignette furniture and ambient sound system",
      "Post-ceremony photography access across all 14 estate acres",
    ],
  },
];

export function calculateEstimate(params: {
  packageId: string;
  guestCount: number;
  month: number; // 0 to 11
  dayOfWeek: number; // 0 = Sun, 6 = Sat
}): DayEstimate {
  const pkg = PACKAGES.find((p) => p.id === params.packageId) || PACKAGES[0];
  let basePrice = pkg.startingPrice;

  // Day factor
  let dayFactor = 1.0;
  let dayType = "Saturday (Peak day)";
  if (params.dayOfWeek === 6) {
    dayFactor = 1.0;
    dayType = "Saturday";
  } else if (params.dayOfWeek === 5 || params.dayOfWeek === 0) {
    dayFactor = 0.88;
    dayType = params.dayOfWeek === 5 ? "Friday" : "Sunday";
  } else {
    dayFactor = 0.72;
    dayType = "Weekday (Mon–Thu)";
  }

  // Season factor
  // Peak: May (4), Jun (5), Sep (8), Oct (9)
  // Shoulder: Apr (3), Jul (6), Aug (7), Nov (10)
  // Off-Peak: Dec (11), Jan (0), Feb (1), Mar (2)
  let seasonFactor = 1.0;
  let seasonName = "Shoulder Season";
  if ([4, 5, 8, 9].includes(params.month)) {
    seasonFactor = 1.15;
    seasonName = "Peak Season (Prime foliage & bloom)";
  } else if ([11, 0, 1, 2].includes(params.month)) {
    seasonFactor = 0.82;
    seasonName = "Winter & Off-Peak (Cozy conservatory warmth)";
  } else {
    seasonFactor = 1.0;
    seasonName = "Shoulder Season (Mild weather)";
  }

  const estimatedVenueFee = Math.round(basePrice * dayFactor * seasonFactor);

  // Estimated Catering & Beverage: ~$95 - $140 per guest
  const fnbLow = Math.round(params.guestCount * 95);
  const fnbHigh = Math.round(params.guestCount * 145);

  return {
    packageId: pkg.id,
    packageName: pkg.name,
    guestCount: params.guestCount,
    seasonName,
    dayType,
    baseVenueFee: basePrice,
    seasonAdjustment: Math.round(basePrice * (seasonFactor - 1)),
    dayAdjustment: Math.round(basePrice * (dayFactor - 1)),
    estimatedTotalVenue: estimatedVenueFee,
    estimatedFAndBRange: [fnbLow, fnbHigh],
    estimatedTotalRange: [estimatedVenueFee + fnbLow, estimatedVenueFee + fnbHigh],
  };
}

export interface TourSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface DayAvailability {
  date: string; // YYYY-MM-DD
  status: 'open' | 'limited' | 'booked';
  season: 'peak' | 'shoulder' | 'off-peak';
  dayOfWeek: number;
  slots: TourSlot[];
}

// Generate realistic 2026/2027 calendar availability
export function getAvailabilityForMonth(year: number, month: number): DayAvailability[] {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const list: DayAvailability[] = [];

  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dayOfWeek = dateObj.getDay();
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

    let season: 'peak' | 'shoulder' | 'off-peak' = 'shoulder';
    if ([4, 5, 8, 9].includes(month)) season = 'peak';
    else if ([11, 0, 1, 2].includes(month)) season = 'off-peak';

    // Realistic booking patterns: some Saturdays in peak months are booked
    let status: 'open' | 'limited' | 'booked' = 'open';
    const hash = (d * 17 + month * 31 + year * 7) % 100;

    if (dayOfWeek === 6 && season === 'peak' && hash > 40) {
      status = 'booked';
    } else if (dayOfWeek === 6 || dayOfWeek === 5) {
      status = hash > 70 ? 'booked' : hash > 35 ? 'limited' : 'open';
    } else {
      status = hash > 85 ? 'limited' : 'open';
    }

    // Default tour slots
    const slots: TourSlot[] = [
      { id: '10am', time: '10:00 AM', available: hash % 3 !== 0 },
      { id: '12pm', time: '12:30 PM', available: hash % 4 !== 0 },
      { id: '3pm', time: '3:00 PM', available: true },
      { id: '5pm', time: '5:00 PM', available: hash % 5 !== 0 },
    ];

    list.push({
      date: dateStr,
      status,
      season,
      dayOfWeek,
      slots,
    });
  }

  return list;
}

// FAQ grounded knowledge items
export interface FAQItem {
  keywords: string[];
  question: string;
  answer: string;
  source: string;
}

export const FAQ_LIST: FAQItem[] = [
  {
    keywords: ["rain", "weather", "storm", "backup", "outdoor"],
    question: "What is the rain plan for outdoor ceremonies?",
    answer: "We guarantee a seamless transition into the climate-controlled 1890 Glass Conservatory within 45 minutes. Because the conservatory has 360° floor-to-ceiling glass walls and vaulted skylights, your ceremony maintains a glorious outdoor garden feel with zero stress.",
    source: "Hollis Hall Weather & Rain Guarantee Policy",
  },
  {
    keywords: ["caterer", "catering", "food", "chef", "outside food", "byo caterer"],
    question: "Can we bring our own caterer?",
    answer: "Yes! We work with 6 curated local farm-to-table culinary partners, or you may bring any licensed & insured professional caterer of your choice with an $850 commercial kitchen prep fee.",
    source: "Catering & Beverage Guidelines (2027)",
  },
  {
    keywords: ["alcohol", "bar", "liquor", "corkage", "wine", "beer"],
    question: "Can we bring our own alcohol, and is there a corkage fee?",
    answer: "You are welcome to provide your own beer, wine, and spirits with zero corkage fees. All alcoholic beverages must simply be served by licensed, insured bartenders for guest safety.",
    source: "Hollis Hall Bar & Beverage Policy",
  },
  {
    keywords: ["music", "sound", "curfew", "hours", "late", "dj", "band"],
    question: "What are the music curfew and closing hours?",
    answer: "Outdoor amplified music concludes at 11:00 PM per county quiet ordinances, while dancing and music inside the sound-insulated glass conservatory can continue until 12:00 AM (midnight).",
    source: "Estate Sound & Curfew Rules",
  },
  {
    keywords: ["dog", "pet", "pup", "animals"],
    question: "Are dogs or pets allowed at the wedding?",
    answer: "Yes, well-behaved dogs are warmly welcome for your ceremony and outdoor portraits! We simply require a designated handler to attend to your pet throughout the day.",
    source: "Hollis Hall Pet-Friendly Estate Guidelines",
  },
  {
    keywords: ["parking", "valet", "bus", "shuttle", "transport"],
    question: "Is there parking available on-site?",
    answer: "Yes, we have on-site parking for up to 100 vehicles, complimentary valet service for Grand Estate celebrations, and a paved circular driveway built for 55-passenger motor coaches.",
    source: "Transportation & Arrival Guide",
  },
  {
    keywords: ["accessible", "wheelchair", "ada", "mobility", "elderly"],
    question: "Is the venue wheelchair accessible?",
    answer: "Hollis Hall Conservatory is 100% ADA compliant. All conservatory entrances, dining spaces, restrooms, and ceremony garden paths feature smooth stone paving, gentle ramps, and golf-cart concierge transport.",
    source: "Accessibility & Guest Comfort Standard",
  },
  {
    keywords: ["deposit", "payment", "schedule", "cost", "installments"],
    question: "What is the payment schedule?",
    answer: "We require a 25% deposit upon signing to reserve your date. 50% is due 6 months prior, and the remaining 25% final balance is due 30 days prior to your celebration.",
    source: "Payment Terms & Agreement",
  },
];
