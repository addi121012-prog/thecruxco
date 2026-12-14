import type { Module } from '../types';

// Growth and Go-to-Market in the AI Era. Modules 7 and 8.
export const PART3: Module[] = [
  {
    id: 'g7',
    title: 'Experiments and growth loops',
    summary: 'Writing growth hypotheses, prioritising with ICE, running A/B tests you can trust, and building loops instead of one-off campaigns.',
    lessons: [
      {
        id: 'g7l1',
        title: 'Hypotheses and ICE prioritisation',
        mins: 4,
        html: `
<p>Growth teams run a steady rhythm of experiments. The discipline is in choosing what to test and learning from every result.</p>
<h3>Write a hypothesis</h3>
<p><b>Because</b> [evidence], <b>we believe</b> [change] <b>will</b> [effect on a metric] <b>for</b> [segment]. <b>We'll know when</b> [measurable result] <b>by</b> [date].</p>
<p><i>Because 60% of new users abandon at the GSTIN step, we believe auto-filling business details from the GSTIN will raise activation for new freelancers from 41% to 48%, measured over three weeks.</i></p>
<h3>ICE scoring</h3>
<p>Sean Ellis's ICE method scores each idea from 1 to 10 on:</p>
<ul>
<li><b>Impact:</b> how much it could move the target metric.</li>
<li><b>Confidence:</b> how much evidence you have that it will work.</li>
<li><b>Ease:</b> how cheap and quick it is to test.</li>
</ul>
<p>Average or multiply the three and run the highest scorers first. ICE is rough by design; its value is making the team discuss evidence instead of opinions.</p>
<h3>Learn from every result</h3>
<p>Record each experiment: hypothesis, result, and what you learned. Failed tests that teach you something are useful; tests with no clear lesson usually had a vague hypothesis.</p>
<ul class="key"><li>Hypothesis: because, we believe, will, for, we'll know when.</li><li>Prioritise with ICE: impact, confidence, ease.</li><li>Log every experiment and the lesson learned.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Neha’s experiment backlog. Rank by ICE score (average of impact, confidence and ease), highest first.',
          scoreLabel: 'ICE score',
          formula: '(impact + confidence + ease) ÷ 3',
          items: [
            { label: 'Auto-fill business details from GSTIN', meta: 'Impact 8 · Confidence 7 · Ease 6', score: 7 },
            { label: 'WhatsApp reminder 2 days before each filing deadline', meta: 'Impact 7 · Confidence 6 · Ease 5', score: 6 },
            { label: 'Redesign the whole homepage', meta: 'Impact 6 · Confidence 3 · Ease 3', score: 4 },
            { label: 'Change button colour on the pricing page', meta: 'Impact 2 · Confidence 2 · Ease 5', score: 3 },
          ],
        },
      },
      {
        id: 'g7l2',
        title: 'A/B tests you can trust',
        mins: 4,
        html: `
<p>An A/B test randomly splits users between the current version (A) and a change (B), then compares a metric. Randomisation is what lets you say the change caused the difference.</p>
<h3>Rules for trustworthy tests</h3>
<ol>
<li><b>One primary metric</b> decided in advance (e.g. activation within 3 days).</li>
<li><b>Enough users.</b> Small tests produce noisy results. Use a sample-size calculator before starting: detecting a small improvement needs many more users than detecting a big one.</li>
<li><b>Run for the planned duration,</b> ideally full weeks to cover weekday and weekend behaviour. Do not stop the moment the result looks good: repeatedly "peeking" and stopping early inflates false positives.</li>
<li><b>Check for problems:</b> are the groups the expected size? Did anything else change during the test?</li>
<li><b>Look at guardrail metrics:</b> a change that raises sign-ups but lowers paid conversion is not a win.</li>
</ol>
<h3>Statistical significance, plainly</h3>
<p>A result is "statistically significant" (commonly at the 95% level) when it would be unlikely to arise from random noise alone if there were no real difference. It does not tell you the change is large or important, only that it is unlikely to be pure chance.</p>
<h3>When you can't A/B test</h3>
<p>With small traffic, use qualitative evidence (user tests, interviews), before-and-after comparisons with caution, or test bigger changes whose effects are easier to detect.</p>
<ul class="key"><li>Randomise, pick one primary metric, size the sample in advance.</li><li>Run the full planned duration; don’t stop at the first good-looking result.</li><li>Watch guardrail metrics; significance is not the same as importance.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Is the test trustworthy?',
          questions: [
            { q: 'After two days, version B shows 30% more activation with 80 users per group. The team wants to roll it out. Best advice?', o: ['Roll it out; 30% is huge', 'Keep it running for the planned sample size and duration before deciding', 'Stop testing forever', 'Switch to version C'], a: 1, w: 'Small, early results swing wildly. Stopping early inflates false positives.' },
            { q: 'Version B raises sign-ups by 12% but paid conversion falls by 10%. What should Neha conclude?', o: ['B wins: more sign-ups', 'B may be attracting less-qualified users; check revenue per visitor before deciding', 'A wins on everything', 'The test is broken'], a: 1, w: 'Guardrail metrics show whether a "win" is real.' },
          ],
        },
      },
      {
        id: 'g7l3',
        title: 'Growth loops, not just funnels',
        mins: 4,
        html: `
<p>A funnel is linear: you put money in at the top, customers come out the bottom, and when you stop spending it stops. A <strong>growth loop</strong> is a system where the output of one cycle feeds the next.</p>
<h3>Common loops</h3>
<table class="tbl"><thead><tr><th>Loop</th><th>How it compounds</th><th>TaxTidy example</th></tr></thead><tbody>
<tr><td><b>Viral / product</b></td><td>Users expose the product to new users as they use it</td><td>Invoices sent to clients carry a TaxTidy link</td></tr>
<tr><td><b>Content</b></td><td>Users or the company create content that attracts more users</td><td>Each answered GST question becomes a public guide that ranks in search</td></tr>
<tr><td><b>Paid</b></td><td>Revenue from customers funds ads that bring more customers</td><td>Payback under 6 months lets profits from one cohort fund the next</td></tr>
<tr><td><b>Partner</b></td><td>Partners who benefit bring more clients</td><td>CAs who save time recommend TaxTidy to more of their clients</td></tr></tbody></table>
<h3>Designing a loop</h3>
<ol>
<li>What action creates the input for the next cycle?</li>
<li>How fast does one cycle complete?</li>
<li>What share of users take the loop action, and how many new users does it bring?</li>
<li>What breaks or slows the loop, and can you remove it?</li>
</ol>
<div class="apply"><b>Try it at work</b><ol><li>Write five growth hypotheses with the template and score them with ICE.</li><li>Use a sample-size calculator before your next A/B test and write the stopping rule down.</li><li>Sketch one growth loop for your product and identify what slows it.</li></ol></div>
<ul class="key"><li>Funnels stop when spending stops; loops compound.</li><li>Viral, content, paid and partner loops are common.</li><li>Design for the loop action, cycle speed and conversion at each step.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which kind of loop is this?',
          buckets: ['Viral / product loop', 'Content loop', 'Paid loop', 'Partner loop'],
          items: [
            ['Each shared invoice shows clients a small "Made with TaxTidy" link', 0, 'Product use exposes new people.'],
            ['Community questions become public guides that rank in search and bring new users', 1, 'Content creates new acquisition.'],
            ['Profits from customers who paid back in 5 months fund the next month’s ads', 2, 'Revenue reinvested into acquisition.'],
            ['CA firms recommend TaxTidy to clients because it saves them work', 3, 'Partners bring partners’ clients.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In ICE scoring, "C" stands for:', o: ['Cost', 'Confidence', 'Channel', 'Conversion'], a: 1, w: 'Impact, Confidence, Ease.' },
      { q: 'Why shouldn’t you stop an A/B test as soon as B looks better?', o: ['Testing platforms require a minimum test length', 'Early results are noisy, so false positives rise', 'The losing version usually catches up in week two', 'Results only count once each group has 1,000 users'], a: 1, w: 'Decide sample size and duration in advance.' },
      { q: 'Statistical significance tells you:', o: ['The change is large enough to matter to the business', 'The result is unlikely to be random noise alone', 'Rolling out the change will raise revenue next month', 'There is a 95% chance the new version is truly better'], a: 1, w: 'Significance is not size or importance.' },
      { q: 'What distinguishes a growth loop from a funnel?', o: ['Loops use paid ads, while funnels rely on organic traffic', 'A loop’s output feeds its next cycle, so it compounds', 'Funnels track five stages while loops track only one', 'Loops need no marketing spend once they are designed'], a: 1, w: 'Funnels stop when spending stops.' },
    ],
  },
  {
    id: 'g8',
    title: 'Sales, retention and relationships',
    summary: 'Discovery conversations, pipeline management, using AI for research and outreach responsibly, and growing existing customers.',
    lessons: [
      {
        id: 'g8l1',
        title: 'Discovery: sell by understanding',
        mins: 4,
        html: `
<p>Even product-led companies sell to larger customers through conversations. The best salespeople talk less and ask better questions.</p>
<h3>SPIN questions</h3>
<p>Neil Rackham's research on thousands of sales calls, published in <i>SPIN Selling</i> (1988), found that successful sellers in larger deals asked particular kinds of questions:</p>
<table class="tbl"><thead><tr><th>Type</th><th>Purpose</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Situation</b></td><td>Understand the context (use sparingly)</td><td>"How do you handle invoicing for your 8 designers today?"</td></tr>
<tr><td><b>Problem</b></td><td>Find difficulties</td><td>"Where does that process break down?"</td></tr>
<tr><td><b>Implication</b></td><td>Explore the consequences of the problem</td><td>"What happened the last time a filing was missed?"</td></tr>
<tr><td><b>Need-payoff</b></td><td>Let the buyer state the value of solving it</td><td>"If invoices and filings ran themselves, what would that free you to do?"</td></tr></tbody></table>
<h3>Qualify honestly</h3>
<p>Confirm early: is the problem real and costly, who decides and who pays, is there budget, and what is the timeline? Many teams use frameworks such as BANT (budget, authority, need, timing) or, for larger deals, MEDDIC (metrics, economic buyer, decision criteria, decision process, identified pain, champion). Disqualifying poor fits early saves everyone time.</p>
<div class="note"><b>Listen more than you pitch</b>A demo shown before you understand the problem is a guess. A demo shaped by what the buyer just told you is a solution.</div>
<ul class="key"><li>SPIN: situation, problem, implication, need-payoff.</li><li>Qualify need, decision-maker, budget and timing early.</li><li>Understand first, then demo against their problem.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which SPIN question type is this?',
          buckets: ['Situation', 'Problem', 'Implication', 'Need-payoff'],
          items: [
            ['"Which accounting software do you use now?"', 0, 'Background facts.'],
            ['"What’s the most frustrating part of month-end?"', 1, 'Uncovers a difficulty.'],
            ['"How much did the late-filing penalty and the extra CA hours cost you last year?"', 2, 'Explores the consequences.'],
            ['"How would it help your team if filings were never late again?"', 3, 'Buyer states the value.'],
          ],
        },
      },
      {
        id: 'g8l2',
        title: 'Pipeline, CRM and AI-assisted outreach',
        mins: 5,
        html: `
<h3>A simple pipeline</h3>
<p>Track every opportunity through clear stages with entry criteria: <b>Lead → Qualified → Demo done → Proposal sent → Negotiation → Won / Lost</b>. For each deal record the value, next step and date. A deal with no next step is not really in the pipeline.</p>
<h3>Pipeline metrics</h3>
<ul>
<li><b>Conversion rate</b> between stages, to find where deals stall.</li>
<li><b>Sales cycle length:</b> days from qualified to won.</li>
<li><b>Win rate</b> and the reasons deals are lost.</li>
<li><b>Coverage:</b> pipeline value compared with the target. Many teams aim for several times the target to allow for lost deals.</li>
</ul>
<h3>AI in sales, used responsibly</h3>
<ul>
<li><b>Research:</b> summarise a prospect's website, news and public posts before a call.</li>
<li><b>Personalised drafts:</b> AI can draft outreach based on that research; a person checks it is accurate and relevant.</li>
<li><b>Call notes and CRM updates:</b> transcribe and summarise calls (with the other party's consent) and draft next steps.</li>
</ul>
<h3>Rules you must follow in India</h3>
<ul>
<li>Under the <b>DPDP Act 2023</b> and DPDP Rules 2025, using someone's personal data for marketing needs their clear, informed consent, which they can withdraw as easily as they gave it. The duties are being phased in, with the core consent and notice rules due by May 2027 at the latest: build for them now, and do not buy or scrape contact lists.</li>
<li>Promotional SMS and calls are governed by TRAI's commercial communication regulations (TCCCPR 2018, tightened in 2025 and 2026): senders register on telecom operators' DLT platforms, use approved headers and templates, and must respect do-not-disturb preferences and recorded consent. WhatsApp falls outside these rules but has its own opt-in policy.</li>
<li>Mass, generic AI-written emails damage your sender reputation and brand. Fewer, relevant messages win.</li>
</ul>
<ul class="key"><li>Stages with entry criteria; every deal has a next step and date.</li><li>Track stage conversion, cycle length, win rate and coverage.</li><li>Use AI for research and drafts, with consent and compliance; never spam.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Sales judgement.',
          questions: [
            { q: 'A colleague proposes buying a list of 50,000 freelancer phone numbers and sending AI-written promotional SMS. Neha should:', o: ['Do it; it’s cheap reach', 'Decline: it risks breaching consent rules under the DPDP Act and TRAI’s commercial communication rules, and harms the brand', 'Do it on WhatsApp instead', 'Send only 10,000'], a: 1, w: 'Purchased lists and unsolicited promotions are legally risky and erode trust.' },
            { q: 'Deals keep stalling between "Demo done" and "Proposal sent". What does this tell Neha?', o: ['Nothing', 'Something after demos is blocking progress: investigate fit, pricing clarity or the decision-maker', 'Get more leads', 'Shorten the sales cycle by skipping demos'], a: 1, w: 'Stage conversion shows where to look.' },
          ],
        },
      },
      {
        id: 'g8l3',
        title: 'Grow the customers you have',
        mins: 5,
        html: `
<p>Acquiring a new customer usually costs far more than keeping or expanding an existing one. For subscription businesses, revenue from current customers is often the biggest growth engine.</p>
<h3>Net revenue retention (NRR)</h3>
<p>NRR compares this year's revenue from last year's customers with what they paid last year, including upgrades and subtracting downgrades and churn. Above 100% means existing customers alone grow revenue, even with zero new sales.</p>
<h3>Levers</h3>
<ul>
<li><b>Onboarding and success:</b> customers who get value early stay and expand.</li>
<li><b>Health signals:</b> watch usage drops before renewals and reach out early.</li>
<li><b>Expansion:</b> more seats, higher tiers or add-ons that fit growing needs, such as a team plan when a freelancer hires.</li>
<li><b>Voice of the customer:</b> regular check-ins and quick follow-up on feedback show you listen.</li>
</ul>
<div class="case"><b>Neha, one year on</b>TaxTidy now has 4,200 paying users. CA partnerships bring most new customers at a healthy LTV:CAC, activation sits at 48%, and month-6 retention has risen to 58%. A team plan for agencies lifts NRR from about 80% to 92%. For a low-priced product sold to freelancers, staying above 100% is rare (in SaaS Capital's 2025 survey, even firms with contracts under $12,000 a year had a median of 98%), so she tracks it monthly. Neha's next decision: whether to enter a second segment, small e-commerce sellers, using the same playbook.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write five SPIN questions for your next customer conversation.</li><li>Review your pipeline: every deal gets a next step and a date, or is closed as lost.</li><li>Calculate NRR for last year's customers and list your three biggest expansion opportunities.</li></ol></div>
<ul class="key"><li>Keeping and expanding customers is usually cheaper than acquiring new ones.</li><li>NRR above 100% means the existing base grows on its own.</li><li>Onboarding, health signals, expansion paths and listening.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read the numbers.',
          questions: [
            { q: 'Last year’s customers paid ₹100 lakh. This year the same customers pay ₹112 lakh after upgrades, downgrades and churn. NRR is:', o: ['88%', '100%', '112%', '12%'], a: 2, w: '₹112 ÷ ₹100 = 112%: the existing base grew 12% on its own.' },
            { q: 'A large agency customer’s usage has dropped 60% in the two months before renewal. Best move?', o: ['Wait for the renewal date', 'Reach out now to understand what changed and help them get value again', 'Offer a discount immediately without talking', 'Remove features'], a: 1, w: 'Usage drops are early churn signals. Act before renewal.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In SPIN selling, an implication question:', o: ['Gathers background facts about the buyer', 'Explores the consequences of a problem', 'Asks the buyer to commit to a next step', 'Lets the buyer state the value of a fix'], a: 1, w: 'It makes the cost of the problem clear.' },
      { q: 'A deal without a next step and date is:', o: ['Fine, as long as the buyer replies to emails', 'Not really progressing and should be reviewed', 'Likely to close if the demo went well', 'Best kept open to keep pipeline coverage high'], a: 1, w: 'Every live deal needs a next step.' },
      { q: 'Before sending promotional SMS in India, a business must consider:', o: ['Only the cost per message and delivery rates', 'Consent under DPDP and TRAI’s commercial rules', 'Only whether the list vendor says it is legal', 'Only WhatsApp’s policies, which cover all channels'], a: 1, w: 'Compliance and trust come first.' },
      { q: 'Net revenue retention above 100% means:', o: ['You are gaining more new customers than you lose', 'Existing customers’ revenue grows without new sales', 'No customer churned or downgraded during the year', 'Prices rose faster than inflation for every customer'], a: 1, w: 'Expansion outweighs churn and downgrades.' },
    ],
  },
];
