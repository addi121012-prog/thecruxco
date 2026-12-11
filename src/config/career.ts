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
  ...([
    ['ai-made-simple', 'AI Made Simple: From ChatGPT to AI Agents', 'GenAI, LLMs, agents, agentic AI and RAG explained in plain words, then put to work so AI does the heavy lifting in your job.', 'major', 'Everyone, no coding'],
    ['lead-your-first-team', 'Lead Your First Team: The New Manager\'s Playbook', 'One-on-ones, feedback, delegation and managing former peers: everything you need in your first two years as a manager.', 'major', 'New and aspiring managers'],
    ['data-storytelling', 'Data Storytelling with Excel, SQL and AI', 'Turn raw data into a clear chart and a recommendation your boss acts on.', 'major', 'Beginner to intermediate'],
    ['project-management', 'Project Management: Plan, Deliver, Succeed', 'Run any project from start to finish: scope, schedule, budget, risk, people, and when to use waterfall, agile or a mix of both.', 'major', 'Beginner to intermediate'],
    ['build-ai-apps', 'Build AI Apps: LLMs, RAG and Agents for Developers', 'Ship real AI features: model APIs, retrieval, tool-using agents, evaluation and cost control.', 'major', 'Developers'],
    ['negotiate-salary', 'Ask for More: Negotiate Your Salary, Offers and Deals', 'Prepare your numbers, handle pushback and close a better offer without burning the relationship.', 'minor', 'Everyone'],
    ['stakeholder-communication', 'Stakeholder Management and Executive Communication', 'Map who matters, write updates leaders read, and get a yes in one meeting.', 'minor', 'Mid-level professionals'],
    ['critical-thinking-ai', 'Critical Thinking with AI: Check, Decide, Explain', 'Catch AI\'s mistakes, weigh evidence and explain your decisions clearly.', 'minor', 'Everyone using AI at work'],
  ] as const).map(([slug, title, tagline, tier, level]) => ({
    slug, title, tagline, tier, status: 'soon' as const, level, hours: '', modules: 0, lessons: 0, outcomes: [], forWho: [],
  })),
];

// Bundles: shown on the career page. They open for purchase when every course in them is live.
export interface Bundle { slug: string; title: string; tagline: string; courses: string[]; price: number }
export const BUNDLES: Bundle[] = [
  { slug: 'ai-ready-professional', title: 'AI-Ready Professional', tagline: 'Understand AI, use it well, and catch it when it is wrong.', courses: ['ai-made-simple', 'critical-thinking-ai'], price: 1299 },
  { slug: 'new-manager-kit', title: 'New Manager Kit', tagline: 'Lead your team, manage up and negotiate with confidence.', courses: ['lead-your-first-team', 'stakeholder-communication', 'negotiate-salary'], price: 1699 },
  { slug: 'pm-career-track', title: 'PM Career Track', tagline: 'Product, project and data skills for a product or project role.', courses: ['product-management', 'project-management', 'data-storytelling'], price: 2499 },
];
export function bundleValue(b: Bundle) {
  return b.courses.reduce((sum, s) => { const c = getCourse(s); return sum + (c ? TIER_PRICING[c.tier].price : 0); }, 0);
}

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
