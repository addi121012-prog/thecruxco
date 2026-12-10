// The Crux Career: course catalog and pricing.
//
// Prices live here and only here. The server reads them when it creates a payment
// order, so the amount charged can never come from the browser.
//
// To add a course: add an entry to COURSES. `status: 'soon'` lists it without a buy button.

export type Tier = 'major' | 'minor';

// listPrice is the regular price, shown struck through during the launch offer.
// Keep it a price you genuinely charge after launch (Indian consumer law treats a
// made-up "original" price as misleading).
export const TIER_PRICING: Record<Tier, { price: number; listPrice: number; label: string }> = {
  major: { price: 999, listPrice: 1999, label: 'Major course' },
  minor: { price: 499, listPrice: 999, label: 'Minor course' },
};

export const OFFER_LABEL = 'Launch offer';

// Preview switch: while true, checkout shows "Skip payment (preview)" on the live site,
// so anyone can enrol without paying. Those enrolments are saved with source='preview'.
// Set to false once Razorpay is live.
export const FREE_PREVIEW = true;

export interface Course {
  slug: string;
  title: string;
  tagline: string;
  tier: Tier;
  status: 'live' | 'soon';
  level: string;
  hours: string;
  modules: number;
  lessons: number;
  outcomes: string[];
  forWho: string[];
}

export const COURSES: Course[] = [
  {
    slug: 'product-management',
    title: 'Product Management: From Problem to Launch',
    tagline: 'Learn the full job of a product manager, from customer interviews to prioritised roadmaps to a launch that sells.',
    tier: 'major',
    status: 'live',
    level: 'Beginner to intermediate',
    hours: '6 to 8 hours',
    modules: 9,
    lessons: 27,
    outcomes: [
      'Run customer interviews that uncover real, paid-for problems',
      'Turn problems into personas, scenarios and clear requirements',
      'Size a market and write a business case leadership can approve',
      'Prioritise a backlog with numbers instead of opinions',
      'Work with engineering on estimates, MVPs and releases',
      'Plan a launch, measure it, and steer the product with metrics',
    ],
    forWho: [
      'Freshers and MBA students aiming for APM or PM roles',
      'Engineers, analysts, designers and consultants moving into product',
      'Founders who need to decide what to build next',
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function priceOf(course: Course) {
  const p = TIER_PRICING[course.tier];
  const off = Math.round((1 - p.price / p.listPrice) * 100);
  return { ...p, off };
}

export const CAREER = {
  name: 'The Crux Career',
  passMark: 70, // % needed in the final exam for a certificate
  supportEmail: 'hello@thecruxco.com',
} as const;
