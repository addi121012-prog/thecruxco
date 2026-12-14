// Capstone projects: one practical task per course, scored by the learner against a 4-level rubric.
// Levels in each row run Beginning, Developing, Proficient, Exemplary.
import type { Capstone } from './types';

const FALLBACK = '<p><b>No access at work?</b> Use a realistic case instead: a project you finished before, a product or team you know well, or a public company. Say what you assumed. The skill is the same.</p>';

export const CAPSTONES: Record<string, Capstone> = {
  'product-management': {
    title: 'One-page product case for a real problem',
    brief: '<p>Pick one real customer problem in a product you work on, or one you could build. Turn it into a short, evidence-based case that a leader could say yes or no to.</p>' + FALLBACK,
    steps: [
      'Write the problem as one sentence about a specific person, not a feature.',
      'Run at least five customer or user conversations (or collect five pieces of existing feedback) and note what they actually do today.',
      'Size the market with a bottom-up estimate and show your assumptions.',
      'Write five to eight requirements and rank them with a scoring method you can explain.',
      'Name three success metrics, including one you would watch for harm, and the single biggest risk to the case.',
    ],
    deliverable: 'A one-page case: problem, who has it, evidence, market estimate, ranked requirements, success metrics and the single biggest risk.',
    dims: [
      { name: 'Problem and evidence', levels: ['The problem is a feature idea; no customer evidence.', 'A real problem, but the evidence is opinion or one conversation.', 'A specific problem backed by several conversations or data points.', 'Evidence from several sources, including something that surprised you or changed the plan.'] },
      { name: 'Numbers and assumptions', levels: ['No estimate, or a top-down guess.', 'An estimate with hidden assumptions.', 'A bottom-up estimate with every assumption stated.', 'The estimate is tested against a second method and the weakest assumption is flagged.'] },
      { name: 'Prioritisation', levels: ['A wish list in no order.', 'Ranked by gut feel.', 'Ranked with a stated method you can explain.', 'Ranked with a method, and one item is cut with a reason.'] },
      { name: 'Clarity for a decision-maker', levels: ['Long and unclear; no ask.', 'Clear in parts; the decision is buried.', 'One page with a clear recommendation and risk.', 'A leader could decide from the first paragraph and trust the rest.'] },
    ],
  },
  'ai-for-professionals': {
    title: 'Put AI to work on one real task, safely',
    brief: '<p>Choose one repeating task in your job that takes at least an hour a week. Redesign it with an AI assistant, measure the result and set the safety rules. Never put confidential or personal data into a tool your organisation has not approved.</p>' + FALLBACK,
    steps: [
      'Time the task as you do it today and note where mistakes creep in.',
      'Write a prompt with role, goal, context, format and an example. Test it on at least three real or realistic inputs.',
      'Check every output against the source and record each error you find.',
      'List what data must never go in, and who reviews the output before it is used.',
      'Compare time and quality before and after, and decide whether to keep, change or drop the use.',
    ],
    deliverable: 'A one-page note: the task, your tested prompt, before-and-after time and errors, the safety rules and your decision.',
    dims: [
      { name: 'Task choice and measurement', levels: ['A vague task; nothing measured.', 'A clear task; time is guessed.', 'A real task with before-and-after time and error counts.', 'Measured over several runs, with the savings honestly net of checking time.'] },
      { name: 'Prompt quality', levels: ['One-line prompt, not tested.', 'A longer prompt, tested once.', 'A structured prompt tested on three or more inputs and improved.', 'Edge cases handled, and the prompt is reusable by a colleague.'] },
      { name: 'Checking and safety', levels: ['Outputs trusted as given; no rules.', 'Some checking; rules are vague.', 'Outputs verified against sources; clear data rules and a human reviewer.', 'Also covers privacy law, bias and what to do when the tool is wrong.'] },
      { name: 'Honest decision', levels: ['Claims big gains with no proof.', 'Keeps or drops with weak reasons.', 'A decision backed by your numbers.', 'A decision with limits, next test and a stop condition.'] },
    ],
  },
  'people-management-leadership': {
    title: 'A 90-day plan to lead your team better',
    brief: '<p>Take your real team (or one you could lead) and write a practical plan covering one-on-ones, delegation, feedback and one hard conversation you have been avoiding. Do not name individuals in anything you share.</p>' + FALLBACK,
    steps: [
      'Write what each person on your team is good at, wants next and needs from you.',
      'Design a one-on-one routine and run at least two with the new format.',
      'Delegate one meaningful task with a clear outcome, limits and a check-in date.',
      'Give one piece of specific feedback using a structure from the course, and note how it landed.',
      'Prepare the hard conversation: the facts, the impact, the ask and what you will do if it goes badly.',
      'Set a review date and one signal that shows whether the plan is working. If you do not manage a team, plan it for a team you could lead and use role-play with a colleague in place of live conversations.',
    ],
    deliverable: 'A two-page plan with the one-on-one format, the delegation brief, the feedback you gave and the hard-conversation preparation.',
    dims: [
      { name: 'Knowing your people', levels: ['Generic notes about the team.', 'Notes on strengths only.', 'Strengths, goals and needs for each person.', 'Also a plan that matches work to growth, with one bet on a stretch.'] },
      { name: 'Delegation', levels: ['Handed off a task with no outcome.', 'Clear task, unclear limits.', 'Outcome, limits, support and check-in all stated.', 'Chosen to grow the person, with a debrief afterwards.'] },
      { name: 'Feedback and difficult conversation', levels: ['Vague or personal.', 'Specific but without the impact or ask.', 'Facts, impact and ask, with a plan for pushback.', 'Rehearsed, with a follow-up date and a fair outcome for both sides.'] },
      { name: 'Follow-through', levels: ['No dates or measures.', 'Dates but no measure of success.', 'Dated actions and one signal that shows it is working.', 'Reviewed after a set period (for example 30 days) and adjusted.'] },
    ],
  },
  'data-storytelling': {
    title: 'From a vague question to a one-page recommendation',
    brief: '<p>Use the practice files below. Sana, a skincare brand analyst, has a messy order export for April to September 2026 and a head of growth who wants to know whether to move budget from Instagram to Google. Clean the data, find the answer and write it up. The data is made up for this course.</p>' +
      '<p><b>Files:</b> <code>sana-orders-raw.csv</code> has 607 rows, including 14 duplicate rows (593 unique orders), several spellings of each channel, city names in mixed case or with extra spaces, 29 rows with dates written as text in day/month/year form (28 after de-duplicating), and 15 orders with no amount. <code>sana-customers.csv</code> lists customers and their cities, for SQL practice with a join.</p>' +
      '<p><b>Check your cleaning.</b> The table includes the ₹98,400 bulk order. Use delivered and returned orders with an amount, one row per order ID. Your counts should be close to these:</p>' +
      '<table class="tbl"><thead><tr><th>Channel</th><th>Delivered orders</th><th>Returned</th><th>Return rate</th><th>Delivered revenue</th></tr></thead><tbody>' +
      '<tr><td>Instagram</td><td>189</td><td>45</td><td>19.2%</td><td>₹1,79,012</td></tr>' +
      '<tr><td>Google</td><td>139</td><td>11</td><td>7.3%</td><td>₹1,54,631</td></tr>' +
      '<tr><td>Organic</td><td>89</td><td>7</td><td>7.3%</td><td>₹1,85,260</td></tr>' +
      '<tr><td>Store</td><td>73</td><td>4</td><td>5.2%</td><td>₹64,056</td></tr></tbody></table>' +
      '<p>Return rate means returned divided by delivered plus returned. Profit per delivered order is amount minus product cost: Instagram ₹600, Google ₹732, Organic ₹1,337, Store ₹590. If your numbers differ by a few, list the difference in your notes. Two traps to investigate, not delete: one Organic order of ₹98,400 (its notes column explains it), and the 15 blank amounts. Say how you treated each and what changes if you decide differently.</p>',
    steps: [
      'Open the raw file on a copy and record the row count, then remove duplicate order IDs.',
      'Standardise channel and city names and fix the text dates; write each cleaning decision in a notes tab.',
      'Build a pivot or SQL query for delivered revenue, return rate and profit per delivered order by channel.',
      'Check the bulk order and the blank amounts, and test whether your conclusion changes without them.',
      'Write the recommendation top-down with one clear chart, then check it against your cleaning notes.',
    ],
    deliverable: 'A one-page recommendation (a paragraph, one chart and a short table) plus a notes tab listing every cleaning decision and assumption.',
    resources: [
      { label: 'sana-orders-raw.csv (607 rows, messy on purpose)', href: '/career/downloads/sana-orders-raw.csv' },
      { label: 'sana-customers.csv (320 customers, for SQL joins)', href: '/career/downloads/sana-customers.csv' },
    ],
    dims: [
      { name: 'Cleaning and checks', levels: ['Used the file as it came.', 'Fixed some mess; counts not checked.', 'Duplicates, spellings and dates fixed and reconciled to the table above.', 'Also tested how each judgement call (blanks, bulk order) changes the result.'] },
      { name: 'Right measure', levels: ['Looked at revenue only.', 'Added one more measure without explaining it.', 'Return rate and profit per order used alongside revenue.', 'Measures chosen to answer the question, with their limits stated.'] },
      { name: 'Chart and story', levels: ['A crowded or misleading chart.', 'A clear chart without a takeaway.', 'One chart whose title states the finding, with the answer first.', 'A chart and story a busy leader could act on in one minute.'] },
      { name: 'Honesty about uncertainty', levels: ['States the answer as certain.', 'Mentions caveats in passing.', 'Names the main assumption and what would change the answer.', 'Also says what to measure next before moving budget.'] },
    ],
  },
  'project-management': {
    title: 'Plan a real project end to end',
    brief: '<p>Choose a project you run, are about to run, or have run: a software rollout, an event, a move, a campaign. Build the plan a sponsor would approve.</p>' + FALLBACK,
    steps: [
      'Write the business case and a one-page charter with scope in and out.',
      'Break the work down into a WBS and list dependencies.',
      'Estimate durations with a three-point method and find the critical path and float.',
      'Set the budget and the checks you will use for cost and progress.',
      'Write a risk register with owners and one early-warning sign each, plus how you will report status.',
    ],
    deliverable: 'A plan pack: charter, WBS, schedule with critical path, budget, risk register and a one-page status template.',
    dims: [
      { name: 'Scope and charter', levels: ['Goals only; no boundaries.', 'Scope listed; no exclusions.', 'Clear in and out of scope, success measures and sponsor.', 'Also a change-control rule the sponsor has agreed.'] },
      { name: 'Schedule and critical path', levels: ['A list of dates.', 'Tasks and dates, no logic.', 'Dependencies, three-point estimates, critical path and float.', 'Tested against delay scenarios, with a buffer you can justify.'] },
      { name: 'Cost and risk', levels: ['One budget number; no risks.', 'Budget split by task; risks listed.', 'Budget with a reserve; risks scored, with owners and an early-warning sign each.', 'Responses planned for the top risks and tied to the schedule and budget.'] },
      { name: 'Communication', levels: ['No reporting plan.', 'Status reported when asked.', 'A regular status report with honest red, amber and green.', 'Reports tell sponsors what decision is needed, and when.'] },
    ],
  },
  'ai-engineering': {
    title: 'Build and evaluate a small RAG assistant',
    brief: '<p>Build a command-line or notebook assistant that answers questions over a small set of documents (for example 10 to 20 pages from your own policies, a public manual or product docs) and cites its sources. You need an API key for a model provider and an embeddings model of your choice. The goal is a working, tested prototype, not a production system.</p>' + FALLBACK,
    steps: [
      'Split the documents into chunks and store their embeddings.',
      'Retrieve the top chunks for a question and pass them to the model with a prompt that requires citations and allows "I don\'t know".',
      'Write 20 test questions with expected sources, including five the documents cannot answer.',
      'Measure recall at 3 and the share of answers that cite the right source; fix the biggest failure.',
      'Add retry with backoff and a cost log (tokens in, tokens out, estimated ₹ per question), and write down three ways someone could abuse it.',
    ],
    deliverable: 'Your code, the 20-question test set, a results table before and after one improvement, and a half-page note on cost and risks.',
    dims: [
      { name: 'Retrieval quality', levels: ['Whole documents pasted in.', 'Chunks and search, not measured.', 'Chunks, embeddings and recall at k measured on your test set.', 'Hybrid or reranked retrieval, with a measured gain.'] },
      { name: 'Answer reliability', levels: ['Answers with no citations.', 'Citations sometimes wrong.', 'Cited answers; refuses when the documents do not contain the answer.', 'Checked on adversarial and unanswerable questions, with failures logged.'] },
      { name: 'Evaluation', levels: ['Tried a few questions by hand.', 'Ten questions, informal checking.', '20 questions with expected sources and a results table before any change.', 'Before-and-after on one improvement, with the cause of each failure identified.'] },
      { name: 'Cost and safety', levels: ['No cost tracking.', 'Cost estimated once.', 'Tokens and ₹ per question logged; retries handled.', 'Also covers prompt injection, personal data and a spending cap.'] },
    ],
  },
  'growth-go-to-market': {
    title: 'A go-to-market plan you could start on Monday',
    brief: '<p>Take a real product or service (yours, your employer\'s, or a venture you are considering) and write a one-quarter go-to-market plan with one clear customer, one message, two channels and a test plan.</p>' + FALLBACK,
    steps: [
      'Define one ideal customer and the job they hire the product to do; support it with at least five conversations or data points.',
      'Write a positioning statement and one headline, and test the headline with at least five people.',
      'Pick two channels using a scoring method and estimate cost per customer for each.',
      'Calculate unit economics: customer acquisition cost, lifetime value, payback and the ratio.',
      'Design three experiments with a hypothesis, a metric, a sample size and a stop rule.',
    ],
    deliverable: 'A two-page plan: customer, positioning, channels, unit economics, three experiments and the one assumption that could sink it.',
    dims: [
      { name: 'Customer and message', levels: ['Everyone is the customer.', 'A segment, no evidence.', 'One customer defined from conversations, with a tested headline.', 'Message differs by buyer and user, with evidence for each.'] },
      { name: 'Channel choice', levels: ['Every channel listed.', 'Two channels, no reasoning.', 'Two channels chosen with a scoring method and cost estimates.', 'Also a plan for what makes you drop one at the end of the quarter.'] },
      { name: 'Unit economics', levels: ['No numbers.', 'Revenue only.', 'Acquisition cost, lifetime value, payback and ratio calculated.', 'Stress-tested: what happens if churn is double or cost is 50% higher.'] },
      { name: 'Experiments', levels: ['"Try ads and see."', 'Ideas with no metric.', 'Hypothesis, metric, sample and stop rule for each.', 'Prioritised by expected learning per rupee, with a decision for each outcome.'] },
    ],
  },
  'soft-skills-career-growth': {
    title: 'A career and communication plan for the next six months',
    brief: '<p>Turn the course into a plan for your own work life: one conversation you have been avoiding, one negotiation or ask, and one habit that changes how you are seen.</p>' + FALLBACK,
    steps: [
      'Write the hard conversation you have been avoiding as facts, impact and ask, and rehearse it with someone.',
      'Prepare one ask (a raise, a role, a deadline, a resource) with your evidence, your range and your alternative.',
      'Do the ask or the conversation, and record what happened.',
      'Choose one habit for your time and priorities (for example a weekly plan), pick one simple measure for it (for example tasks finished from your plan) and run it for two weeks.',
      'Write three sentences about the value you bring and share them in your profile or a conversation with your manager.',
    ],
    deliverable: 'A one-page plan plus a short note on what you actually did and what you would change.',
    dims: [
      { name: 'Clarity of the ask', levels: ['A complaint with no request.', 'A request without reasons.', 'A specific ask with evidence and a fallback.', 'A win-win ask with your range, alternatives and timing worked out.'] },
      { name: 'Preparation and rehearsal', levels: ['Went in unprepared.', 'Prepared in your head.', 'Written preparation and one rehearsal.', 'Rehearsed with feedback and a plan for the likely objection.'] },
      { name: 'Follow-through', levels: ['Planned only.', 'Prepared, but have not yet had the conversation or made the ask.', 'Did the conversation or ask and recorded the result.', 'Did it, reflected and adjusted the plan.'] },
      { name: 'Habit and brand', levels: ['No habit.', 'Started and stopped.', 'Two weeks of a habit, with a measure.', 'The habit is working and someone has commented on the change.'] },
    ],
  },
  'stakeholder-communication': {
    title: 'A stakeholder plan and an executive update',
    brief: '<p>Take a project or decision you are involved in and prepare the stakeholder work: who matters, what each needs, and the update that gets a decision. Do not put real names in anything you share.</p>' + FALLBACK,
    steps: [
      'List every stakeholder and place them on a power and interest grid.',
      'Write what each of the top five needs to hear, in their words, and how they prefer to hear it, and check your understanding with at least two of them.',
      'Define who decides, who is consulted and who is informed, and record the decision rights.',
      'Write an executive update with the headline first, the decision needed and the risks.',
      'Plan the escalation: what triggers it, to whom, and what you will say.',
    ],
    deliverable: 'A stakeholder map, a decision-rights table, a one-page executive update and a short escalation plan.',
    dims: [
      { name: 'Stakeholder map', levels: ['A list of names.', 'Names sorted by seniority.', 'Power and interest mapped, with an approach for each group.', 'Also covers hidden stakeholders and shifting positions.'] },
      { name: 'Understanding needs', levels: ['Assumed what they want.', 'One need each.', 'Needs, concerns and format for each top stakeholder, checked with them.', 'Also what each would lose, and how to address it.'] },
      { name: 'Executive update', levels: ['A long status dump.', 'Facts in order, no ask.', 'Headline first, the decision needed and the risk, on one page.', 'A leader could act on the first three lines.'] },
      { name: 'Decisions and escalation', levels: ['No clear owner.', 'Owner named, no triggers.', 'Decision rights written down and clear escalation triggers.', 'Tested with a stakeholder, with a plan for the worst case.'] },
    ],
  },
  'critical-thinking-ai': {
    title: 'Check a real decision and explain it',
    brief: '<p>Take a real decision at work (or a public one, such as a company choosing a tool) and make the case for it, including what AI contributed. The goal is to show that your reasoning holds up when challenged.</p>' + FALLBACK,
    steps: [
      'State the decision and the claims it rests on, and separate claim, evidence and reasoning.',
      'Check three key sources: who produced them, how they know and who benefits.',
      'If AI helped, verify each important point at the original source and recalculate every number.',
      'Name two biases that could be affecting you and what you did about them.',
      'Compare at least three options in a weighted matrix and write a six-part explanation, then ask one colleague to challenge it.',
    ],
    deliverable: 'A two-page decision explanation with recommendation, evidence, reasoning, options, uncertainty and how AI was used, plus a note on the challenge you received.',
    dims: [
      { name: 'Claims and evidence', levels: ['Claims with no evidence.', 'Evidence from one source.', 'Each claim linked to checked evidence from several sources.', 'Also shows what would change your mind.'] },
      { name: 'Checking AI and numbers', levels: ['Used AI output as given.', 'Skimmed AI output.', 'Verified key points at the source and recalculated the numbers.', 'Logged every error found and how it changed the conclusion.'] },
      { name: 'Options and bias', levels: ['One option; no bias check.', 'Two options, one favoured; biases not named.', 'Three or more options, scored against stated criteria, with two named biases and what you did about them.', 'Criteria and weights set before scoring, then tested by changing them to see whether the ranking holds.'] },
      { name: 'Explanation and challenge', levels: ['Hard to follow.', 'Clear but one-sided.', 'Six clear parts, with uncertainty and how AI was used.', 'Survived a real challenge, and you changed it because of it.'] },
    ],
  },
};
