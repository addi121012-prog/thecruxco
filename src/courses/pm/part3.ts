import type { Module } from '../types';

export const PART3: Module[] = [
  {
    id: 'm7',
    title: 'Building with engineering',
    summary: 'Team roles, agile basics, estimates without surprises, and MVPs, prototypes and releases.',
    lessons: [
      {
        id: 'm7l1',
        title: 'The technical product team and how it works',
        mins: 5,
        html: `
<p>No PM builds a product alone, and no PM should try to do the designer's, architect's or tester's job. Form a <strong>technical product team</strong> where each role owns its part:</p>
<table class="tbl"><thead><tr><th>Role</th><th>Owns</th></tr></thead><tbody>
<tr><td>Strategic PM</td><td>Market facts: problems, personas, scenarios, strategy</td></tr>
<tr><td>Technical PM / product owner</td><td>Turning problems into requirements, prioritising them, accepting the result</td></tr>
<tr><td>Engineering or project lead</td><td>Plan, people, schedule, cost and quality inside engineering</td></tr>
<tr><td>Architect / senior engineer</td><td>Technical design, technology choices</td></tr>
<tr><td>Designer (UX/UI)</td><td>How the product looks and works, prototypes, usability tests</td></tr>
<tr><td>Engineers</td><td>Building, unit testing, fixing defects</td></tr>
<tr><td>QA</td><td>Testing that the problems are solved in the real scenarios</td></tr></tbody></table>
<p>If a role is missing, look for someone who can cover it (a senior engineer as architect, a freelance designer) instead of absorbing it yourself.</p>
<h3>Agile in five terms</h3>
<ul>
<li><b>Backlog:</b> the ordered list of work, top items ready to build.</li>
<li><b>Sprint:</b> a fixed cycle, often two weeks, in which the team commits to a set of items.</li>
<li><b>User story:</b> one small, valuable piece of work written from the user's view.</li>
<li><b>Acceptance criteria:</b> pass/fail conditions that define when a story is done.</li>
<li><b>Definition of done:</b> the team's shared quality bar (tested, reviewed, documented).</li>
</ul>
<p>Which process engineering uses (Scrum, Kanban, something else) is their decision. Understand it well, but do not run it for them.</p>
<h3>Good acceptance criteria</h3>
<p>They are specific and testable by anyone. "Given tomorrow has 30 appointments, when Priya taps Send, each patient receives a WhatsApp message within 5 minutes with Confirm and Cancel buttons." Not: "Reminders should work well."</p>
<ul class="key"><li>Give each role its job. Do not absorb them all.</li><li>Learn engineering's process, do not run it.</li><li>Acceptance criteria must be pass/fail.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which acceptance criteria are testable?',
          buckets: ['Testable', 'Not testable'],
          items: [
            ['A patient who taps Cancel frees the slot within 1 minute', 0],
            ['The reminder screen is intuitive', 1, 'Intuitive to whom? Turn it into a measurable task.'],
            ['Messages are sent in the patient’s chosen language (English, Hindi or Marathi)', 0],
            ['Receptionists love the new flow', 1],
            ['A clinic with 200 appointments a day sees the list load in under 1 second', 0],
          ],
        },
      },
      {
        id: 'm7l2',
        title: 'Estimates without surprises',
        mins: 4,
        html: `
<p>Here's a real-world pattern. A team estimates a package as "medium". It turns out much bigger. Three days before launch, management finds out and is furious. From then on, engineers estimate everything as "large" to protect themselves, and planning becomes useless.</p>
<p>The wrong estimate was not the problem. Estimates are often wrong. <strong>The surprise was the problem.</strong></p>
<h3>Three numbers instead of one</h3>
<p>Ask engineers for size plus two extra signals:</p>
<ul>
<li><b>Size:</b> small, medium, large, huge (or story points)</li>
<li><b>Difficulty:</b> low (a junior can do it), medium (experienced engineer), high (senior engineer needed)</li>
<li><b>Confidence in the estimate:</b> high (we have done exactly this before), medium (something similar), low (never done anything like it)</li>
</ul>
<p>"Medium, low difficulty, high confidence" will almost certainly finish. "Huge, high difficulty, low confidence" is a risk you should flag to leadership on day one, and perhaps split or prototype first.</p>
<h3>Run the handover well</h3>
<ul>
<li>Explain the goal, the vision and the top problems first.</li>
<li>Bring the top packages, not the full backlog of 500 items.</li>
<li>Estimate effort rather than calendar dates. It is easier to get right.</li>
<li>Record the estimates and have the team sign off together.</li>
</ul>
<h3>Watch the numbers</h3>
<p>Track a few delivery KPIs: plan vs actual, cost per package, velocity (story points per sprint), open vs fixed defects. Agree on checkpoints that trigger an alarm, and agree in advance what you will do when they do. Bad news shared early is a planning input. Shared late, it is a crisis.</p>
<ul class="key"><li>Surprises hurt more than wrong estimates.</li><li>Ask for size, difficulty and confidence.</li><li>Agree alarm checkpoints in advance and escalate early.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read the risk.',
          questions: [
            { q: 'Which package should you flag to leadership as the biggest delivery risk?', o: ['Reminder setup: medium size, low difficulty, high confidence', 'Payments: huge size, high difficulty, low confidence', 'Language packs: small size, low difficulty, high confidence', 'Clinic profile: small size, medium difficulty, medium confidence'], a: 1, w: 'Large, hard and unfamiliar is the classic slip risk. Flag it early and consider splitting it.' },
            { q: 'Halfway through, payments is clearly going to slip by three weeks. What now?', o: ['Wait and hope the team catches up', 'Tell leadership now with options: cut scope, move the date, or move the package', 'Tell them on launch day', 'Ask engineers to work weekends without telling anyone'], a: 1, w: 'Early warning plus options turns a crisis into a decision.' },
          ],
        },
      },
      {
        id: 'm7l3',
        title: 'Pretotype, prototype, MVP and release',
        mins: 5,
        html: `
<p>Popular claims say 80% or more of new products fail. Careful reviews put it lower, at roughly 40%, which is still a lot of wasted effort. Three cheap tools cut that risk at different stages.</p>
<h3>Pretotype: should this exist at all?</h3>
<p>A pretotype (a term coined by Alberto Savoia at Google) fakes the product in the simplest possible way to test whether people would actually use it. The famous example: before building the Palm Pilot, its inventor Jeff Hawkins carried a block of wood the size of the device in his pocket, used a chopstick as a stylus and pretended to take notes with it in meetings. Modern versions: a landing page with a "Join waitlist" button, a WhatsApp number answered by a human, a spreadsheet behind a form.</p>
<h3>Prototype: does this design work?</h3>
<p>A prototype tests how the product should work. Types range from clickable mock-ups (design and usability), to models with the right dimensions, to working functional prototypes, to near-final versions. In software, mock-ups owned by the designer, tested with real personas, catch most usability problems before any code is written. Watch out: prototypes cost time and can tempt teams to skip proper requirements.</p>
<h3>MVP: will people pay and keep using it?</h3>
<p>A minimum viable product, the idea popularised by Eric Ries in <i>The Lean Startup</i>, is the smallest real product that solves the core problem well enough to be used and paid for. "Minimum" means narrow, not poor: one complete work package, done properly.</p>
<div class="case"><b>ClinicEase</b>Pretotype: you confirmed appointments by hand from a shared WhatsApp number for 5 clinics for two weeks. No-shows dropped by 40%, so demand is real. Prototype: Figma screens tested with 6 receptionists. MVP: automated confirmations for one clinic type.</div>
<h3>Reviews and release</h3>
<p>Run regular status reviews with the technical team. Are we within plan? Are the required standards met? Has QA tested every scenario? How are customer tests going? Before release, the product owner gives final approval once each persona's problems are solved, the packages are complete and tests pass. Afterwards, hold a retrospective: what went well, what got in the way, what we will change.</p>
<div class="apply"><b>Try it at work</b><ol><li>Write testable acceptance criteria for one upcoming feature.</li><li>Rate your three biggest pieces of work on size, difficulty and confidence. Flag any with low confidence.</li><li>Design the cheapest pretotype that would test whether people want your next idea.</li></ol></div>
<ul class="key"><li>Pretotype tests demand. Prototype tests design. MVP tests paid use.</li><li>Minimum means narrow, not low quality.</li><li>Release when problems are solved, then run a retrospective.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Pretotype, prototype or MVP?',
          buckets: ['Pretotype', 'Prototype', 'MVP'],
          items: [
            ['A landing page with "Join the waitlist" to see if clinics sign up', 0],
            ['Clickable Figma screens tested with 6 receptionists', 1],
            ['A paid product that only does WhatsApp confirmations, but does them reliably', 2],
            ['Confirming appointments by hand from a shared phone for two weeks', 0, 'A human pretending to be the product tests demand cheaply.'],
            ['A test build of the queue screen shown at one clinic to check readability', 1],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Who should own usability testing with mock-ups?', o: ['The strategic PM alone, with friendly clinics', 'The designer, with the target personas', 'QA, after launch, with real customer data', 'Sales, during product demos with prospects'], a: 1, w: 'Design owns mock-ups and tests them with real users.' },
      { q: 'Besides size, which two signals make estimates far more useful?', o: ['Colour and font', 'Difficulty and confidence', 'Budget and headcount needed', 'Business value and priority'], a: 1, w: 'They show how risky an estimate is.' },
      { q: 'What does a pretotype test?', o: ['How the code performs under real conditions', 'Whether people want the product at all', 'How much server load the product can handle', 'Which pricing tier people prefer'], a: 1, w: 'It tests demand before you invest.' },
      { q: 'MVP "minimum" means…', o: ['Low quality is acceptable at first', 'Narrow scope, done properly', 'No design work until people pay', 'Free to customers during the pilot'], a: 1, w: 'Solve one core problem well.' },
    ],
  },
  {
    id: 'm8',
    title: 'Go-to-market',
    summary: 'How customers buy, how to plan a launch, and how to measure what marketing returns.',
    lessons: [
      {
        id: 'm8l1',
        title: 'How customers buy',
        mins: 4,
        html: `
<p>Plan your launch from the customer's side, not the company's. Watch yourself buying a phone or a pair of shoes and you will recognise the stages:</p>
<ol>
<li><b>Recognise a problem</b> or need</li>
<li><b>Search</b> for possible solutions in trusted sources</li>
<li><b>Shortlist</b> options using personal criteria and advice from people they trust</li>
<li><b>Evaluate</b>: try, test, or read others' reviews</li>
<li><b>Buy</b> where they usually buy, with the payment method they prefer</li>
<li><b>Use and recommend</b>, or complain</li></ol>
<p>Your product can drop out at every stage. If it is not where they search, it never makes the shortlist. If they cannot try it or read reviews, they choose the option they can test. If your checkout does not take UPI, you lose them at the last step.</p>
<h3>B2B adds people</h3>
<p>In business buying, several people decide. The user feels the problem, a specialist is asked to find options, a finance person checks the cost, and the owner signs. Each has different criteria. Each needs the right information in the right place: a demo video for the user, a pricing and ROI sheet for the owner, data-security answers for the IT person.</p>
<div class="case"><b>ClinicEase journey</b>Dr. Meera notices empty slots (problem) → asks in her doctors' WhatsApp group and searches Google (search) → shortlists two apps a colleague mentioned (shortlist) → wants a 14-day free trial and a call (evaluate) → pays by UPI auto-pay (buy) → recommends at the next association meeting if it works (recommend).</div>
<ul class="key"><li>Map every stage of the buyer's journey.</li><li>Be present where they search, let them try, sell where they buy.</li><li>In B2B, serve each buyer's criteria.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which buying stage does each ClinicEase asset serve most?',
          buckets: ['Search', 'Evaluate', 'Buy'],
          items: [
            ['A Google-ranked article: "How to reduce no-shows in your clinic"', 0],
            ['14-day free trial with sample patient data', 1],
            ['UPI auto-pay at checkout', 2],
            ['Video of a real clinic using the queue screen', 1],
            ['Being mentioned in a doctors’ WhatsApp group', 0],
            ['GST invoice generated at payment', 2],
          ],
        },
      },
      {
        id: 'm8l2',
        title: 'The launch plan',
        mins: 5,
        html: `
<p>A launch is a project of its own, with its own team, tasks, owners, dates and budget. Teams that treat it as "marketing will do some posts" lose months of engineering effort in a week of silence.</p>
<h3>A launch that says nothing</h3>
<p>A classic example: a big company announced its new collaboration platform with a press release about the new name, the design agency, the web standards it used and its price per seat. Nowhere did it say whose problem it solved or what time or money it saved. Most readers would stop after the headline, and with them goes the work of everyone who built it.</p>
<h3>The go-to-market team</h3>
<p>PM (or product marketing), marketing and communications, sales, website, customer support, technical support, operations. Like the technical team, the PM forms and guides it.</p>
<h3>Building the plan</h3>
<ol>
<li>Form the team and agree goals.</li>
<li>List the tasks from the customer's journey: what each persona needs at each stage.</li>
<li>Give every task one owner.</li>
<li><b>Plan backwards from launch day</b> and note dependencies. You will be surprised how much must start months earlier.</li>
<li>Track budget planned vs spent.</li>
<li>Review status regularly and adjust.</li>
<li>Write down what went well and what did not, for next time.</li>
</ol>
<h3>Typical tasks</h3>
<p>Positioning and messaging, website and landing pages, pricing and checkout, demo and trial setup, sales one-pager and pitch deck, sales and support training, FAQs, reference customers, press and influencer outreach, launch event or webinar, analytics and tracking, support readiness.</p>
<div class="note"><b>Remember</b>The launch adds work for people who already have day jobs. Book their time early.</div>
<ul class="key"><li>Treat the launch as its own project.</li><li>Plan backwards from the launch date.</li><li>Say what problem you solve, not what you built.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Launch decisions.',
          questions: [
            { q: 'Launch is on 1 March. When should the sales team be trained?', o: ['On 1 March', 'A week after launch', 'Before launch, with time to practise the pitch and objections', 'Training is not needed'], a: 2, w: 'Plan backwards: sellers need the story and practice before customers arrive.' },
            { q: 'Who should own each task on the launch plan?', o: ['The PM owns all of them', 'One named person per task', 'Whole departments', 'Nobody, it is a shared list'], a: 1, w: 'One clear owner per task, coordinated by the PM.' },
          ],
        },
      },
      {
        id: 'm8l3',
        title: 'Marketing efficiency and sales enablement',
        mins: 5,
        html: `
<p>An old saying, usually credited to the retailer John Wanamaker, holds that half of all advertising money is wasted, but nobody knows which half. It is still true in many companies. You fix it by measuring the funnel.</p>
<h3>The funnel</h3>
<p>Whole market → target segment → people reached by an activity → leads → marketing-qualified leads (showed real interest) → sales-qualified leads (ready to talk to sales) → customers.</p>
<ul>
<li><b>Cost per lead (CPL)</b> = activity cost ÷ number of leads</li>
<li><b>Conversion rate</b> = customers ÷ leads</li>
<li><b>Customer acquisition cost (CAC)</b> = total sales and marketing cost ÷ new customers</li></ul>
<p>Compare activities by cost per customer, not by reach or likes. A doctors' association talk that brings 8 clinics for ₹10,000 beats an ad campaign with 50,000 impressions and 2 clinics for ₹30,000.</p>
<h3>What sales needs from PM</h3>
<ul>
<li>The problem, persona and positioning in one page</li>
<li>A demo script and short demo video</li>
<li>Answers to the top 10 objections</li>
<li>Pricing, discount rules and ROI examples</li>
<li>Competitor comparison: honest, short</li>
<li>Reference customers and case studies</li></ul>
<h3>References and existing customers</h3>
<p>Buyers trust other buyers. A real clinic saying "we cut no-shows by 40%" outsells any brochure. Look after existing customers: they renew, buy more, and are your best source of references and referrals.</p>
<div class="apply"><b>Try it at work</b><ol><li>Map where your buyers search, evaluate and buy. Mark where your product is missing.</li><li>Draft a backwards launch plan from a real or imagined date, with one named owner per task.</li><li>Work out cost per customer for one marketing activity you have run or seen.</li></ol></div>
<ul class="key"><li>Measure cost per customer for every activity.</li><li>Arm sales with problem-first material.</li><li>Happy customers are your best marketing.</li></ul>`,
        exercise: { type: 'calc', id: 'funnel', prompt: 'Compare two ClinicEase marketing activities. Which one wins on cost per customer?' },
      },
    ],
    checkpoint: [
      { q: 'A product most often drops out of a buyer’s shortlist because…', o: ['Its price is far lower than the alternatives', 'It was missing where the buyer searched or asked', 'It has fewer features than the market leader', 'Its logo and brand colours look old-fashioned to buyers'], a: 1, w: 'If they cannot find you during search, you are not considered.' },
      { q: 'How should a launch plan be scheduled?', o: ['Forwards from today, task by task', 'Backwards from the launch date', 'Whenever marketing has free time', 'After launch, based on early results'], a: 1, w: 'Working back reveals how early tasks must start.' },
      { q: 'Activity A costs ₹30,000 and brings 2 customers. Activity B costs ₹10,000 and brings 8. Which is more efficient?', o: ['A', 'B', 'Equal', 'Cannot tell'], a: 1, w: 'B: ₹1,250 per customer vs ₹15,000.' },
      { q: 'What persuades evaluating buyers most?', o: ['Detailed feature lists and comparison tables', 'Reference customers with real results', 'The company’s history and founding story', 'Long brochures with product photos'], a: 1, w: 'Peers with proof beat claims.' },
    ],
  },
  {
    id: 'm9',
    title: 'Metrics and product success',
    summary: 'Pick the right metrics, understand unit economics, and diagnose and experiment like a pro.',
    lessons: [
      {
        id: 'm9l1',
        title: 'Choosing the right metrics',
        mins: 4,
        html: `
<p>Once the product is live, metrics tell you whether it is actually solving the problem, and whether the business works.</p>
<h3>North Star metric</h3>
<p>One metric that captures the value customers get, which grows when the business grows. For a food delivery app: orders delivered on time. For ClinicEase: <b>appointments confirmed per week</b>. Every confirmed appointment is a patient far more likely to turn up and a receptionist spared a call.</p>
<h3>Input metrics</h3>
<p>The North Star moves because of things you can influence directly: clinics activated, patients reminded per clinic, confirmation reply rate. Teams work on input metrics. The North Star tells you if it is working.</p>
<h3>The customer lifecycle (AARRR, Dave McClure's "pirate metrics")</h3>
<ul>
<li><b>Acquisition:</b> how people find you (visits, sign-ups)</li>
<li><b>Activation:</b> first real value (first reminders sent within 3 days)</li>
<li><b>Retention:</b> do they keep using it? (clinics active after 90 days)</li>
<li><b>Revenue:</b> paid conversion, average revenue per clinic</li>
<li><b>Referral:</b> do they bring others?</li></ul>
<h3>Vanity vs actionable</h3>
<p>Eric Ries separates vanity metrics from actionable ones. Vanity metrics rise whatever happens: total downloads, cumulative sign-ups, page views. They feel good and change no decision. Actionable metrics are rates and cohorts tied to behaviour: 30-day retention, activation rate, repeat use. Ask of every metric: <i>if this moved, what would we do differently?</i></p>
<ul class="key"><li>One North Star that reflects customer value.</li><li>Teams move input metrics.</li><li>Prefer rates and cohorts over totals.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pick the metric.',
          questions: [
            { q: 'Best North Star for ClinicEase?', o: ['Total app downloads', 'Appointments confirmed per week', 'Website page views', 'Number of features shipped'], a: 1, w: 'It reflects real value delivered and grows with revenue.' },
            { q: 'Which is a vanity metric?', o: ['90-day clinic retention', 'Activation rate in the first week', 'Total sign-ups since launch', 'Paid conversion rate'], a: 2, w: 'A cumulative total only goes up and drives no decision.' },
          ],
        },
      },
      {
        id: 'm9l2',
        title: 'Unit economics and product profitability',
        mins: 4,
        html: `
<p>A product can be loved and still lose money. Unit economics tells you whether each customer is worth more than it costs to win and serve them.</p>
<h3>The core numbers</h3>
<ul>
<li><b>ARPU:</b> average revenue per user (or per clinic) per month</li>
<li><b>Gross margin:</b> the share of revenue left after the direct cost of serving the customer (servers, WhatsApp fees, support)</li>
<li><b>Churn:</b> the share of customers lost each month</li>
<li><b>Lifetime (months)</b> ≈ 1 ÷ monthly churn</li>
<li><b>LTV (lifetime value)</b> ≈ ARPU × gross margin × lifetime</li>
<li><b>CAC:</b> cost to acquire one customer</li>
<li><b>Payback period</b> = CAC ÷ (ARPU × gross margin), in months</li></ul>
<div class="note"><b>Rules of thumb</b>An LTV:CAC ratio of about 3:1 or better, and a payback period under 12 months, are common healthy targets for subscription products. They are benchmarks, not laws.</div>
<h3>Which lever to pull</h3>
<ul>
<li>LTV too low? Reduce churn (better onboarding, solve the next problem), raise prices, or cut cost to serve. Churn is usually the strongest lever: cutting monthly churn from 4% to 2% doubles average lifetime from 25 to 50 months, and so doubles LTV.</li>
<li>CAC too high? Shift spend to efficient channels, use referrals, shorten the sales cycle.</li></ul>
<p>Bring these numbers together with your marketing indicators in one product profitability view. Review it monthly. It is how you steer the product, and how you justify the next investment.</p>
<ul class="key"><li>LTV ≈ ARPU × margin ÷ churn.</li><li>Aim for LTV:CAC of 3:1 or better.</li><li>Churn is usually the biggest lever.</li></ul>`,
        exercise: { type: 'calc', id: 'ltv', prompt: 'Check ClinicEase’s unit economics. The defaults assume ₹1,500 a month per clinic (basic plan plus WhatsApp message packs). Then try ₹1,000, the basic ₹12,000-a-year plan alone. Is the business still healthy?' },
      },
      {
        id: 'm9l3',
        title: 'Diagnosing problems and running experiments',
        mins: 5,
        html: `
<h3>When a metric drops</h3>
<p>Weekly confirmations fell 25%. Do not panic and do not guess. Work through it:</p>
<ol>
<li><b>Check the data.</b> Is tracking broken? Did a report definition change?</li>
<li><b>Check the calendar.</b> Festival week, holidays, a long weekend?</li>
<li><b>Segment.</b> By platform, city, clinic size, new vs old customers, app version. A drop that is all Android after Tuesday's release tells a story.</li>
<li><b>Find the step.</b> Which step of the flow changed: sent, delivered, opened, confirmed?</li>
<li><b>Form a hypothesis and test it</b>, then fix, roll back, or keep looking.</li></ol>
<h3>Experiments (A/B tests)</h3>
<p>To learn whether a change helps, show it to a random half of users and compare with the other half.</p>
<ul>
<li><b>One clear hypothesis:</b> "Adding the doctor's name to the reminder will raise confirmations from 60% to 66%."</li>
<li><b>One primary metric,</b> decided before the test, plus guardrails (opt-outs, complaints).</li>
<li><b>Enough sample and time.</b> Small samples produce noise. Run at least a full weekly cycle.</li>
<li><b>Do not peek and stop early</b> when the result looks good. Agree the duration up front.</li></ul>
<div class="note"><b>Close the loop</b>Numbers tell you what happened. Interviews tell you why. When a metric surprises you, go and talk to five customers. Product management is a cycle: interview → problem → build → launch → measure → interview again.</div>
<div class="apply"><b>Try it at work</b><ol><li>Choose a North Star metric for your product and two input metrics that drive it.</li><li>Find one vanity metric your team reports and propose an actionable replacement.</li><li>Calculate LTV:CAC with real or best-estimate numbers.</li></ol></div>
<ul class="key"><li>Check data, calendar and segments before reacting.</li><li>Run tests with a hypothesis, one metric and a fixed duration.</li><li>Metrics say what. Interviews say why.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Handle it like a senior PM.',
          questions: [
            { q: 'Confirmations dropped 25% the day after a release. First step?', o: ['Roll back immediately', 'Check tracking, then segment the drop by platform, version and funnel step', 'Launch a discount', 'Wait a month'], a: 1, w: 'Confirm the data is real, then locate where it broke before acting.' },
            { q: 'An A/B test looks great after one day. You should…', o: ['Ship it now', 'Let it run for the planned duration and sample before deciding', 'Double the variant’s traffic and call it', 'Stop and start a new test'], a: 1, w: 'Early results are noisy. Stick to the plan you set.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'A good North Star metric…', o: ['Only ever goes up, so the team stays motivated each week', 'Reflects value customers get and grows with the business', 'Is total sign-ups, because it shows the overall reach of the product', 'Is chosen by marketing to match the current campaign goals'], a: 1, w: 'It ties customer value to business growth.' },
      { q: 'ARPU ₹1,000, gross margin 80%, monthly churn 4%. Roughly what is LTV?', o: ['₹4,000', '₹20,000', '₹25,000', '₹80,000'], a: 1, w: '₹1,000 × 0.8 × (1 ÷ 0.04 = 25 months) = ₹20,000.' },
      { q: 'Which step comes first when a metric drops?', o: ['Change the pricing for new clinics', 'Verify the data and tracking', 'Hire more salespeople for the region', 'Redesign the app’s main screen'], a: 1, w: 'Many "drops" are broken tracking.' },
      { q: 'Metrics show what happened. What shows why?', o: ['More dashboards', 'Talking to customers', 'Competitor websites', 'Guessing'], a: 1, w: 'Close the loop with interviews.' },
    ],
  },
];
