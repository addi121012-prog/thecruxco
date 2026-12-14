import type { Module } from '../types';

// Growth and Go-to-Market in the AI Era. Modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 'g1',
    title: 'Know who you are for',
    summary: 'Ideal customer profiles, jobs to be done, and how to tell whether you have product-market fit before spending on growth.',
    lessons: [
      {
        id: 'g1l1',
        title: 'The ideal customer profile',
        mins: 4,
        html: `
<p>"Our product is for everyone" means your marketing reaches no one. Growth starts by deciding who you serve best, and saying no to the rest for now.</p>
<h3>An ideal customer profile (ICP)</h3>
<p>Your ICP describes the customers who get the most value, buy fastest and stay longest. Build it from evidence: look at your best current customers and find what they share.</p>
<table class="tbl"><thead><tr><th>Dimension</th><th>Example for a B2B product</th><th>Example for a consumer product</th></tr></thead><tbody>
<tr><td>Who</td><td>Freelance designers and agencies of 2 to 10 people</td><td>Working women aged 25 to 35 in metro cities</td></tr>
<tr><td>Situation</td><td>Bill Indian and overseas clients; registered for GST</td><td>Commute daily; buy skincare online</td></tr>
<tr><td>Trigger</td><td>Just registered for GST, or missed a filing deadline</td><td>A skin concern that drugstore products did not fix</td></tr>
<tr><td>Where they gather</td><td>Designer communities on Instagram and LinkedIn, Behance</td><td>Instagram, YouTube reviews, beauty marketplaces</td></tr></tbody></table>
<h3>Beachhead first</h3>
<p>Geoffrey Moore's <i>Crossing the Chasm</i> (1991) argues that new products should win one narrow segment completely (a "beachhead") before expanding. A dominant position with 2,000 freelance designers beats a weak position spread thinly across all small businesses.</p>
<div class="case"><b>Running case: Neha</b>Throughout this course you will follow Neha, who is launching TaxTidy, a GST invoicing and compliance app for Indian freelancers and small agencies (a made-up start-up, built from real situations). She has ₹40 lakh for the first year's growth and a working product. Her first instinct is to target "all small businesses in India".</div>
<ul class="key"><li>Define an ideal customer profile from your best customers.</li><li>Include who, situation, buying trigger and where they gather.</li><li>Win one narrow beachhead before expanding.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Sharpen the target.',
          questions: [
            { q: 'Which is the most useful ICP for TaxTidy’s launch?', o: ['All small businesses in India', 'GST-registered freelance designers and 2–10 person creative agencies billing Indian and foreign clients', 'Anyone who uses invoices', 'Large enterprises'], a: 1, w: 'Specific enough to find, reach and win, with a clear need.' },
            { q: 'Why include the buying trigger in an ICP?', o: ['It looks thorough', 'It tells you when people are most likely to buy, so you can reach them at that moment', 'Triggers are legally required', 'It replaces pricing'], a: 1, w: 'Reaching people right after the trigger (e.g. new GST registration) converts far better.' },
          ],
        },
      },
      {
        id: 'g1l2',
        title: 'Jobs to be done',
        mins: 4,
        html: `
<p>Clayton Christensen and colleagues popularised a simple question: what <em>job</em> is the customer hiring your product to do? People do not want a quarter-inch drill; they want a quarter-inch hole, in a line marketing professor Theodore Levitt made famous (he credited it to an adman, Leo McGivena) (and really they want the shelf on the wall).</p>
<h3>Three layers of a job</h3>
<table class="tbl"><thead><tr><th>Layer</th><th>TaxTidy example</th></tr></thead><tbody>
<tr><td><b>Functional</b></td><td>Send GST-compliant invoices and file returns on time</td></tr>
<tr><td><b>Emotional</b></td><td>Stop worrying about notices and penalties</td></tr>
<tr><td><b>Social</b></td><td>Look professional to big clients</td></tr></tbody></table>
<h3>The competition is whatever they do today</h3>
<p>For a freelancer, TaxTidy's real competitors are not other apps. They are Excel templates, a WhatsApp-forwarded invoice format, and the chartered accountant's assistant who does it once a quarter. Your messaging must beat those habits, not just rival apps.</p>
<h3>Learn the job from switching stories</h3>
<p>Interview recent buyers about the moment they switched: "What were you using before? What happened that made you look for something new? What almost stopped you?" These stories reveal the triggers, anxieties and habits your marketing has to address.</p>
<ul class="key"><li>Ask what job customers hire your product to do: functional, emotional, social.</li><li>Your real competitor is often the current habit or workaround.</li><li>Interview recent switchers to learn triggers and anxieties.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which layer of the job is this?',
          buckets: ['Functional', 'Emotional', 'Social'],
          items: [
            ['"I need invoices with the right GST fields"', 0, 'A practical task.'],
            ['"I don’t want to lie awake worrying about a tax notice"', 1, 'A feeling the product relieves.'],
            ['"I want clients to see me as a proper business, not a hobbyist"', 2, 'How others see them.'],
            ['"I need to know what’s due this month"', 0, 'A practical need.'],
          ],
        },
      },
      {
        id: 'g1l3',
        title: 'Product-market fit before growth',
        mins: 5,
        html: `
<p>Spending on growth before people genuinely want your product pours water into a leaking bucket: you pay to acquire customers who leave. First check for product-market fit.</p>
<h3>The 40% test</h3>
<p>Sean Ellis, who coined "growth hacking", proposed a simple survey question for active users: "How would you feel if you could no longer use this product?" Answers: very disappointed, somewhat disappointed, not disappointed. His benchmark, described in <i>Hacking Growth</i> (2017, with Morgan Brown): if at least <b>40%</b> say "very disappointed", you likely have strong enough fit to grow.</p>
<h3>Other signals</h3>
<ul>
<li><b>Retention curves flatten:</b> of users who start in a month, a stable share is still active months later, instead of dropping towards zero.</li>
<li><b>Organic word of mouth:</b> new users arrive because others recommended it.</li>
<li><b>Pull from the market:</b> customers ask for it, pay without heavy discounts, and complain when it breaks.</li>
</ul>
<h3>Without fit</h3>
<p>Narrow the segment, talk to the users who would be "very disappointed", and improve the product for them. Growth tactics cannot fix a product people do not need.</p>
<div class="case"><b>Neha</b>Across all users, 24% would be very disappointed. Among freelance designers billing foreign clients, it is 52%. Neha narrows her launch ICP to that group, and focuses her first three months of growth there.</div>
<div class="apply"><b>Try it at work</b><ol><li>List your ten best customers (or the ten you would most like). Write what they share: who, situation, trigger, where they gather.</li><li>Interview two recent buyers about the moment they switched to you.</li><li>Run the Sean Ellis survey with active users (aim for at least 40 responses, more if you want to compare segments) and compare answers by segment.</li></ol><em>No product yet? Do this for a product you use and love, from the customer's side.</em></div>
<ul class="key"><li>Check product-market fit before spending on growth.</li><li>Ellis’s test: 40%+ "very disappointed" signals strong fit.</li><li>Look for flattening retention and organic word of mouth; narrow to the segment that loves it.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read the signals.',
          questions: [
            { q: 'Survey of active users: 18% very disappointed, 45% somewhat, 37% not disappointed. What does this suggest?', o: ['Strong fit: scale ads now', 'Not yet strong fit; find and focus on the segment that would be very disappointed', 'The survey is wrong', 'Raise prices immediately'], a: 1, w: 'Below the 40% benchmark. Narrow the focus before spending on growth.' },
            { q: 'Which retention pattern suggests product-market fit?', o: ['Active users from each monthly cohort decline steadily towards zero', 'A cohort’s active share drops at first, then levels off and stays stable', 'Sign-ups grow but nobody returns', 'Only paid users are counted'], a: 1, w: 'A flattening curve means a core group keeps getting value.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Why choose a narrow beachhead segment first?', o: ['A narrow segment lets you skip checking product-market fit', 'Winning one segment fully builds references for the next', 'Narrow segments always pay higher prices than broad markets', 'Investors will not fund start-ups that target broad markets'], a: 1, w: 'Moore’s Crossing the Chasm argument.' },
      { q: 'For many new products, the main competitor is:', o: ['The biggest rival app in the same category', 'The customer’s current habit or workaround', 'A well-funded start-up entering next year', 'The cheapest product showing up in search results'], a: 1, w: 'You must beat the status quo.' },
      { q: 'In Sean Ellis’s test, what share answering "very disappointed" signals strong fit?', o: ['10% or more', '25% or more', '40% or more', '60% or more'], a: 2, w: 'The 40% benchmark.' },
      { q: 'What should you do before scaling growth spend?', o: ['Hire a sales team so every lead gets a quick call', 'Confirm product-market fit in a target segment', 'Expand to more cities to find a bigger audience', 'Raise prices so each new customer is worth more'], a: 1, w: 'Otherwise you pay to acquire customers who leave.' },
    ],
  },
  {
    id: 'g2',
    title: 'Positioning and messaging',
    summary: 'April Dunford’s positioning components, writing a value proposition, and messaging that speaks in the customer’s words.',
    lessons: [
      {
        id: 'g2l1',
        title: 'Positioning: the context that makes you obvious',
        mins: 4,
        html: `
<p>April Dunford's <i>Obviously Awesome</i> (2019) defines positioning as the context that makes your product's value obvious to the right customers. Positioning comes before messaging, ads or a website.</p>
<h3>Her five components, in order</h3>
<ol>
<li><b>Competitive alternatives:</b> what customers would use if you did not exist (Excel, a CA, another app).</li>
<li><b>Unique attributes:</b> what you have that the alternatives lack.</li>
<li><b>Value:</b> the benefit those attributes deliver, with proof.</li>
<li><b>Target customers:</b> who cares most about that value.</li>
<li><b>Market category:</b> the frame that helps buyers understand you ("GST invoicing for freelancers", not "AI financial OS").</li>
</ol>
<h3>TaxTidy worked through</h3>
<table class="tbl"><thead><tr><th>Component</th><th>TaxTidy</th></tr></thead><tbody>
<tr><td>Alternatives</td><td>Excel templates plus a CA once a quarter</td></tr>
<tr><td>Unique attributes</td><td>Creates GST and export-of-services invoices in one tap; tracks foreign remittance paperwork; filing reminders</td></tr>
<tr><td>Value</td><td>No missed filings, invoices clients accept first time, CA bills cut</td></tr>
<tr><td>Target</td><td>Freelance designers and small agencies with foreign clients</td></tr>
<tr><td>Category</td><td>GST invoicing and compliance app for freelancers</td></tr></tbody></table>
<div class="note"><b>Category choice is strategy</b>A familiar category ("invoicing app") is easy to understand but crowded. A new category is distinctive but expensive to explain. Most start-ups do best with a known category plus a sharp sub-segment.</div>
<ul class="key"><li>Positioning is the context that makes your value obvious.</li><li>Alternatives → unique attributes → value → target → category.</li><li>Prefer a known category with a sharp focus over an invented one.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which positioning component is this?',
          buckets: ['Competitive alternative', 'Unique attribute', 'Value', 'Market category'],
          items: [
            ['"Most freelancers use an Excel template and send it on WhatsApp"', 0, 'What they use today instead.'],
            ['"One-tap export-of-services invoice with the right declarations"', 1, 'A capability the alternatives lack.'],
            ['"Clients accept your invoice the first time, so you get paid faster"', 2, 'The benefit, in customer terms.'],
            ['"A GST invoicing app for freelancers"', 3, 'The frame buyers use to understand it.'],
          ],
        },
      },
      {
        id: 'g2l2',
        title: 'Value propositions that land',
        mins: 4,
        html: `
<p>A value proposition says, in one breath, who it is for, what it does and why it is better than the alternative.</p>
<h3>A simple template</h3>
<p>This is a version of the positioning statement from Moore's <i>Crossing the Chasm</i>:</p>
<p><b>For</b> [target customer] <b>who</b> [need or trigger], <b>[product]</b> is a [category] <b>that</b> [key benefit]. <b>Unlike</b> [main alternative], it [key difference].</p>
<p><i>For freelance designers who bill foreign clients, TaxTidy is a GST invoicing app that creates compliant invoices in one tap and reminds you before every filing. Unlike Excel templates, it never misses a required field.</i></p>
<p>This is an internal statement. On your website it becomes a short headline and subheading.</p>
<h3>Headline tests</h3>
<table class="tbl"><thead><tr><th>Weak</th><th>Strong</th></tr></thead><tbody>
<tr><td>"The future of finance"</td><td>"GST invoices in one tap. Never miss a filing again."</td></tr>
<tr><td>"AI-powered compliance platform"</td><td>"Export invoices your foreign clients and your CA both accept"</td></tr>
<tr><td>"Simple. Smart. Secure."</td><td>"Freelancers save 4 hours a month on GST paperwork"</td></tr></tbody></table>
<p>Strong headlines are specific, use the customer's own words, and make a claim you can prove.</p>
<ul class="key"><li>For whom, what need, what category, what benefit, versus what alternative.</li><li>Headlines: specific, in customer language, provable.</li><li>Avoid buzzwords and vague triads.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Strong or weak headline?',
          buckets: ['Strong', 'Weak'],
          items: [
            ['"Revolutionising money for the new India"', 1, 'Vague and unprovable.'],
            ['"Send GST-ready invoices from your phone in 30 seconds"', 0, 'Specific and testable.'],
            ['"Next-gen AI fintech"', 1, 'Buzzwords; says nothing.'],
            ['"Never pay a late-filing fee again: reminders before every GST deadline"', 0, 'A concrete benefit tied to a real fear.'],
          ],
        },
      },
      {
        id: 'g2l3',
        title: 'Messaging in the customer’s words',
        mins: 4,
        html: `
<p>The best copy is often lifted from customers. Words they use to describe their pain land far better than words a marketing team invents.</p>
<h3>Where to find their words</h3>
<ul>
<li>Sales and support call notes, chat transcripts and emails.</li>
<li>Reviews of your product and competitors on app stores and marketplaces.</li>
<li>Communities: Reddit, LinkedIn comments, WhatsApp and Telegram groups (only where you are a legitimate member).</li>
<li>Your switching interviews from Module 1.</li>
</ul>
<h3>A message house</h3>
<p>Organise messaging so every channel says the same thing:</p>
<ul>
<li><b>Roof:</b> the core promise ("Never miss a GST filing").</li>
<li><b>Pillars:</b> three supporting benefits (one-tap invoices; deadline reminders; export paperwork handled).</li>
<li><b>Foundation:</b> proof for each pillar: numbers, testimonials, certifications, demos.</li>
</ul>
<h3>Using AI for messaging</h3>
<p>AI can cluster hundreds of reviews into themes, suggest headline variations and adapt copy for different channels. Give it real customer quotes as input, check every claim it writes against your proof, and test the best options with real people, because AI cannot tell you what will actually convert.</p>
<div class="apply"><b>Try it at work</b><ol><li>Work through Dunford's five components for your product on one page.</li><li>Write a value proposition with the template, then three headline options.</li><li>Collect 20 customer quotes from reviews or calls and build a message house from them.</li></ol></div>
<ul class="key"><li>Borrow language from customers, reviews and calls.</li><li>A message house keeps every channel consistent.</li><li>Use AI to cluster and draft; prove claims and test with real people.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Messaging choices.',
          questions: [
            { q: 'Reviews repeatedly say "my CA kept asking me for the same documents every quarter". How should Neha use this?', o: ['Ignore it; it’s about CAs', 'Turn it into a message pillar, e.g. "Everything your CA needs, in one shareable folder"', 'Criticise CAs publicly', 'Use it only internally'], a: 1, w: 'Real pain, in the customer’s words, makes strong messaging.' },
            { q: 'An AI tool writes the claim "trusted by 50,000 businesses". TaxTidy has 300 users. What now?', o: ['Publish it; AI wrote it', 'Remove or correct it: every claim must match real proof', 'Round it to 10,000', 'Add "approximately"'], a: 1, w: 'False claims damage trust and can breach consumer protection rules.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In Dunford’s method, which component comes first?', o: ['Market category and relevant trends', 'Competitive alternatives', 'Target customers who care most', 'Unique attributes of your product'], a: 1, w: 'Start from what customers would use without you.' },
      { q: 'Which headline is strongest?', o: ['"The future of invoicing, built for India"', '"GST-ready invoices in 30 seconds, from your phone"', '"Smart, simple and secure invoicing for every business"', '"The AI-first platform for modern finance teams"'], a: 1, w: 'Specific, provable and in customer terms.' },
      { q: 'A message house organises:', o: ['A content calendar mapping posts to each channel', 'A core promise, supporting pillars and proof', 'A budget split showing spend for each channel', 'A style guide covering colours, fonts and logos'], a: 1, w: 'Consistency across channels.' },
      { q: 'What is the right role for AI in messaging?', o: ['Replace customer interviews, as AI has read every review', 'Cluster customer words and draft options to check and test', 'Write final claims, since AI copy is neutral and needs no review', 'Pick the winning headline by predicting which will convert'], a: 1, w: 'AI speeds drafting; proof and testing stay human.' },
    ],
  },
  {
    id: 'g3',
    title: 'Go-to-market motions and channels',
    summary: 'Sales-led, product-led and marketing-led growth, choosing channels with the Bullseye method, and launching to early adopters.',
    lessons: [
      {
        id: 'g3l1',
        title: 'Sales-led, product-led or marketing-led?',
        mins: 4,
        html: `
<p>Your go-to-market (GTM) motion is the main engine that turns strangers into paying customers. Price and deal size usually decide it.</p>
<table class="tbl"><thead><tr><th>Motion</th><th>How customers buy</th><th>Fits</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Product-led (PLG)</b></td><td>Try it free or cheaply, see value, upgrade on their own</td><td>Low price, quick value, self-serve</td><td>Canva, Zoom, many SaaS tools</td></tr>
<tr><td><b>Sales-led</b></td><td>Talk to a salesperson; demos, proposals, negotiation</td><td>High price, complex decisions, several approvers</td><td>Enterprise software, hospital systems</td></tr>
<tr><td><b>Marketing-led</b></td><td>Content, ads and brand drive demand; buying is simple</td><td>Consumer brands, e-commerce</td><td>D2C skincare, food brands</td></tr></tbody></table>
<p>Wes Bush's <i>Product-Led Growth</i> (2019) describes PLG: the product itself does much of the selling. The time it takes a new user to reach a first meaningful success, often called "time to value", becomes a core growth metric.</p>
<h3>Match motion to price</h3>
<p>A ₹799-a-month app (under ₹10,000 a year) cannot afford a salesperson visiting every customer: a few visits plus follow-up can swallow most of the first year's revenue. A ₹50-lakh hospital system cannot rely on self-serve sign-ups. Many companies blend: product-led for small customers, with a sales team for larger accounts ("product-led sales").</p>
<ul class="key"><li>PLG: try, see value, upgrade; sales-led: high price, complex decisions; marketing-led: brand and content drive simple purchases.</li><li>Deal size decides what selling cost you can afford.</li><li>Blends are common: self-serve plus sales for big accounts.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which motion fits best?',
          buckets: ['Product-led', 'Sales-led', 'Marketing-led'],
          items: [
            ['TaxTidy at ₹799 a month for freelancers', 0, 'Low price, quick value, self-serve.'],
            ['A ₹40-lakh lab information system for hospital chains', 1, 'High price, many approvers.'],
            ['A new range of millet snacks sold online', 2, 'Brand and content drive a simple purchase.'],
            ['A team project-management tool with a free plan', 0, 'Users try it and invite colleagues.'],
          ],
        },
      },
      {
        id: 'g3l2',
        title: 'Choosing channels: the Bullseye method',
        mins: 4,
        html: `
<p>Gabriel Weinberg and Justin Mares's <i>Traction</i> (2014) lists 19 channels for acquiring customers, from SEO and content to sales, partnerships, events and community. Their key observation: most companies that grow have one dominant channel. Their <b>Bullseye framework</b> helps find it:</p>
<ol>
<li><b>Outer ring:</b> brainstorm a realistic idea for every channel.</li>
<li><b>Middle ring:</b> pick the three or so most promising.</li>
<li><b>Inner ring:</b> run cheap tests on each to measure cost per customer and volume. Double down on the one that works.</li>
</ol>
<h3>Channels common in India</h3>
<table class="tbl"><thead><tr><th>Channel</th><th>Good for</th><th>Watch out for</th></tr></thead><tbody>
<tr><td>Search (SEO and ads)</td><td>Capturing existing demand ("GST invoice format")</td><td>Slow (SEO) or costly (ads) in competitive terms</td></tr>
<tr><td>Instagram / YouTube creators</td><td>Consumer and creator audiences</td><td>Disclose paid partnerships; follow ASCI influencer guidelines</td></tr>
<tr><td>WhatsApp</td><td>Onboarding, reminders, support</td><td>Only message people who opted in; follow WhatsApp Business policies</td></tr>
<tr><td>Partnerships</td><td>CAs, coworking spaces, bank and accounting-tool integrations</td><td>Clear value for the partner</td></tr>
<tr><td>Community and content</td><td>Trust in a niche</td><td>Takes months; needs consistency</td></tr></tbody></table>
<div class="case"><b>Neha</b>Neha tests three channels for a month each with ₹50,000: Instagram ads, a partnership with two CA firms, and SEO articles. The CA partnership brings customers at a third of the cost of ads and they churn less. It becomes her main channel.</div>
<ul class="key"><li>Most growth comes from one dominant channel.</li><li>Bullseye: brainstorm all, shortlist a few, test cheaply, double down.</li><li>Follow channel rules: ad disclosures, opt-in messaging.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Neha’s three channel tests. Rank them by cost per paying customer, cheapest first. (Rank uses a score where higher = cheaper.)',
          scoreLabel: 'Customers per ₹1 lakh spent',
          formula: 'paying customers ÷ spend × ₹1 lakh',
          items: [
            { label: 'CA firm partnership', meta: '₹50,000 spent · 60 paying customers', score: 120 },
            { label: 'SEO articles', meta: '₹50,000 spent · 30 paying customers', score: 60 },
            { label: 'Instagram ads', meta: '₹50,000 spent · 20 paying customers', score: 40 },
          ],
        },
      },
      {
        id: 'g3l3',
        title: 'Launching to early adopters',
        mins: 4,
        html: `
<p>Moore's technology adoption life cycle, built on Everett Rogers's diffusion of innovations research, divides buyers into innovators, early adopters, early majority, late majority and laggards. The "chasm" is the gap between early adopters, who love new things, and the pragmatic early majority, who want proof, references and a complete solution.</p>
<h3>Early adopters need</h3>
<ul>
<li>A real problem solved in a new way, and access to the founders.</li>
<li>Willingness to tolerate rough edges in exchange for influence on the product.</li>
</ul>
<h3>The early majority needs</h3>
<ul>
<li>References from people like them: "other agencies our size use it".</li>
<li>A complete solution: onboarding, support, integrations with their existing tools.</li>
<li>Low risk: free trials, clear pricing, easy exit.</li>
</ul>
<h3>A launch plan for a start-up</h3>
<ol>
<li>Recruit 30 to 100 early users from your ICP personally. Talk to each.</li>
<li>Fix what blocks them; collect testimonials and case studies with numbers.</li>
<li>Launch publicly in the places your ICP gathers, with those stories as proof.</li>
<li>Track activation and retention from the first week, not just sign-ups.</li>
</ol>
<div class="apply"><b>Try it at work</b><ol><li>Decide your main GTM motion and write why, based on price and buying process.</li><li>Brainstorm one idea per channel, shortlist three, and design a one-month test for each with a budget and success measure.</li><li>Plan how you will personally recruit your next 30 early users.</li></ol></div>
<ul class="key"><li>Early adopters accept rough edges; the early majority wants proof and completeness.</li><li>Cross the chasm with references, a complete solution and low risk.</li><li>Launch with real customer stories, and track activation and retention from week one.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Cross the chasm.',
          questions: [
            { q: 'A 10-person agency says, "We like it, but we’ll wait until other agencies use it." What does this tell Neha?', o: ['They are an innovator', 'They are early majority: they need references from similar agencies', 'They are a laggard', 'They want a discount'], a: 1, w: 'Pragmatists buy on proof from peers.' },
            { q: 'Which launch metric matters most in the first weeks?', o: ['Total sign-ups', 'Activation and retention of the right users', 'Website visits', 'Social media likes'], a: 1, w: 'Sign-ups who never get value do not build a business.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'A ₹500-a-month tool with fast time to value most likely suits:', o: ['Field sales with in-person demos', 'A product-led, self-serve motion', 'Enterprise tenders and formal RFPs', 'A network of reseller partners only'], a: 1, w: 'Low price cannot carry a high cost of sale.' },
      { q: 'The Bullseye framework recommends:', o: ['Spreading budget evenly across every channel at once', 'Brainstorm all channels, test a few cheaply, double down', 'Starting with paid ads, since they are easiest to measure', 'Copying the channels your biggest competitor uses well'], a: 1, w: 'Find the one channel that works.' },
      { q: 'What do early-majority buyers need most?', o: ['The newest features before anyone else has them', 'References from similar customers and a full solution', 'Direct access to founders and a say in the roadmap', 'A big launch discount for tolerating rough edges early'], a: 1, w: 'They are pragmatists.' },
      { q: 'Before messaging people on WhatsApp, a business should:', o: ['Collect numbers from public groups it has joined', 'Have each person’s opt-in and follow WhatsApp’s policies', 'Buy a verified list from a reputable data vendor', 'Send from personal numbers to avoid business rules'], a: 1, w: 'Consent and platform rules apply.' },
    ],
  },
];
