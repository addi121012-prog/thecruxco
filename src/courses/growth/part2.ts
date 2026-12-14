import type { Module } from '../types';

// Growth and Go-to-Market in the AI Era. Modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 'g4',
    title: 'Funnels, activation and retention',
    summary: 'The AARRR funnel, finding the biggest leak, defining activation, and reading cohort retention.',
    lessons: [
      {
        id: 'g4l1',
        title: 'The funnel and its biggest leak',
        mins: 4,
        html: `
<p>Dave McClure's 2007 "pirate metrics" framework names five stages, <b>AARRR</b> (he listed referral before revenue; many teams swap them, as here):</p>
<table class="tbl"><thead><tr><th>Stage</th><th>Question</th><th>TaxTidy metric</th></tr></thead><tbody>
<tr><td><b>Acquisition</b></td><td>Do people find us?</td><td>Visitors and sign-ups by channel</td></tr>
<tr><td><b>Activation</b></td><td>Do they have a good first experience?</td><td>Sends a first invoice within 3 days</td></tr>
<tr><td><b>Retention</b></td><td>Do they come back?</td><td>Active in month 2 and month 3</td></tr>
<tr><td><b>Revenue</b></td><td>Do they pay?</td><td>Trial-to-paid conversion</td></tr>
<tr><td><b>Referral</b></td><td>Do they tell others?</td><td>Share of sign-ups from referrals</td></tr></tbody></table>
<h3>Fix the biggest leak first</h3>
<p>Write the conversion rate between each stage. The stage with the worst rate, relative to what is realistic, is usually where effort pays most. Doubling sign-ups helps little if three in four of them never send an invoice.</p>
<h3>An example</h3>
<p>10,000 visitors → 800 sign-ups (8%) → 200 activated (25%) → 120 still active in month 2 (60%) → 60 paying (50%). Visitor-to-sign-up at 8% is respectable for this kind of product; the weakest step is activation: three in four sign-ups never send a first invoice. That is where Neha looks first.</p>
<ul class="key"><li>AARRR: acquisition, activation, retention, revenue, referral.</li><li>Measure conversion between every stage.</li><li>Fix the biggest leak before pouring in more traffic.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Find the leak.',
          questions: [
            { q: '5,000 sign-ups → 4,000 activated → 600 active in month 2 → 400 paying. Where should Neha focus first?', o: ['Acquisition', 'Activation', 'Retention: only 15% of activated users return in month 2', 'Revenue'], a: 2, w: 'Activation is strong (80%), but retention collapses to 15%.' },
            { q: 'Which is a good activation metric for an invoicing app?', o: ['Opened the app once', 'Sent a first real invoice within 3 days of signing up', 'Liked an Instagram post', 'Visited the pricing page'], a: 1, w: 'Activation is the first experience of real value.' },
          ],
        },
      },
      {
        id: 'g4l2',
        title: 'Activation: the moment of value',
        mins: 4,
        html: `
<p>Activation is when a new user first experiences the core value, the "aha" moment. Many growth teams find that users who reach a specific early action are far more likely to stay.</p>
<h3>Finding your activation event</h3>
<ol>
<li>Compare retained users with those who left. Which early actions did retained users take that others did not?</li>
<li>Pick an action that reflects real value (sent an invoice), not a vanity step (opened the dashboard).</li>
<li>Add a time limit: "within 3 days of sign-up".</li>
<li>Remember this is a correlation. Test it: if nudging more people to the action improves retention, it is a real lever.</li>
</ol>
<h3>Shorten time to value</h3>
<ul>
<li>Remove sign-up fields you do not need yet.</li>
<li>Pre-fill what you can (GSTIN lookup, a sample invoice).</li>
<li>Guide the first action with a checklist or an onboarding message on WhatsApp, for users who opted in.</li>
<li>Talk to users who drop off: what stopped them?</li>
</ul>
<div class="case"><b>Neha</b>Users who send an invoice within 3 days are four times as likely to still be active in month 3. Neha cuts the sign-up form from 11 fields to 4 and adds a "send your first invoice" guide. Activation rises from 25% to 41%.</div>
<ul class="key"><li>Activation = first experience of real value, within a time window.</li><li>Find it by comparing retained and churned users, then test it.</li><li>Cut friction and guide new users to that moment.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Good activation event or vanity step?',
          buckets: ['Good activation event', 'Vanity step'],
          items: [
            ['Sent a first invoice to a real client', 0, 'Real value delivered.'],
            ['Completed the profile picture', 1, 'Effort, not value.'],
            ['Connected a bank account and reconciled a payment', 0, 'A core job done.'],
            ['Viewed the features page', 1, 'Browsing, not value.'],
          ],
        },
      },
      {
        id: 'g4l3',
        title: 'Retention and cohorts',
        mins: 4,
        html: `
<p>Retention is the foundation of growth. If customers leave as fast as they arrive, growth stalls whatever you spend.</p>
<h3>Cohort analysis</h3>
<p>Group customers by when they started (a monthly cohort), then track what share is still active or paying in each following month.</p>
<table class="tbl"><thead><tr><th>Cohort</th><th>Month 1</th><th>Month 2</th><th>Month 3</th><th>Month 6</th></tr></thead><tbody>
<tr><td>January</td><td>100%</td><td>58%</td><td>47%</td><td>41%</td></tr>
<tr><td>April</td><td>100%</td><td>66%</td><td>56%</td><td>50%</td></tr></tbody></table>
<p>Two things to read: whether each curve <b>flattens</b> (a loyal core exists), and whether newer cohorts retain <b>better</b> than older ones (your improvements are working). Overall averages hide both.</p>
<h3>Levers for retention</h3>
<ul>
<li>Deliver value repeatedly: reminders before every filing deadline give users a reason to return.</li>
<li>Find and fix the reasons for churn: ask people who leave, and look at what they last did.</li>
<li>Annual plans can lower churn and bring cash forward; offer them to engaged users.</li>
<li>Customer success for higher-value accounts: proactive check-ins before renewal.</li>
</ul>
<div class="apply"><b>Try it at work</b><ol><li>Write your AARRR funnel with real numbers and the conversion between each stage.</li><li>Compare retained and churned users to propose an activation event.</li><li>Build a monthly cohort retention table for the last six months.</li></ol></div>
<ul class="key"><li>Track retention by monthly cohort, not as one average.</li><li>Look for curves that flatten and newer cohorts that do better.</li><li>Repeat value, fix churn reasons, use annual plans and proactive success.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read the cohorts.',
          questions: [
            { q: 'Month-3 retention: January cohort 47%, April cohort 56%. What does this suggest?', o: ['Retention is getting worse', 'Changes made between January and April are improving retention', 'April users are lying', 'Nothing; cohorts cannot be compared'], a: 1, w: 'Newer cohorts retaining better means improvements are working.' },
            { q: 'Why is a single overall retention average misleading?', o: ['It is always too high', 'It mixes old and new cohorts and hides whether things are improving or a curve is flattening', 'Averages cannot be calculated', 'It is illegal'], a: 1, w: 'Cohorts show the pattern averages hide.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What does AARRR stand for?', o: ['Awareness, Acquisition, Activation, Retention, Revenue', 'Acquisition, Activation, Retention, Revenue, Referral', 'Acquisition, Activation, Reach, Retargeting, Revenue', 'Attention, Activation, Retention, Recommendation, Revenue'], a: 1, w: 'Dave McClure’s pirate metrics.' },
      { q: 'Where should you usually focus first?', o: ['The stage with the most traffic', 'The biggest leak between stages', 'The top of the funnel, to bring in more visitors', 'The stage your team finds easiest to change'], a: 1, w: 'Fix the leak before adding more traffic.' },
      { q: 'A good activation event:', o: ['Marks the first real value, within a time window', 'Is the sign-up itself, because it shows clear intent', 'Is the first login, since it is easy to track daily', 'Is any page view in the first session after sign-up'], a: 0, w: 'Value, not activity.' },
      { q: 'A retention curve that flattens means:', o: ['Everyone leaves eventually; it is just slower', 'A core group keeps getting value', 'Tracking has stopped counting new users', 'Prices are too low for people to bother leaving'], a: 1, w: 'A sign of product-market fit.' },
    ],
  },
  {
    id: 'g5',
    title: 'Unit economics',
    summary: 'CAC, LTV and payback, contribution margin, blended versus channel CAC, and pricing basics.',
    lessons: [
      {
        id: 'g5l1',
        title: 'CAC, LTV and payback',
        mins: 4,
        html: `
<p>Growth that loses money on every customer is not growth; it is a countdown. Unit economics tells you whether each customer is worth what you pay to get them.</p>
<table class="tbl"><thead><tr><th>Metric</th><th>Formula</th><th>Rule of thumb (subscription businesses)</th></tr></thead><tbody>
<tr><td><b>CAC</b> (customer acquisition cost)</td><td>Sales and marketing spend ÷ new customers in the same period</td><td>As low as possible for the quality you need</td></tr>
<tr><td><b>LTV</b> (lifetime value)</td><td>Gross profit per customer per month × average lifetime in months (≈ 1 ÷ monthly churn)</td><td>—</td></tr>
<tr><td><b>LTV : CAC</b></td><td>LTV ÷ CAC</td><td>About 3 : 1 or better is a common benchmark</td></tr>
<tr><td><b>Payback</b></td><td>CAC ÷ gross profit per customer per month</td><td>Under 12 months is often treated as healthy for SMB products</td></tr></tbody></table>
<h3>Use gross profit, not revenue</h3>
<p>LTV should use what you keep after direct costs (servers, payment fees, support), not top-line revenue. Using revenue inflates LTV and makes bad channels look good.</p>
<h3>Benchmarks are only a start</h3>
<p>The 3 : 1 and 12-month rules are widely used heuristics, not laws. A business with strong cash might accept slower payback to grow faster; a cash-strapped start-up needs faster payback.</p>
<ul class="key"><li>CAC = spend ÷ new customers; LTV = monthly gross profit × lifetime.</li><li>Aim for LTV:CAC of about 3:1 and payback within about a year, as starting benchmarks.</li><li>Use gross profit, not revenue.</li></ul>`,
        exercise: {
          type: 'calc',
          id: 'unit',
          prompt: 'An early TaxTidy month is filled in, when most spend still went on Instagram ads (CAC ₹2,500). Try doubling churn, halving new customers, or raising the price, and see which lever moves LTV:CAC and payback the most.',
        },
      },
      {
        id: 'g5l2',
        title: 'Blended versus channel CAC',
        mins: 4,
        html: `
<p><b>Blended CAC</b> divides all spend by all new customers, including those who came for free (word of mouth, organic search). It can look healthy while a paid channel quietly loses money.</p>
<h3>Example</h3>
<table class="tbl"><thead><tr><th>Source</th><th>Spend</th><th>New customers</th><th>CAC</th></tr></thead><tbody>
<tr><td>Organic and referral</td><td>₹0</td><td>100</td><td>₹0</td></tr>
<tr><td>Instagram ads</td><td>₹2,00,000</td><td>50</td><td>₹4,000</td></tr>
<tr><td><b>Blended</b></td><td>₹2,00,000</td><td>150</td><td>₹1,333</td></tr></tbody></table>
<p>If a customer's LTV is ₹6,000, blended CAC suggests a healthy 4.5 : 1. But Instagram's own ratio is 1.5 : 1: barely worth it once you account for the people and tools involved. Decisions about where to spend the next rupee need <b>channel CAC</b>.</p>
<h3>Include all the costs</h3>
<p>Fully loaded CAC includes salaries of sales and marketing staff, agency fees, tools and creative costs, not just ad spend. Ad-spend-only CAC flatters every channel.</p>
<h3>Watch customer quality by channel</h3>
<p>Channels differ in retention as well as cost. A cheaper channel whose customers churn twice as fast may be worse. Compare LTV by channel, not just CAC.</p>
<ul class="key"><li>Blended CAC hides expensive channels behind free customers.</li><li>Decide spend using channel CAC and channel LTV.</li><li>Use fully loaded costs, not just ad spend.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Compare channels.',
          questions: [
            { q: 'Google ads: ₹1,20,000 spend, 40 customers. Partnerships: ₹60,000, 30 customers. Which has the lower CAC?', o: ['Google ads (₹3,000)', 'Partnerships (₹2,000)', 'They are equal', 'Cannot tell'], a: 1, w: '₹1,20,000 ÷ 40 = ₹3,000; ₹60,000 ÷ 30 = ₹2,000.' },
            { q: 'Channel A has lower CAC, but its customers churn twice as fast as channel B’s. What should Neha compare?', o: ['CAC only', 'LTV:CAC for each channel', 'Total sign-ups', 'Click-through rates'], a: 1, w: 'Cheap customers who leave fast can be worth less.' },
          ],
        },
      },
      {
        id: 'g5l3',
        title: 'Pricing basics',
        mins: 4,
        html: `
<p>Price is the most powerful growth lever most start-ups ignore. A modest price increase with little churn can improve unit economics more than months of channel optimisation.</p>
<h3>Price on value, not cost</h3>
<ul>
<li><b>Cost-plus</b> (cost + margin) ignores what customers would pay.</li>
<li><b>Competitor-based</b> anchors you to others' choices.</li>
<li><b>Value-based</b> starts from the value delivered: if TaxTidy saves a freelancer ₹2,000 a month in CA fees and penalties, ₹799 is easy to justify.</li>
</ul>
<h3>Packaging</h3>
<ul>
<li><b>Good, better, best tiers</b> let customers self-select; the middle tier often sells most.</li>
<li><b>Value metric:</b> charge on something that grows with value (invoices per month, team seats), so revenue grows as customers succeed.</li>
<li><b>Annual plans</b> with a discount improve cash flow and retention.</li>
<li><b>Free plans or trials</b> lower risk for new users; decide which features drive upgrades.</li>
</ul>
<h3>Test carefully</h3>
<p>Talk to customers about value before changing prices, test new prices on new customers first, protect existing customers with notice or grandfathering, and show consumers the full price including GST up front (India's 2023 dark-patterns guidelines prohibit drip pricing); business buyers often expect a price plus GST, so say which it is.</p>
<div class="apply"><b>Try it at work</b><ol><li>Calculate fully loaded CAC for your two biggest channels.</li><li>Calculate LTV using gross profit, then LTV:CAC and payback for each channel.</li><li>Write down the value your product delivers per month and compare it with your price.</li></ol></div>
<ul class="key"><li>Price on value delivered, not cost or competitors alone.</li><li>Tiers, a value metric, annual plans and well-designed free plans.</li><li>Test on new customers first; treat existing ones fairly.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which pricing approach is this?',
          buckets: ['Cost-plus', 'Competitor-based', 'Value-based'],
          items: [
            ['"Our server cost is ₹100 per user, so we’ll charge ₹200"', 0, 'Cost plus a margin.'],
            ['"The market leader charges ₹999, so we’ll charge ₹899"', 1, 'Anchored to a competitor.'],
            ['"We save agencies about ₹8,000 a month in admin time, so ₹1,999 is a clear win"', 2, 'Starts from customer value.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'CAC is calculated as:', o: ['Revenue ÷ total customers in the period', 'Sales and marketing spend ÷ new customers', 'Ad spend ÷ all sign-ups, paying or free', 'Marketing spend ÷ all active customers today'], a: 1, w: 'What it costs to win one customer.' },
      { q: 'Gross profit per customer ₹500/month, monthly churn 4%. LTV is about:', o: ['₹2,000', '₹12,500', '₹20,000', '₹6,000'], a: 1, w: '1 ÷ 0.04 = 25 months × ₹500 = ₹12,500.' },
      { q: 'Why can blended CAC mislead?', o: ['It always overstates the cost of each customer', 'Free organic customers can hide a costly paid channel', 'It leaves out salaries, so it is always far too low', 'It double-counts customers who churn and come back'], a: 1, w: 'Decide channel spend using channel CAC.' },
      { q: 'Value-based pricing starts from:', o: ['Your costs plus a target margin', 'The value the customer gets', 'The price of the main competitor', 'What it costs you to acquire a customer'], a: 1, w: 'Price to the value delivered.' },
    ],
  },
  {
    id: 'g6',
    title: 'Brand, content and AI',
    summary: 'Brand-building versus activation, distinctive assets, building a content engine with AI, and search in the age of AI answers.',
    lessons: [
      {
        id: 'g6l1',
        title: 'Brand and activation: the long and the short of it',
        mins: 4,
        html: `
<p>Performance marketing (ads that drive an immediate click or sale) is easy to measure, so many start-ups spend everything there. Research by Les Binet and Peter Field, using the IPA's database of advertising effectiveness case studies, argues this is a mistake over time.</p>
<h3>Their findings, in brief</h3>
<ul>
<li><b>Activation</b> (short-term, targeted, rational offers) produces quick sales spikes that fade.</li>
<li><b>Brand building</b> (broad reach, emotional, memorable) grows baseline demand slowly and makes activation cheaper.</li>
<li>In <i>The Long and the Short of It</i> (2013), for many consumer categories they suggested a split of roughly 60% brand and 40% activation. The best balance varies by category, and later work suggests B2B differs too.</li>
</ul>
<h3>How Brands Grow</h3>
<p>Byron Sharp's <i>How Brands Grow</i> (2010), based on the Ehrenberg-Bass Institute's research, argues brands grow mainly by reaching more category buyers, including light buyers, and by building <b>mental availability</b> (coming to mind in buying situations) and <b>physical availability</b> (being easy to find and buy). Consistent <b>distinctive assets</b> (colours, logo, a sound, a character) help people recognise you instantly.</p>
<div class="case"><b>Neha</b>Neha keeps most of her small budget on partners and search, which capture demand now. She also commits to one consistent brand colour and a recognisable short video format that runs every week around GST deadlines. Over time, freelancers start recognising TaxTidy before they click.</div>
<ul class="key"><li>Activation drives short-term sales; brand grows long-term demand.</li><li>Binet and Field suggested about 60:40 brand to activation for many consumer categories; it varies.</li><li>Grow by reaching more buyers; build mental and physical availability with consistent distinctive assets.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Brand building or activation?',
          buckets: ['Brand building', 'Activation'],
          items: [
            ['A memorable video series that runs every month with the same characters and colours', 0, 'Builds memory over time.'],
            ['A "20% off this week only" retargeting ad', 1, 'Drives an immediate response.'],
            ['Search ads for "GST invoice app"', 1, 'Captures existing demand now.'],
            ['Sponsoring a popular freelancer podcast for a year with the same sign-off', 0, 'Broad, repeated, memorable reach.'],
          ],
        },
      },
      {
        id: 'g6l2',
        title: 'A content engine with AI',
        mins: 4,
        html: `
<p>AI makes producing content cheap. That is exactly why generic content no longer stands out. The winners use AI for speed and humans for insight, accuracy and voice.</p>
<h3>A practical workflow</h3>
<ol>
<li><b>Research (AI-assisted):</b> cluster customer questions from support tickets, reviews and search data.</li>
<li><b>Angle (human):</b> pick topics where you have real expertise, data or stories others lack.</li>
<li><b>Draft (AI-assisted):</b> outline and first draft from your notes, examples and tone guide.</li>
<li><b>Expert edit (human):</b> check every fact, add original examples, cut filler, make it sound like you.</li>
<li><b>Repurpose (AI-assisted):</b> turn one strong article into posts, a carousel, a short video script and a newsletter.</li>
<li><b>Measure:</b> which pieces bring sign-ups or activated users, not just views.</li>
</ol>
<h3>Search in the age of AI answers</h3>
<p>Search engines now show AI-generated answers, and many people ask chat assistants directly. Google's guidance is that it rewards helpful, reliable, people-first content regardless of how it is produced, and its quality guidelines emphasise experience, expertise, authoritativeness and trust (E-E-A-T). Content that offers first-hand experience, original data and clear answers is more likely to be surfaced and cited.</p>
<h3>Rules</h3>
<ul>
<li>Never publish unchecked AI claims about tax, law, health or money.</li>
<li>Disclose paid partnerships and follow ASCI's guidelines for influencer advertising.</li>
<li>Declare and label realistic AI-generated images or video: since February 2026, India's amended IT Rules require platforms to label such content and large platforms to ask uploaders to declare it.</li>
</ul>
<ul class="key"><li>AI for research, drafts and repurposing; humans for angle, accuracy and voice.</li><li>People-first, experience-rich content earns visibility, including in AI answers.</li><li>Check facts, disclose partnerships and label synthetic media.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'AI-assisted or human-led step?',
          buckets: ['AI-assisted', 'Human-led'],
          items: [
            ['Clustering 800 support tickets into the top 10 questions', 0, 'Fast pattern-finding at scale.'],
            ['Deciding which topic TaxTidy has unique expertise to write about', 1, 'Strategy and insight.'],
            ['Checking that a GST deadline mentioned in the draft is correct', 1, 'Accuracy is a human responsibility.'],
            ['Turning one article into five LinkedIn posts', 0, 'Repurposing is a strength of AI.'],
          ],
        },
      },
      {
        id: 'g6l3',
        title: 'Community and word of mouth',
        mins: 4,
        html: `
<p>The cheapest customer is the one a happy customer brings. Referral and community compound over time.</p>
<h3>Make referral easy and worth it</h3>
<ul>
<li><b>Ask at a moment of success:</b> right after an invoice is paid or a filing is done.</li>
<li><b>Two-sided rewards</b> (both people get something) often work better than one-sided.</li>
<li><b>Built-in loops:</b> every TaxTidy invoice can carry a subtle "Made with TaxTidy" link that clients see.</li>
</ul>
<h3>Community</h3>
<p>A community is a place where customers help each other, not a channel for broadcasting offers. For TaxTidy, a monthly "GST for freelancers" live session with a partner CA, plus a members' Q&amp;A group, builds trust and surfaces product ideas.</p>
<h3>Measure it</h3>
<p>Track the share of new customers from referral and the "viral coefficient": how many new users each user brings. Even a coefficient well below 1 lowers your blended CAC meaningfully.</p>
<div class="apply"><b>Try it at work</b><ol><li>Pick one distinctive asset (a colour, format or phrase) and commit to using it everywhere for three months.</li><li>Run one piece of content through the six-step AI-assisted workflow and track sign-ups from it.</li><li>Add a referral ask at your product's moment of success.</li></ol></div>
<ul class="key"><li>Ask for referrals at moments of success; consider two-sided rewards.</li><li>Build product loops that show your brand to non-users.</li><li>Communities exist to help members; measure referral share.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Design for word of mouth.',
          questions: [
            { q: 'When is the best moment to ask a TaxTidy user to refer a friend?', o: ['During sign-up', 'Right after they successfully file a return or get an invoice paid', 'When they cancel', 'At random'], a: 1, w: 'People share after a success, not before they have seen value.' },
            { q: 'Which is a built-in growth loop?', o: ['A billboard', 'Clients who receive TaxTidy invoices see a small "Made with TaxTidy" link', 'A one-off discount email', 'A trade show stand'], a: 1, w: 'Normal product use exposes new people to the brand.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Binet and Field found that brand building, compared with short-term activation:', o: ['Produces bigger sales spikes in the first week', 'Grows demand more slowly but more durably', 'Matters only for B2B firms with long sales cycles', 'Works only when combined with heavy discounts'], a: 1, w: 'Both matter; the balance varies.' },
      { q: 'Byron Sharp argues brands grow mainly by:', o: ['Building deeper loyalty among existing heavy buyers', 'Wider reach plus mental and physical availability', 'Refreshing the logo and look often to stay modern', 'Running frequent discounts to win share from rivals'], a: 1, w: 'Reach and availability, with consistent distinctive assets.' },
      { q: 'What should a human always do before publishing AI-drafted content about tax?', o: ['Run it through a second AI tool to confirm it', 'Check every fact against an authoritative source', 'Add a disclaimer so readers verify facts themselves', 'Ask the AI to cite sources and trust those it lists'], a: 1, w: 'Accuracy is non-negotiable.' },
      { q: 'Two-sided referral rewards mean:', o: ['Only the person who refers gets a reward', 'Both the referrer and the new user get something', 'The reward is paid in two instalments over time', 'The new user is rewarded only if they refer someone too'], a: 1, w: 'Both sides have a reason to act.' },
    ],
  },
];
