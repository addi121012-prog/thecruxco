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

// Course categories: each has its own colour on the career page.
export const CATEGORIES = [
  { id: 'ai', name: 'AI', color: '#7B6FD0' },
  { id: 'leadership', name: 'Leadership', color: '#E07A3F' },
  { id: 'product', name: 'Product and Projects', color: '#00A86B' },
  { id: 'data', name: 'Data', color: '#2F8FD0' },
  { id: 'career', name: 'Career Skills', color: '#D45A84' },
] as const;
export const COURSE_CATEGORY: Record<string, string> = {
  'product-management': 'product', 'project-management': 'product', 'growth-go-to-market': 'product',
  'ai-for-professionals': 'ai', 'ai-engineering': 'ai', 'critical-thinking-ai': 'ai',
  'people-management-leadership': 'leadership', 'stakeholder-communication': 'leadership',
  'data-storytelling': 'data', 'soft-skills-career-growth': 'career',
};

// Preview switch: while true, checkout shows "Skip payment (preview)" on the live site,
// so anyone can enrol without paying. Those enrolments are saved with source='preview'.
// Set to false once Razorpay is live.
export const FREE_PREVIEW = false;

// Launch coupon: the first `seats` people who apply it get every course free (100% off).
// A person claims one seat; after that the code works for them on any course.
// Accounts that may see merchant-only notices (test-mode payment hints etc.).
// Everyone else sees the normal page, whatever mode the gateway is in.
export const ADMIN_EMAILS: string[] = ['addi121012@gmail.com', 'hello@thecruxco.com'];
export function isAdmin(email?: string | null): boolean {
  return !!email && ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

export const LAUNCH_COUPON = { code: 'CRUXFIRST100', seats: 100, label: 'Founding 100' };

// Private team code. The code itself is never written here: it is read from the
// TEAM_COUPON_CODE secret in Cloudflare, so it can't leak through the repository.
// Delete the secret to switch it off, or change it to rotate the code.
//   all   - one claim unlocks every live course, instead of just the one in hand.
//   seats - how many people can ever claim it; this bounds the damage if it leaks.
export interface Coupon { code: string; seats: number; label: string; all?: boolean }
export const TEAM_COUPON = { seats: 25, label: 'Team and testers', all: true };
const TEAM_CODE_MIN_LENGTH = 12; // shorter codes are ignored: too easy to guess
export function normaliseCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}
export function findCoupon(code: string, teamCode = ''): Coupon | null {
  if (code === LAUNCH_COUPON.code) return LAUNCH_COUPON;
  const team = normaliseCode(teamCode);
  if (team.length >= TEAM_CODE_MIN_LENGTH && code === team) return { code: team, ...TEAM_COUPON };
  return null;
}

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
    tagline: 'Learn the full job of a product manager, from customer interviews to prioritised roadmaps to a launch that reaches buyers.',
    tier: 'major',
    status: 'live',
    level: 'Beginner to intermediate',
    hours: '3 to 5 hours',
    modules: 9,
    lessons: 27,
    outcomes: [
      'Run customer interviews that uncover real, paid-for problems',
      'Turn problems into personas, scenarios and clear requirements',
      'Size a market and outline a business case for leadership',
      'Prioritise a backlog with a transparent scoring method',
      'Work with engineering on estimates, MVPs and releases',
      'Plan a launch, measure it, and steer the product with metrics',
    ],
    forWho: [
      'Freshers and MBA students aiming for APM or PM roles',
      'Engineers, analysts, designers and consultants moving into product',
      'Founders who need to decide what to build next',
    ],
  },
  {
    slug: 'ai-for-professionals',
    title: 'AI for Professionals: From Fundamentals to AI Agents',
    tagline: 'GenAI, LLMs, RAG, AI agents and agentic AI explained in plain words, then put to work safely on real tasks in your job.',
    tier: 'major',
    status: 'live',
    level: 'All professionals, no coding',
    hours: '3 to 5 hours',
    modules: 8,
    lessons: 24,
    outcomes: [
      'Explain AI, machine learning, LLMs, RAG, agents and MCP in plain words',
      'Write prompts that get usable, checkable answers, and refine them quickly',
      'Decide when to use a prompt, a custom GPT, RAG or fine-tuning',
      'Find the tasks in your own job to hand to AI, and automate one',
      'Use AI safely with confidential data under India’s DPDP Act',
      'Judge AI vendors and work out whether a tool pays for itself',
    ],
    forWho: [
      'Working professionals in any role who keep hearing the AI jargon',
      'Team leads and managers asked to bring AI into their team',
      'Freshers who want AI skills that show up on a CV',
    ],
  },
  {
    slug: 'people-management-leadership',
    title: "People Management and Leadership Essentials",
    tagline: "One-on-ones, feedback, delegation, motivation and managing former peers: the core skills of leading a team.",
    tier: 'major',
    status: 'live',
    level: "New and aspiring managers",
    hours: "3 to 5 hours",
    modules: 8,
    lessons: 24,
    outcomes: [
      "Run one-on-ones that surface problems early and grow your people",
      "Give feedback people can act on, and take it well yourself",
      "Delegate with the right amount of freedom for each person and task",
      "Set goals and OKRs your team can actually act on",
      "Build a team where people speak up, and handle conflict early",
      "Diagnose poor performance, hire with structured interviews and manage up",
    ],
    forWho: [
      "First-time managers and team leads in their first two years",
      "Senior individual contributors preparing for a lead role",
      "Managers leading former peers or more experienced colleagues",
    ],
  },
  {
    slug: 'data-storytelling',
    title: "Data Storytelling with Excel, SQL and AI",
    tagline: "Turn raw data into a clear chart and a recommendation your boss can act on.",
    tier: 'major',
    status: 'live',
    level: "Beginner to intermediate",
    hours: "3 to 5 hours",
    modules: 8,
    lessons: 24,
    outcomes: [
      "Turn a vague data request into a sharp question tied to a decision",
      "Clean and check messy data in Excel before you trust it",
      "Summarise honestly with pivots, medians, growth rates and segments",
      "Query databases with SQL, including joins, without double-counting",
      "Choose and design charts that make one point obvious",
      "Write an answer-first, one-page recommendation, using AI safely to speed up",
    ],
    forWho: [
      "Analysts, MBA students and freshers who work with data",
      "Managers who present numbers to leadership",
      "Anyone whose reports get ignored",
    ],
  },
  {
    slug: 'project-management',
    title: "Project Management: Plan, Deliver, Succeed",
    tagline: "Run any project from start to finish: scope, schedule, budget, risk, people, and when to use waterfall, agile or a mix of both.",
    tier: 'major',
    status: 'live',
    level: "Beginner to intermediate",
    hours: "3 to 5 hours",
    modules: 8,
    lessons: 24,
    outcomes: [
      "Choose predictive, agile or hybrid for the project in front of you",
      "Write a charter, map stakeholders and control scope creep",
      "Build a schedule, find the critical path and estimate honestly",
      "Track cost and progress with earned value and act on it",
      "Run a risk register and plan quality and acceptance",
      "Work in Scrum and Kanban, report status honestly and close well",
    ],
    forWho: [
      "New and aspiring project managers and coordinators",
      "Product managers, engineers and consultants who run projects",
      "Anyone preparing to study for CAPM or PMP",
    ],
  },
  {
    slug: 'ai-engineering',
    title: "AI Engineering: Build with LLMs, RAG and AI Agents",
    tagline: "Build and test small, working AI features: model APIs, retrieval, tool-using agents, evaluation and cost control.",
    tier: 'major',
    status: 'live',
    level: "Hands-on, with code",
    hours: "3 to 5 hours",
    modules: 8,
    lessons: 24,
    outcomes: [
      "Call model APIs safely and get structured output your code can trust",
      "Build embeddings, hybrid search and a RAG pipeline with citations",
      "Implement tool calling, capped agent loops and an MCP server",
      "Evaluate AI features with golden sets, judges and production signals",
      "Control cost and latency with caching, routing, streaming and retries",
      "Defend against prompt injection and handle personal data responsibly",
    ],
    forWho: [
      "Software developers moving into AI engineering",
      "Data and backend engineers adding AI features to products",
      "Technical founders building an AI product",
    ],
  },
  {
    slug: 'growth-go-to-market',
    title: "Growth and Go-to-Market in the AI Era",
    tagline: "Find customers, launch and grow, with AI speeding up research and content.",
    tier: 'major',
    status: 'live',
    level: "Marketing, sales and founders",
    hours: "3 to 5 hours",
    modules: 8,
    lessons: 24,
    outcomes: [
      "Define an ideal customer and test for product-market fit",
      "Position your product and write messaging in the customer’s words",
      "Choose a go-to-market motion and find your best channel",
      "Find funnel leaks, define activation and read cohort retention",
      "Work out CAC, LTV, payback and pricing on value",
      "Run trustworthy experiments, build growth loops and grow existing customers",
    ],
    forWho: [
      "Founders and early start-up teams",
      "Marketers and growth managers",
      "Sales and business-development professionals",
    ],
  },
  {
    slug: 'soft-skills-career-growth',
    title: "Soft Skills for Career Growth: Communication, Influence and Negotiation",
    tagline: "The people skills that help you get trusted with more: communicate clearly, persuade, handle conflict and negotiate with confidence.",
    tier: 'minor',
    status: 'live',
    level: "Freshers and early-career professionals",
    hours: "2 to 3.5 hours",
    modules: 6,
    lessons: 18,
    outcomes: [
      "Write emails and speak in meetings with the point up front",
      "Listen actively and manage your reactions under pressure",
      "Influence colleagues you don’t manage, ethically",
      "Handle conflict, difficult conversations and feedback",
      "Negotiate with confidence, including a job offer in India",
      "Prioritise your week, protect focus and build visibility",
    ],
    forWho: [
      "Freshers and professionals in their first five years",
      "Analysts, engineers and specialists preparing for their first promotion",
      "Anyone who wants to be heard and trusted at work",
    ],
  },
  {
    slug: 'stakeholder-communication',
    title: "Stakeholder Management and Executive Communication",
    tagline: "Map who matters, write updates leaders read, and prepare decisions leaders can say yes to.",
    tier: 'minor',
    status: 'live',
    level: "Mid-level professionals",
    hours: "2 to 3.5 hours",
    modules: 6,
    lessons: 18,
    outcomes: [
      "Map stakeholders by power, interest and attitude, including the informal network",
      "Understand what each stakeholder needs and shape proposals around it",
      "Write answer-first messages and executive summaries using SCQA",
      "Send one-page updates with honest RAG status and numbers in context",
      "Pre-wire decisions, run decision meetings and handle tough questions",
      "Escalate well, handle conflicting stakeholders and say no upwards",
    ],
    forWho: [
      "Programme, project and product leads who need approvals",
      "Specialists moving into roles with senior visibility",
      "New managers who now report to leadership",
    ],
  },
  {
    slug: 'critical-thinking-ai',
    title: "Critical Thinking with AI: Check, Decide, Explain",
    tagline: "Catch AI's mistakes, weigh evidence and explain your decisions clearly.",
    tier: 'minor',
    status: 'live',
    level: "Everyone using AI at work",
    hours: "2 to 3.5 hours",
    modules: 6,
    lessons: 18,
    outcomes: [
      "Separate claims from evidence and spot common reasoning errors",
      "Check any source in minutes with SIFT and lateral reading",
      "Avoid number traps: base rates, causation, relative change and small samples",
      "Recognise your own biases, including automation bias, and counter them",
      "Verify AI output with a routine matched to the stakes",
      "Make decisions with weighted matrices and expected value, and explain them clearly",
    ],
    forWho: [
      "Professionals who use AI tools for research, analysis or drafting",
      "Analysts, managers and consultants who make or recommend decisions",
      "Anyone who wants to be the person who catches the error",
    ],
  },
];

