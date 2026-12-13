// Final exams. SERVER ONLY: answers never reach the browser.
import { shuffleQ } from '../../courses/shuffle';
import { CRITICAL } from './exams/critical';
import { STAKE } from './exams/stake';
import { SOFT } from './exams/soft';
import { GROWTH } from './exams/growth';
import { AIENG } from './exams/aieng';
import { PROJECT } from './exams/project';
import { DATA } from './exams/data';
import { PEOPLE } from './exams/people';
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
  { m: 'm5', q: '20,000 clinics have the problem, you can realistically win 10% of them, annual price ₹12,000. Market potential per year is:', o: ['₹2.4 crore', '₹24 crore', '₹24 lakh', '₹2.4 lakh'], a: 0 },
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

export const AI: ExamQ[] = [
  { m: 'a1', q: 'A tool flags any invoice above ₹2 lakh for manual approval. This is:', o: ['Generative AI', 'Machine learning', 'Rule-based software', 'An AI agent'], a: 2 },
  { m: 'a1', q: 'Which tool is generative AI?', o: ['A model scoring how likely a lead is to buy', 'A tool that writes product descriptions from a spec sheet', 'A fraud score on card payments', 'A demand forecast for next quarter'], a: 1 },
  { m: 'a1', q: 'Why is a tool that predicts an applicant’s future job performance riskier than a tool that drafts job descriptions?', o: ['Drafting tools are more expensive', 'Predictions about people are hard to verify, and errors fall silently on real people', 'Prediction tools are always illegal', 'Drafting tools cannot make mistakes'], a: 1 },
  { m: 'a2', q: 'In English, roughly how many tokens is a 750-word document?', o: ['About 75', 'About 1,000', 'About 7,500', 'About 75,000'], a: 1 },
  { m: 'a2', q: 'A chatbot cites a court judgment that you cannot find anywhere. This is best described as:', o: ['A token error', 'A hallucination', 'A context window', 'Fine-tuning'], a: 1 },
  { m: 'a2', q: 'A company must keep all customer data on its own servers but wants an AI model. The best fit is:', o: ['A free consumer chatbot', 'An open-weight model hosted on its own infrastructure', 'Any image generator', 'No model can ever run on company servers'], a: 1 },
  { m: 'a3', q: 'Which prompt will most likely produce a usable result?', o: ['"Write something about our new policy."', '"Write a 120-word WhatsApp message telling existing customers about our new maternity cover, friendly tone, no jargon, ending with a link placeholder."', '"Be creative."', '"You are the best writer in the world. Write."'], a: 1 },
  { m: 'a3', q: 'You paste two of your best past reports into a prompt so the AI copies their structure. This technique is:', o: ['Fine-tuning', 'Few-shot prompting', 'RAG', 'Embedding'], a: 1 },
  { m: 'a3', q: 'An AI-written analysis for your director includes a growth figure from "a 2024 Nasscom report". You should:', o: ['Send it as is', 'Find the figure in the actual report, or remove it', 'Ask the AI to double-check itself', 'Add "approximately" before the number'], a: 1 },
  { m: 'a4', q: 'Semantic search finds "my reimbursement hasn’t come" when you search for "claim delay" because:', o: ['Both contain the same keywords', 'Their embeddings sit close together because their meanings are similar', 'Someone tagged them manually', 'It searches the web'], a: 1 },
  { m: 'a4', q: 'An internal assistant must answer from 5,000 HR documents updated monthly, citing the source. The right approach is:', o: ['Fine-tune a model each month', 'RAG over the document library', 'Ask staff to memorise them', 'A single long prompt with all 5,000 documents'], a: 1 },
  { m: 'a4', q: 'A RAG assistant keeps quoting an outdated leave policy. The first thing to fix is:', o: ['Switch to a bigger model', 'Remove old versions from the document library', 'Make the prompt longer', 'Turn off citations'], a: 1 },
  { m: 'a5', q: 'An AI is asked to "reconcile last month’s vendor invoices against purchase orders and flag mismatches". It opens files, compares them, re-checks odd cases and writes a list. This is:', o: ['A chatbot', 'An agent', 'An embedding', 'A knowledge cutoff'], a: 1 },
  { m: 'a5', q: 'Anthropic’s guidance on building agents recommends:', o: ['Always using multi-agent systems', 'Starting with the simplest design that works, and adding autonomy only when needed', 'Avoiding tools', 'Removing human review to save time'], a: 1 },
  { m: 'a5', q: 'Which safeguard best limits damage if an agent misbehaves?', o: ['A friendlier system prompt', 'Least access, plus human approval for irreversible actions like payments or sending', 'A faster model', 'Letting it run without step limits'], a: 1 },
  { m: 'a6', q: 'Using hours saved per month (times a week × minutes saved × 4 ÷ 60), which task saves the most? A: 30 times a week, saves 10 minutes. B: 100 times a week, saves 2 minutes. C: once a week, saves 90 minutes.', o: ['A: 20 hours', 'B: about 13 hours', 'C: 6 hours', 'All the same'], a: 0 },
  { m: 'a6', q: 'Consultants in the BCG study who used AI on a task outside its abilities:', o: ['Did better than those without AI', 'Were more likely to reach a wrong answer', 'Refused to use AI', 'Finished in half the time with no errors'], a: 1 },
  { m: 'a6', q: 'An "agent boss" is someone who:', o: ['Manages the IT department', 'Builds, delegates to and manages AI agents while staying accountable for the results', 'Has replaced their team with AI', 'Sells AI tools'], a: 1 },
  { m: 'a7', q: 'Which is safe to paste into a free personal chatbot account?', o: ['A customer list with phone numbers', 'An anonymised description of a complaint, to draft a reply', 'Your team’s salary sheet', 'A production API key'], a: 1 },
  { m: 'a7', q: 'Under the DPDP Rules notified in November 2025, when do most core obligations for organisations take full effect?', o: ['They never apply', 'Immediately in November 2025', 'In May 2027, 18 months after notification', 'In 2030'], a: 2 },
  { m: 'a7', q: 'An AI hiring tool was trained on ten years of past hires, most of them men. The main risk is:', o: ['It will be too slow', 'It may learn to favour men and mark down equally good women candidates', 'It will refuse to work', 'There is no risk if the model is large'], a: 1 },
  { m: 'a8', q: 'A vendor claims their AI "predicts which customers will commit fraud with 99% accuracy" but will not run a pilot on your data. This is:', o: ['A strong buying signal', 'A red flag', 'Standard and fine', 'A legal requirement'], a: 1 },
  { m: 'a8', q: 'A tool saves 40 net hours a month for staff costing ₹500 an hour, and costs ₹15,000 a month. Its return on cost is about:', o: ['33%', '-25%', '133%', '300%'], a: 0 },
  { m: 'a8', q: 'Before piloting an AI tool, the most important thing to record is:', o: ['The vendor’s logo', 'A baseline of how long the task takes now and its error rate', 'The model’s parameter count', 'Nothing; just start'], a: 1 },
];

export const EXAMS: Record<string, ExamQ[]> = { 'product-management': PM.map(shuffleQ), 'ai-for-professionals': AI.map(shuffleQ), 'people-management-leadership': PEOPLE.map(shuffleQ), 'data-storytelling': DATA.map(shuffleQ), 'project-management': PROJECT.map(shuffleQ), 'ai-engineering': AIENG.map(shuffleQ), 'growth-go-to-market': GROWTH.map(shuffleQ), 'soft-skills-career-growth': SOFT.map(shuffleQ), 'stakeholder-communication': STAKE.map(shuffleQ), 'critical-thinking-ai': CRITICAL.map(shuffleQ) };
