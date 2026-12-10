// Final exams. SERVER ONLY: answers never reach the browser.
import { shuffleQ } from '../../courses/shuffle';
// m = module id, used to tell learners which modules to revise.
export interface ExamQ { q: string; o: string[]; a: number; m: string }

const PM: ExamQ[] = [
  { m: 'm1', q: 'A founder asks what the product manager is ultimately accountable for. The best answer is:', o: ['Shipping features on schedule', 'Making sure the company builds something people want and buy, and that it reaches them', 'Writing the technical specification', 'Running all customer support'] , a: 1 },
  { m: 'm1', q: 'Which pair of roles is most often combined successfully in one person?', o: ['Technical PM and QA lead', 'Strategic PM and go-to-market', 'Architect and designer', 'Project manager and salesperson'], a: 1 },
  { m: 'm1', q: 'PM reports into the sales team. The most likely side effect is:', o: ['Better long-term strategy', 'Roadmaps driven by individual deals and custom requests', 'Fewer customer conversations', 'Slower engineering'], a: 1 },
  { m: 'm2', q: 'A buyer who is currently comparing your product with two competitors is a:', o: ['Potential customer', 'Existing customer', 'Evaluating customer', 'Lost customer'], a: 2 },
  { m: 'm2', q: 'Your roadmap is driven almost entirely by support tickets from current customers. The main risk is:', o: ['Too much innovation', 'Over-engineering for people who have already paid', 'Losing existing customers', 'Too few features'], a: 1 },
  { m: 'm2', q: 'Which finding is the strongest evidence that a problem is worth solving?', o: ['Customers say it would be nice', 'Customers already pay for a workaround in time or money', 'A competitor blogs about it', 'The CEO likes the idea'], a: 1 },
  { m: 'm3', q: 'Which interview question is best?', o: ['Would you pay ₹999 for this?', 'Don’t you find manual billing painful?', 'Walk me through the last time you prepared month-end invoices.', 'Is our app fast and easy?'], a: 2 },
  { m: 'm3', q: 'You have identified three problems in 8 interviews. The best next step to learn how common each is:', o: ['Do 100 more open interviews', 'Run a short survey with closed questions', 'Build all three solutions', 'Ask sales'], a: 1 },
  { m: 'm3', q: 'During an interview the customer criticises your product harshly. You should:', o: ['Correct their misunderstanding', 'Listen, ask why, and record it', 'Offer a discount', 'Change the subject'], a: 1 },
  { m: 'm4', q: 'Which element does NOT belong in a problem statement?', o: ['How often the problem occurs', 'The persona affected', 'The proposed feature design', 'The cost of the problem'], a: 2 },
  { m: 'm4', q: 'In B2B, the person who uses the product daily and the person who signs the purchase are usually:', o: ['The same person', 'User persona and buyer persona respectively', 'Both buyer personas', 'Competitors'], a: 1 },
  { m: 'm4', q: 'A use scenario primarily describes:', o: ['The steps of using the product', 'When and where the persona runs into the problem', 'The price', 'The release date'], a: 1 },
  { m: 'm5', q: '20,000 target clinics, you can realistically reach 10%, annual price ₹12,000. Market potential per year is:', o: ['₹2.4 crore', '₹24 crore', '₹24 lakh', '₹2.4 lakh'], a: 0 },
  { m: 'm5', q: 'Combining a strength with an external opportunity in a SWOT produces:', o: ['A risk', 'An offensive strategy', 'A weakness', 'A threat'], a: 1 },
  { m: 'm5', q: 'A business case for leadership should open with:', o: ['Company history', 'The decision needed and what it costs', 'Interview transcripts', 'Architecture diagrams'], a: 1 },
  { m: 'm6', q: 'Best rewrite of "search must be fast":', o: ['Search must be very fast', 'Search must be optimal', 'Search results appear within 1 second for up to 10,000 records', 'Search must be scalable'], a: 2 },
  { m: 'm6', q: 'Using reports × weight (evaluating 3, potential 2, existing 1), which request ranks first?', o: ['15 reports from existing customers', '6 reports from evaluating customers', '8 reports from potential customers', '25 nice-to-have reports'], a: 1 },
  { m: 'm6', q: 'Why group requirements into work packages?', o: ['To make the list shorter', 'So each delivery fully solves a problem, with dependencies handled', 'To give each engineer one item', 'To avoid prioritising'], a: 1 },
  { m: 'm7', q: 'Which acceptance criterion is testable?', o: ['The page feels modern', 'Users enjoy the flow', 'A cancelled appointment frees the slot within 1 minute', 'It works well'], a: 2 },
  { m: 'm7', q: 'Estimate: huge size, high difficulty, low confidence. You should:', o: ['Ignore it', 'Flag it as a risk early and consider splitting or prototyping', 'Promise a date anyway', 'Give it to a junior engineer'], a: 1 },
  { m: 'm7', q: 'A landing page with a waitlist button, before anything is built, is a:', o: ['Prototype', 'MVP', 'Pretotype', 'Beta release'], a: 2 },
  { m: 'm8', q: 'A product drops out during the buyer’s "evaluate" stage. The most likely fix:', o: ['More ads', 'Offer a trial, demo or credible reviews', 'Lower the logo size', 'Add more features to the brochure'], a: 1 },
  { m: 'm8', q: 'Campaign cost ₹40,000, brought 200 leads and 5 customers. Cost per customer is:', o: ['₹200', '₹8,000', '₹40,000', '₹1,000'], a: 1 },
  { m: 'm9', q: 'Which is an actionable metric?', o: ['Total downloads since launch', 'Cumulative page views', '30-day retention of new customers', 'Total registered users'], a: 2 },
  { m: 'm9', q: 'ARPU ₹500/month, gross margin 80%, monthly churn 5%, CAC ₹3,000. LTV:CAC is about:', o: ['1:1', '2.7:1', '5:1', '10:1'], a: 1 },
];

export const EXAMS: Record<string, ExamQ[]> = { 'product-management': PM.map(shuffleQ) };