// Bundles: shown on the career page. They open for purchase when every course in them is live.
export interface Bundle { slug: string; title: string; tagline: string; courses: string[]; price: number }
export const BUNDLES: Bundle[] = [
  { slug: 'ai-ready-professional', title: 'AI-Ready Professional', tagline: 'Understand AI, use it well, and catch it when it is wrong.', courses: ['ai-for-professionals', 'critical-thinking-ai'], price: 1299 },
  { slug: 'new-manager-kit', title: 'New Manager Kit', tagline: 'Lead your team, manage up and negotiate with confidence.', courses: ['people-management-leadership', 'stakeholder-communication', 'soft-skills-career-growth'], price: 1699 },
  { slug: 'pm-career-track', title: 'PM Career Track', tagline: 'Product, project and data skills for a product or project role.', courses: ['product-management', 'project-management', 'data-storytelling'], price: 2499 },
];
// Bundle checkout is live in code. Set to false to hide the buy buttons again.
export const BUNDLE_CHECKOUT = true;
export const BUNDLE_PREFIX = 'bundle:';
export function getBundle(slug: string): Bundle | undefined {
  return BUNDLES.find((b) => b.slug === slug);
}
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
  passMark: 75, // % needed in the final exam for a certificate
  supportEmail: 'hello@thecruxco.com',
} as const;
