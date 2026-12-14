import type { Module } from '../types';

export const PART2: Module[] = [
  {
    id: 'm4',
    title: 'Problems, personas and scenarios',
    summary: 'Turn interview notes into problem statements, personas and scenarios a whole team can use.',
    lessons: [
      {
        id: 'm4l1',
        title: 'Writing a problem statement',
        mins: 4,
        html: `
<p>Picture a vague request landing on an engineer's desk: "Customers want automatic backups." The engineer's honest answer is: "I can't picture that. Just tell me exactly what to build." Now try a personal version: "Priya, a receptionist, wants patients reminded automatically. Today she spends two hours every morning on calls, and still about one patient in five does not come." Suddenly the engineer can see it, and usually wants to solve it.</p>
<p>A good problem statement answers six questions:</p>
<ol>
<li><b>Who</b> has the problem (a persona, not "users")</li>
<li><b>What</b> goes wrong</li>
<li><b>When</b> and in what situation it happens</li>
<li><b>How often</b> it happens</li>
<li><b>What it costs</b> in time or money</li>
<li><b>How they cope today</b></li>
</ol>
<div class="note"><b>Template</b>[Persona] struggles to [problem] when [situation]. It happens [frequency] and costs [time or money]. Today they [workaround].</div>
<div class="case"><b>ClinicEase</b>Priya, the front-desk receptionist at a single-doctor clinic, struggles to confirm next-day appointments. She calls every patient between 9 and 11 am, which takes about two hours a day, and 15 to 20% of booked patients still do not come. Each no-show is ₹500 of lost fees. Today she uses a paper register and her own phone.</div>
<p>Notice what is missing: any solution. The statement does not say "build SMS reminders". It leaves room for engineering and design to find the best answer, which might be WhatsApp confirmations, a deposit, or something nobody has thought of yet.</p>
<ul class="key"><li>Who, what, when, how often, cost, workaround.</li><li>Personal and specific beats generic.</li><li>No solutions in the problem statement.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Choose the strongest problem statement.',
          questions: [
            { q: 'Which statement gives engineers the most to work with?', o: ['Users need a better booking experience.', 'Build an SMS reminder feature with templates.', 'Priya, a clinic receptionist, spends about 2 hours each morning phoning patients to confirm visits, and 1 in 5 still does not come, costing around ₹4,000 a day.', 'Clinics want to be more digital.'], a: 2, w: 'It names the person, the situation, the frequency and the cost, and leaves the solution open.' },
          ],
        },
      },
      {
        id: 'm4l2',
        title: 'Personas: who exactly are we building for?',
        mins: 5,
        html: `
<p>A <strong>persona</strong> is a short, realistic profile of a typical person in your market, built from interviews. It lets a whole team picture the same human being when they make decisions. A famous example: Michele Ferrero, the man behind Nutella, used to talk about "Valeria", the ordinary shopper buying groceries for her family. He called her the real boss, because she alone decided whether a product succeeded.</p>
<h3>User persona vs buyer persona</h3>
<ul>
<li><b>User persona:</b> uses the product every day. Design and engineering solve problems for them.</li>
<li><b>Buyer persona:</b> decides or influences the purchase. Marketing and sales explain the value to them.</li>
</ul>
<p>In consumer products these are often the same person. In B2B they rarely are. At a clinic, Priya the receptionist is the user, Dr. Meera the owner is the buyer, and a nephew who "knows computers" may be an influencer.</p>
<h3>What goes into a persona</h3>
<ul>
<li>Name and photo (makes them feel real)</li>
<li>Role, age band, background</li>
<li>Skills and <b>level of expertise</b> with this kind of product</li>
<li>Goals, frustrations and what success means to them</li>
<li>Where they get information and how they buy (mostly for buyer personas)</li>
</ul>
<p>Only include what changes decisions. Shoe size and favourite film rarely do. Keep to five personas at most, or the team stops using them.</p>
<h3>Design for the middle</h3>
<p>Product debates are usually driven by two groups: beginners, who call support, and experts, who demand advanced features. But most users are in the middle: they get on with the product without calling anyone. Alan Cooper, in <i>The Inmates Are Running the Asylum</i> and <i>About Face</i>, calls them "perpetual intermediates": plotted, expertise looks roughly like a bell curve, with few beginners and experts at the edges. Design for that middle, and make sure beginners are not stuck and experts are not blocked.</p>
<ul class="key"><li>Personas come from interviews, not imagination.</li><li>Separate users from buyers, especially in B2B.</li><li>Five personas at most. Design for normal users.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'For Priya’s user persona, which details help the team and which are noise?',
          buckets: ['Useful', 'Noise'],
          items: [
            ['Uses WhatsApp daily but has never used billing software', 0, 'Shows her expertise level, which shapes the design.'],
            ['Handles 30 to 40 appointments a day, most in the morning OPD', 0],
            ['Favourite colour is blue', 1],
            ['Main goal: get through the morning rush without angry patients', 0],
            ['Owns a scooter', 1, 'Unless it affects how she works, leave it out.'],
            ['Prefers Marathi or Hindi for patient messages', 0],
          ],
        },
      },
      {
        id: 'm4l3',
        title: 'Scenarios: when and where the problem happens',
        mins: 5,
        html: `
<p>A persona says <em>who</em>. A <strong>use scenario</strong> says <em>when and where the problem shows up</em>, like describing the setup of a physics experiment. The more precisely you describe it, the fewer questions engineers and designers have later.</p>
<p>A scenario answers:</p>
<ul>
<li>What situation is the person in when the problem appears?</li>
<li>Why does the problem happen there?</li>
<li>How do they get around it today?</li>
</ul>
<div class="case"><b>ClinicEase scenario</b>It's 9:15 am. Priya has the paper register open, 35 appointments for tomorrow, and the doctor's first patient already waiting. She calls patients between check-ins. Half do not pick up, so she calls again at lunch. Patients who never answer often do not come.</div>
<h3>Scenario vs use case</h3>
<ul>
<li><b>Use scenario:</b> the problem a person has while trying to reach a goal. Focus: when and what goes wrong.</li>
<li><b>Use case:</b> how a person uses the product to reach that goal. Focus: the steps of using it.</li>
</ul>
<h3>Who benefits</h3>
<ul>
<li><b>Designers</b> get answers to design questions from the persona and scenario together.</li>
<li><b>Engineers</b> understand the conditions their solution must work in (busy, interrupted, on a phone).</li>
<li><b>QA</b> can test against it directly: is Priya's problem solved in this exact situation? That is why QA should join the team early.</li>
</ul>
<div class="apply"><b>Try it at work</b><ol><li>Write one problem statement with the persona, how often the problem occurs and what it costs.</li><li>Draft a one-paragraph persona from your interview notes, keeping only details that affect the product.</li><li>Write one use scenario: when and where the persona hits the problem.</li></ol></div>
<ul class="key"><li>Persona + problem + scenario is the complete story.</li><li>Scenarios describe the problem. Use cases describe product use.</li><li>Scenarios double as test cases.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Scenario or use case?',
          questions: [
            { q: '"At 9 am, with patients already waiting, Priya tries to confirm tomorrow’s list by phone and gets interrupted every few minutes." This is a…', o: ['Use scenario', 'Use case'], a: 0, w: 'It describes when and why the problem happens.' },
            { q: '"Priya opens the dashboard, selects tomorrow, and taps Send confirmations." This is a…', o: ['Use scenario', 'Use case'], a: 1, w: 'It describes the steps of using the product.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which element should NOT be in a problem statement?', o: ['How often it happens', 'What it costs', 'The feature to build', 'Who has the problem'], a: 2, w: 'Leave the solution open for the team.' },
      { q: 'In a clinic buying software, the receptionist is typically the…', o: ['Buyer persona', 'User persona', 'Influencer only', 'Competitor'], a: 1, w: 'She uses it daily. The owner usually buys.' },
      { q: 'Why design mainly for "normal users"?', o: ['They complain the most often', 'They are the largest group', 'They pay more', 'They are easiest to interview'], a: 1, w: 'Most users sit in the middle of the expertise curve.' },
      { q: 'A use scenario mainly describes…', o: ['The steps a persona takes in the product', 'When and where a persona hits the problem', 'The price each persona is willing to pay', 'The tech stack the engineers will use'], a: 1, w: 'It is the setting of the problem.' },
    ],
  },
  {
    id: 'm5',
    title: 'Market, competition and the business case',
    summary: 'Size the opportunity, study competitors, and get leadership to say yes.',
    lessons: [
      {
        id: 'm5l1',
        title: 'Segmenting and sizing a market',
        mins: 5,
        html: `
<p>Leadership will ask one question before funding anything: <em>is it big enough?</em> You answer it with segmentation and market sizing.</p>
<h3>Segment by problem</h3>
<p>Classic segmentation splits people by age, city or company size. More useful for product work: split by <strong>problem</strong>. Clinics with a no-show problem behave alike whether they are in Pune or Patna. Then add the practical filters: who can you reach, who can pay, who buys the same way.</p>
<h3>Size it bottom-up</h3>
<p>Top-down numbers ("India's healthcare IT market is $X billion") impress nobody who has to sign a cheque. Build from the ground up:</p>
<div class="note"><b>Market potential</b>Number of buyers who have the problem × share you can realistically win (the share you can reach × the share of those who buy) × annual price = yearly revenue potential.</div>
<ul>
<li><b>TAM (total addressable market):</b> everyone who has the problem × annual price.</li>
<li><b>SAM (serviceable available market):</b> the part of TAM your product and channels can actually reach.</li>
<li><b>SOM (serviceable obtainable market):</b> the share of SAM you can realistically win in the next few years. This is the number to plan with.</li>
</ul>
<p>Example: 40,000 clinics × ₹12,000 a year is a TAM of ₹48 crore. If you can reach 30% of them, SAM is ₹14.4 crore. If 1 in 10 of those buy, SOM is 1,200 clinics, or ₹1.44 crore a year.</p>
<h3>Pick a target segment</h3>
<p>Choose the segment with the best mix of size, urgency, willingness to pay and access. Then focus. A product that tries to serve every segment at once usually serves none of them well. You can expand once you lead the first one.</p>
<div class="case"><b>ClinicEase</b>Start segment: single-doctor clinics in Maharashtra's top 10 cities. Interviews suggest most face no-shows. Try the calculator below with your own estimates.</div>
<ul class="key"><li>Segment by shared problem first.</li><li>Size bottom-up: buyers × realistic share × price.</li><li>Win one segment before chasing the next.</li></ul>`,
        exercise: { type: 'calc', id: 'potential', prompt: 'Estimate ClinicEase’s market potential. Change the numbers and watch the result.' },
      },
      {
        id: 'm5l2',
        title: 'Competitors, SWOT and win/loss',
        mins: 5,
        html: `
<p>Competitors are not only other apps. For ClinicEase, the biggest competitor is the paper register plus a phone, because that is what most clinics use today. Always include "doing nothing" and "a workaround" in your competitor list.</p>
<h3>Competitive analysis</h3>
<p>For each competitor, note: who they target, which problems they solve, price, strengths, weaknesses, and what customers say about them (reviews are gold). Avoid copying a competitor's feature just because they have it. You do not know if their customers use it. More than one company has spent months copying a market leader's feature, only to learn from a hire from that leader that almost nobody used it.</p>
<h3>SWOT, used properly</h3>
<p>A SWOT lists internal <b>Strengths</b> and <b>Weaknesses</b>, and external <b>Opportunities</b> and <b>Threats</b>. Its real value comes from combining them into strategies:</p>
<ul>
<li><b>S + O (offensive):</b> use a strength to grab an opportunity</li>
<li><b>S + T (defensive):</b> use a strength to defend against a threat</li>
<li><b>W + O (catch-up):</b> fix a weakness so you can take an opportunity</li>
<li><b>W + T (damage limitation):</b> limit exposure where you are weak and threatened</li>
</ul>
<p>This combined grid is often called a TOWS matrix, after Heinz Weihrich's 1982 paper. Example: ClinicEase's Marathi and Hindi interface (strength) plus an association offering to promote useful tools (opportunity) gives an offensive strategy: launch through the association with regional-language demos.</p>
<h3>Win/loss analysis</h3>
<p>Why did you win or lose a deal? Ask sales and you will usually hear "our price was too high" for losses and "great selling" for wins. Neither helps. The PM should interview evaluating customers directly once the decision is final: what problem they were solving, which options they considered, what decided it, which materials helped. Start with won deals, because sales will share those contacts more willingly.</p>
<ul class="key"><li>"Doing nothing" is often your toughest competitor.</li><li>Turn SWOT into strategies by combining quadrants.</li><li>Win/loss interviews are PM work, done after the decision.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Place each ClinicEase fact in the right SWOT box.',
          buckets: ['Strength', 'Weakness', 'Opportunity', 'Threat'],
          items: [
            ['Founder has 8 years in hospital IT', 0],
            ['Only two engineers on the team', 1],
            ['Government push for digital health records (ABDM)', 2],
            ['A well-funded rival offers a free basic plan', 3],
            ['Interface already supports Marathi and Hindi', 0],
            ['WhatsApp Business API costs are rising', 3, 'An external factor that hurts you.'],
            ['No payments feature yet', 1],
            ['Clinic owners’ association offers to promote useful tools', 2],
          ],
        },
      },
      {
        id: 'm5l3',
        title: 'Positioning and the business case',
        mins: 5,
        html: `
<h3>The market message</h3>
<p>Positioning is the one idea you want buyers to remember. It should state the problem you solve, for whom, and why you are the better choice, in their words, not yours.</p>
<div class="note"><b>Positioning template</b> (adapted from Geoffrey Moore's <i>Crossing the Chasm</i>) For [target persona] who [problem], [product] is a [category] that [key benefit]. Unlike [main alternative], we [key difference].</div>
<div class="case"><b>ClinicEase</b>For small clinics that lose money to no-shows, ClinicEase is an appointment assistant that confirms every visit on WhatsApp automatically. Unlike phone calls and a paper register, it frees up two hours of reception time a day, and in a two-week test at five clinics no-shows fell by 40%.</div>
<p>Notice: benefit first, numbers where possible, a clear alternative, no feature list.</p>
<h3>The business case</h3>
<p>Leadership and investors need a decision, not a data dump. A good business case pulls together everything from your strategic work:</p>
<ol>
<li><b>Summary and the ask:</b> what you want approved, and the money and time needed</li>
<li><b>Problem and evidence:</b> interviews, survey numbers, quotes</li>
<li><b>Target segment and market potential</b></li>
<li><b>Competition and positioning</b></li>
<li><b>Strategy:</b> product, pricing, channels, communication</li>
<li><b>Financials:</b> costs, revenue forecast, break-even</li>
<li><b>Risks and how you will reduce them</b></li>
</ol>
<p>Many companies approve products in stages separated by decision points called gates (Robert Cooper's Stage-Gate model is the best known): idea → business case → build → launch. Each gate asks "do we still believe this?" Treat the business case as a living document. Update it as new market facts arrive instead of writing it once and filing it.</p>
<div class="apply"><b>Try it at work</b><ol><li>Estimate your market bottom-up: buyers with the problem × share you can realistically win × price per year.</li><li>Do a one-page SWOT for your product, then combine one strength with one opportunity into a strategy.</li><li>Write a one-line positioning statement that leads with the buyer's problem.</li></ol></div>
<ul class="key"><li>Positioning is problem + persona + difference, in the buyer's language.</li><li>A business case ends in a clear decision request.</li><li>Keep it alive. Update it as facts change.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Judge the message.',
          questions: [
            { q: 'Which is the stronger launch headline for ClinicEase?', o: ['ClinicEase 2.0 released with new cloud architecture and WebRTC support', 'Stop losing ₹4,000 a day to no-shows: ClinicEase confirms every appointment on WhatsApp', 'The most advanced clinic platform ever built', 'ClinicEase: innovation in healthcare'], a: 1, w: 'It leads with the buyer’s problem and a concrete benefit. The others talk about the product or say nothing.' },
            { q: 'What should open a business case for leadership?', o: ['A history of the company', 'A summary of the decision you need and what it will cost', 'The full interview transcripts', 'The technical architecture'], a: 1, w: 'Decision-makers need the ask first. Evidence follows.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Bottom-up market potential is calculated as…', o: ['Industry report total for India × an assumed 1% share', 'Buyers with the problem × winnable share × annual price', 'Number of competitors in the segment × their average revenue', 'Monthly website visitors × 10 × your average annual price'], a: 1, w: 'Build from real buyers and a real price.' },
      { q: 'For most small clinics, ClinicEase’s biggest competitor is…', o: ['A large hospital management system', 'The paper register and phone', 'Excel spreadsheets on the reception PC', 'There is no competition yet'], a: 1, w: 'The current workaround is the alternative to beat.' },
      { q: 'Who should run win/loss interviews?', o: ['The salesperson, while the deal is open', 'The product manager, after the decision is final', 'The CEO, at the quarterly business review', 'An intern, using an online survey of all leads'], a: 1, w: 'PM gets more honest answers and turns them into product and messaging fixes.' },
      { q: 'A good positioning statement leads with…', o: ['The technology and architecture behind it', 'The buyer’s problem and the benefit', 'The founding story and the team behind it', 'The full list of features'], a: 1, w: 'Buyers care about their problem first.' },
    ],
  },
  {
    id: 'm6',
    title: 'Requirements and prioritisation',
    summary: 'Write requirements engineers understand, and rank them with facts instead of volume.',
    lessons: [
      {
        id: 'm6l1',
        title: 'From problem to requirement',
        mins: 5,
        html: `
<p>A requirement hands a market problem to the people who will solve it. The best format is a short <strong>story card</strong>: persona, problem, scenario and frequency, under a title written as a question.</p>
<div class="case"><b>Story card</b><b>Title:</b> How can Priya confirm tomorrow's patients without phoning each one?<br><b>Persona:</b> Priya, front-desk receptionist (normal user)<br><b>Problem:</b> She spends about 2 hours each morning phoning patients, and 1 in 5 still does not come.<br><b>Scenario:</b> Morning OPD, constant interruptions, paper register, personal phone.<br><b>Frequency:</b> Every working day, for 30 to 40 patients.<br><b>Evidence:</b> 9 of 10 interviews (links attached)</div>
<p>A title written as a question tells everyone what the story is about. Frequency matters more than it seems. Things people do often belong one click away, like Reply in your email app. Things done once, like first-time setup, can sit behind a guided wizard.</p>
<h3>Agile user stories</h3>
<p>Many teams use the format "As a [persona], I want [capability], so that [benefit]." It is the same idea in one line. Add acceptance criteria (Module 7) and you have something engineers can plan.</p>
<h3>Kill vague words</h3>
<p>Words like <i>fast, simple, user-friendly, scalable, flexible, optimal, as soon as possible</i> mean something different to every reader. A car at 200 km/h is fast to you and slow to a Formula 1 driver. Replace them with:</p>
<ul>
<li><b>Numbers:</b> "fast" → "list loads in under 1 second on a 4G phone"; "scalable" → "handles 500 appointments a day per clinic"</li>
<li><b>Comparisons:</b> "simple" → "as easy as sending a WhatsApp message"</li>
</ul>
<p>Also note any context engineers need: laws (for example India's Digital Personal Data Protection Act, 2023, which governs how patients' phone numbers and health details may be used, and medical records rules), standards, languages, integrations. Explain edge cases. But first ask: would the persona really do this?</p>
<div class="note"><b>Keep the chain</b>Link each requirement to its interviews, and each engineering ticket to its requirement. When someone is unsure, they can trace back to the source, and if needed, to the customer.</div>
<ul class="key"><li>Persona + problem + scenario + frequency, with a question as the title.</li><li>Replace vague words with numbers or comparisons.</li><li>Link requirements back to the evidence.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Make it precise.',
          questions: [
            { q: 'Which is the best rewrite of "The queue screen should update fast"?', o: ['The queue screen should update very fast', 'The queue screen should update within 2 seconds of the receptionist marking a patient done', 'The queue screen should be optimised', 'The queue screen should be real-time and scalable'], a: 1, w: 'A number makes it testable and removes the guesswork.' },
            { q: 'Where does a once-a-year task like "set clinic holidays" belong?', o: ['A big button on the home screen', 'A guided flow in settings', 'Nowhere, drop it', 'A pop-up every morning'], a: 1, w: 'Frequency decides placement. Rare tasks go behind a guided flow.' },
          ],
        },
      },
      {
        id: 'm6l2',
        title: 'Prioritising with market facts',
        mins: 5,
        html: `
<p>Every product has more requests than capacity: from sales, support, management, partners and engineering. Without a fair method, prioritisation becomes a contest of who shouts loudest, and meetings drag on for weeks.</p>
<h3>Step 1: count, but do not stop there</h3>
<p>The simplest fact is how often a problem was reported. But counting alone misleads. Imagine 30 existing customers asked for a different button colour, while 22 potential customers could not even set up the product. Pure counting puts the button first.</p>
<h3>Step 2: weight by customer type</h3>
<p>Weight each request by who reported it, because that predicts revenue:</p>
<table class="tbl"><thead><tr><th>Source</th><th>Weight</th><th>Why</th></tr></thead><tbody>
<tr><td>Contractual commitment</td><td>Overrides all</td><td>You are legally bound. Use rarely, or prioritisation stops being fact-based.</td></tr>
<tr><td>Evaluating customers</td><td>3</td><td>A buying criterion. Miss it and you lose the deal now.</td></tr>
<tr><td>Potential customers</td><td>2</td><td>They lose time or money today. Solve it and they buy.</td></tr>
<tr><td>Existing customers</td><td>1</td><td>Improvement. Valuable, but they have already paid.</td></tr>
<tr><td>Outside target segment / nice to have</td><td>0</td><td>Not your market.</td></tr></tbody></table>
<div class="note"><b>Priority</b>Number of reports × customer-type weight. Start with this simple formula. Add criteria such as effort or strategic fit only if you can score every item objectively.</div>
<p>These weights are a starting convention from the Open Product Management Workflow, not a law, and the scores are only as good as the reports behind them. Adjust them to your business and write the reason down. In a subscription product, existing customers can cancel any month, so a problem that drives churn deserves a higher weight than 1.</p>
<h3>Other methods you will hear about</h3>
<ul>
<li><b>RICE</b> (popularised by Intercom): Reach × Impact × Confidence ÷ Effort. Good when effort varies a lot.</li>
<li><b>MoSCoW</b> (Dai Clegg): Must, Should, Could, Won't have this time. Quick for scoping a release, but easy to game, because everything becomes a Must.</li>
<li><b>Kano</b> (Noriaki Kano): basic expectations, performance features, delighters. Good for understanding what customers take for granted versus what wows them.</li>
</ul>
<p>The method matters less than this: record every request, score them all the same way, and show the list. When sales asks why their feature is not in, you can show how many higher-scoring problems are ahead of it.</p>
<ul class="key"><li>Count reports, then weight by customer type.</li><li>Keep contractual overrides rare.</li><li>A visible, consistent method ends shouting matches.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Rank ClinicEase’s backlog from highest to lowest priority using reports × customer-type weight (evaluating 3, potential 2, existing 1, nice-to-have 0).',
          scoreLabel: 'Priority',
          formula: 'reports × weight',
          items: [
            { label: 'WhatsApp appointment confirmations', meta: '18 reports · potential customers (×2)', score: 36 },
            { label: 'GST-compliant invoices', meta: '10 reports · evaluating customers (×3)', score: 30 },
            { label: 'Export reports to Excel', meta: '22 reports · existing customers (×1)', score: 22 },
            { label: 'Dark mode', meta: '30 reports · nice to have (×0)', score: 0 },
          ],
        },
      },
      {
        id: 'm6l3',
        title: 'Work packages and roadmaps',
        mins: 5,
        html: `
<p>Even a perfectly ranked list causes trouble if engineers simply work top to bottom until the deadline. Two things go wrong:</p>
<ol>
<li><b>Dependencies are ignored.</b> Item 3 may be useless without item 9.</li>
<li><b>The list gets cut at the deadline.</b> You ship 75% of the features, and none of the problems is fully solved.</li>
</ol>
<p>A common horror story: two days before launch, the team discovers a core connection does not work. "Ship now, fix later" is tempting, but customers and reviewers judge the launch, and you only get one.</p>
<h3>Work packages</h3>
<p>Group requirements into <strong>work packages</strong>. Each package solves one problem for one persona <em>completely</em>. Group by persona, by dependencies, or by stage of use (setup, daily use, reporting). Add up the priorities inside each package to rank the packages.</p>
<div class="case"><b>ClinicEase</b>"Choose which patients get reminders" and "connect the clinic's WhatsApp number" are useless apart. Together they form the <b>Reminder setup</b> package. If a package is too big for one cycle, split it into smaller packages that each still deliver something complete: first "confirm tomorrow's visits", later "reschedule by reply".</div>
<p>Only announce a solution to the market when its package is 100% done. Unfinished packages go back into the pool and compete with new problems in the next cycle.</p>
<h3>Roadmaps</h3>
<p>A roadmap shows which problems you plan to solve, in what order. Use horizons rather than promised dates far out: <b>Now</b> (committed), <b>Next</b> (likely), <b>Later</b> (exploring). Show problems and outcomes ("clinics stop losing slots to no-shows"), not just feature names. Then sales can speak to the value and you keep room to change the solution.</p>
<div class="apply"><b>Try it at work</b><ol><li>Rewrite three vague requirements from your work into measurable ones.</li><li>Score five backlog items with reports × customer-type weight and compare the order with your current plan.</li><li>Group the top items into one work package that fully solves a problem.</li></ol></div>
<ul class="key"><li>Rank packages, not loose features.</li><li>Each package fully solves one problem.</li><li>Roadmaps show problems in Now, Next, Later, not firm far-off dates.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Apply work packages.',
          questions: [
            { q: 'A week before launch, "send reminders" is done but "connect WhatsApp number" is not. What is the right call?', o: ['Launch and announce reminders anyway', 'Treat them as one package: delay that package or the launch, and tell stakeholders now', 'Quietly remove the WhatsApp step', 'Blame engineering'], a: 1, w: 'Neither works alone. Ship complete packages and flag the delay early.' },
            { q: 'Which roadmap item is best for a "Later" column?', o: ['Release 4.2.1 on 14 March next year', 'Explore: help multi-doctor clinics balance appointments across doctors', 'Fix login bug today', 'Refactor database'], a: 1, w: 'Later items are problems you are exploring, not dated commitments.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which word should be replaced in a requirement?', o: ['"within 2 seconds"', '"user-friendly"', '"for Priya"', '"every working day"'], a: 1, w: 'Vague adjectives mean different things to different people.' },
      { q: 'Using reports × weight (evaluating 3, potential 2, existing 1), which scores highest?', o: ['20 reports from existing paying customers', '8 reports from evaluating customers', '9 reports from potential customers', '40 reports from outside the target segment'], a: 1, w: '8 × 3 = 24 beats 20 × 1 = 20, 9 × 2 = 18 and 40 × 0 = 0.' },
      { q: 'What defines a good work package?', o: ['All the tasks that one engineer can finish in a single sprint', 'Requirements that together fully solve one problem for a persona', 'Everything that is due for delivery before the end of this month', 'The top 10 items on the ranked list, whatever their dependencies'], a: 1, w: 'Complete problem-solving is the point.' },
      { q: 'A roadmap’s "Later" column should contain…', o: ['Firm release dates for each feature', 'Problems being explored', 'Bug fixes not yet scheduled', 'Nothing until Now is finished'], a: 1, w: 'Keep flexibility for the distant future.' },
    ],
  },
];
