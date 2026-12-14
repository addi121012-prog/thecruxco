import type { Module } from '../types';

export const PART1: Module[] = [
  {
    id: 'm1',
    title: 'What a product manager really does',
    summary: 'The role, its three areas, and how PMs lead teams they do not manage.',
    lessons: [
      {
        id: 'm1l1',
        title: 'The job in one sentence',
        mins: 5,
        html: `
<p>Ask ten companies what a product manager does and you will get ten answers. Some PMs write specs all day, some run sprint meetings, some make sales decks. That confusion is the first thing to clear up, because a PM who does not know their job ends up doing everyone else's.</p>
<p>Here is the one sentence to remember: <strong>a product manager makes sure the company builds something people want to buy, and that it reaches them.</strong> Everything else is detail.</p>
<h3>Where the role came from</h3>
<p>The role took shape at Procter &amp; Gamble. In 1931 a young manager, Neil McElroy, was frustrated that P&amp;G's Camay soap was losing out, partly to P&amp;G's own Ivory, because nobody owned it end to end. His famous memo proposed one "brand man" per product, responsible for understanding the market and coordinating everything the product needed. It worked so well that every P&amp;G brand got such an owner, and the idea spread to the tech industry decades later.</p>
<h3>The four core responsibilities</h3>
<ol>
<li><strong>Be the company's market expert.</strong> Know the customers, their problems, the competitors and the numbers better than anyone else in the building.</li>
<li><strong>Turn market facts into prioritised requirements.</strong> Tell engineering which problems to solve, for whom, and in what order.</li>
<li><strong>Give marketing and sales the right message.</strong> Explain which problem the product solves and why it is better, in the customer's language.</li>
<li><strong>Lead the product teams and own the outcome.</strong> When something blocks success, the PM is the one who brings people together to fix it.</li>
</ol>
<div class="note"><b>The real goal</b>Know the customer so well that the product fits them and almost sells itself. When a product fits, sales cycles get shorter, support tickets drop and marketing spends less to get the same result.</div>
<h3>Why it matters to the business</h3>
<p>Research on market orientation, notably by John Narver and Stanley Slater (1990) and by George S. Day, links a strong focus on customers and competitors to higher profitability. There is a practical benefit too: when decisions rest on customer evidence rather than opinion, arguments end sooner.</p>
<div class="case"><b>Running case: ClinicEase</b>Throughout this course you will follow ClinicEase, a Pune start-up building appointment and queue software for small clinics. You are its first product manager. The founders have ideas, sales has requests, and the engineers are waiting to be told what to build. Your job is to bring market facts into that room.</div>
<ul class="key"><li>A PM owns the question "will people want and buy this?"</li><li>Four duties: market expert, requirements, market message, team leadership.</li><li>Market facts end arguments faster than opinions do.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which of the four core responsibilities is this ClinicEase task?',
          buckets: ['Market expert', 'Prioritised requirements', 'Market message', 'Lead and own the outcome'],
          items: [
            ['Interview eight clinic receptionists about how they handle no-shows', 0, 'Building first-hand knowledge of customers and their problems.'],
            ['Tell engineering that SMS reminders come before online payments, and why', 1, 'Turning market facts into an ordered list of what to build.'],
            ['Write the one-line pitch the sales team uses: "Cut no-shows without extra calls"', 2, 'Giving sales and marketing the message in the customer’s language.'],
            ['Get sales, support and engineering in a room to fix a launch blocker', 3, 'Bringing people together when something blocks success.'],
          ],
        },
      },
      {
        id: 'm1l2',
        title: 'Strategy, build, launch: the three areas of the job',
        mins: 5,
        html: `
<p>Product management work falls into three areas. Seeing them separately helps you notice which one you are neglecting, and in most companies one of them is badly neglected.</p>
<table class="tbl"><thead><tr><th>Area</th><th>Core question</th><th>Typical work</th></tr></thead><tbody>
<tr><td><b>Strategic</b></td><td>What problem, for whom, and is it worth it?</td><td>Interviews, problem discovery, market sizing, competitor analysis, business case, strategy</td></tr>
<tr><td><b>Technical</b></td><td>What exactly do we build first?</td><td>Personas and scenarios for engineers, requirements, prioritisation, estimates, reviews, release approval</td></tr>
<tr><td><b>Go-to-market</b></td><td>How do the right people hear about it and buy?</td><td>Launch plan, messaging, channels, sales material, pricing communication, success tracking</td></tr></tbody></table>
<p>The areas run left to right. Strategy feeds the technical work, and both feed the launch. The better the strategic work, the easier everything after it becomes. Skip it and you get endless debates about features, because nobody has facts to settle them.</p>
<h3>Titles you will meet</h3>
<ul>
<li><b>Product manager (strategic PM):</b> owns the market, the business case and usually the launch.</li>
<li><b>Product owner or technical PM:</b> the bridge to engineering. Writes and prioritises requirements, accepts what gets built. In Scrum this accountability is called the "product owner", who is responsible for the backlog and for maximising the value the team delivers.</li>
<li><b>Product marketing manager:</b> owns the go-to-market. Where this role exists, the PM listens to the market and product marketing speaks to it.</li>
<li><b>Project manager:</b> owns the delivery plan, schedule and resources inside engineering. Not the same as a product manager.</li>
</ul>
<div class="note"><b>A practical split</b>One person can usually handle strategy and go-to-market together, because the market knowledge flows straight into the launch. The technical side is time-hungry enough to need its own person once a product grows. When one PM does all three, strategy is almost always what gets dropped.</div>
<div class="case"><b>ClinicEase</b>Right now you are the only PM, so you cover all three areas. Your plan: protect two days a week for interviews and analysis, so the sprint work does not swallow the strategy.</div>
<ul class="key"><li>Three areas: strategic, technical, go-to-market.</li><li>Strategy first. It makes the other two faster.</li><li>Product owner, product marketing and project manager are related but different roles.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which area of product management does each task belong to?',
          buckets: ['Strategic', 'Technical', 'Go-to-market'],
          items: [
            ['Interview six clinic owners about how they handle no-shows', 0, 'Discovery with customers is strategic work.'],
            ['Estimate the number of small clinics in Maharashtra that could buy', 0, 'Market sizing feeds the business case.'],
            ['Write acceptance criteria for the SMS reminder feature', 1, 'Defining what engineering builds is technical work.'],
            ['Decide whether queue display or online payments ships first', 1, 'Prioritising the backlog is technical PM work.'],
            ['Prepare a one-page sales sheet for clinic visits', 2, 'Sales material is part of the launch.'],
            ['Plan the launch webinar with a doctors’ association', 2, 'Reaching buyers is go-to-market.'],
          ],
        },
      },
      {
        id: 'm1l3',
        title: 'Leading people who do not report to you',
        mins: 5,
        html: `
<p>Here is the awkward truth of the job: a PM is responsible for the product's success but manages almost nobody. Engineers report to engineering, sellers to sales, designers to design. So how do you lead?</p>
<p>You lead <strong>virtual teams</strong>. Experienced PMs say they do not manage products, they <em>form, inform and guide</em> teams. Two teams matter most:</p>
<ul>
<li><b>Technical product team:</b> technical PM or product owner, engineering or project lead, architect, designer, QA.</li>
<li><b>Go-to-market team:</b> marketing, sales, website, customer support, operations.</li>
</ul>
<p>Both teams are convened by the PM, meet regularly while the product is in that phase, and work towards goals they review together.</p>
<h3>Your currency is information</h3>
<p>Without formal authority, your influence comes from knowing things others need: what customers said, which problem is most common, what the competitor just launched, what the numbers show. Share it generously. Engineers who understand the customer's problem make better decisions without asking you, and sellers who know the evidence trust your priorities.</p>
<h3>Where PM sits in the organisation</h3>
<table class="tbl"><thead><tr><th>PM reports into</th><th>Upside</th><th>Common problem</th></tr></thead><tbody>
<tr><td>Sales</td><td>Close to customers</td><td>Short-term deals beat strategy. Lots of one-off custom features.</td></tr>
<tr><td>Engineering</td><td>Deep product knowledge</td><td>Solutions designed without market facts. Very technical messaging.</td></tr>
<tr><td>Marketing</td><td>Strong communication</td><td>Campaign dates beat product decisions. Little technical depth.</td></tr>
<tr><td>Leadership (CEO or business head)</td><td>Neutral, full view, own budget</td><td>Must earn acceptance from other teams</td></tr></tbody></table>
<p>Reporting to leadership usually works best, because PM needs to stay neutral between departments.</p>
<div class="note"><b>Fire prevention, not firefighting</b>Many PMs feel like a fire brigade. Real fire services spend most of their time on prevention. For a PM, prevention means strategic work: interviews, analysis, clear priorities. Do more of it and fewer fires start.</div>
<div class="apply"><b>Try it at work</b><ol><li>Pick a product you use or work on. Write one sentence on who it is for and what problem it solves.</li><li>List last week's product work under strategic, technical and go-to-market. Which column is nearly empty?</li><li>Block two hours next week for the neglected area.</li></ol><em>No product at work? Use an app you use daily, such as a food-delivery or payments app.</em></div>
<ul class="key"><li>Lead through virtual teams, not reporting lines.</li><li>Information is your authority. Share it widely.</li><li>A neutral position, ideally under leadership, protects good decisions.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'How would you handle these?',
          questions: [
            { q: 'The ClinicEase lead engineer keeps asking you to "just tell us exactly what to build". What helps most in the long run?', o: ['Write a 40-page specification', 'Share the interview findings and the problem behind each request, then agree the solution together', 'Ask the founder to order them to follow your list', 'Let them decide everything without you'], a: 1, w: 'When engineers understand the problem and the person, they make good calls on their own and ask fewer questions.' },
            { q: 'Sales wants PM to move into the sales team "to be closer to customers". What is the main risk?', o: ['PM gets too much budget', 'Short-term deals and one-off customer requests take over the roadmap', 'Engineers will stop talking to PM', 'There is no risk'], a: 1, w: 'Under sales, the next deal tends to win over the long-term strategy.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which is the best one-line description of a product manager’s job?', o: ['Manage the engineering team’s schedule, staffing and daily delivery', 'Ensure the company builds what people will buy, and that it reaches them', 'Write the marketing content and sales material for every launch', 'Approve every design and technical decision before engineering starts work'], a: 1, w: 'Everything a PM does serves that one outcome.' },
      { q: 'Which task is strategic PM work?', o: ['Writing acceptance criteria for the next sprint', 'Sizing the market for a new segment', 'Running the launch webinar for clinic owners', 'Updating the sprint board after the stand-up'], a: 1, w: 'Market sizing feeds the business case.' },
      { q: 'How is a project manager different from a product manager?', o: ['They are the same role, just with different job titles in different companies', 'Project manager owns schedule and resources; product manager owns what and why', 'The product manager owns schedule and resources; the project manager owns pricing', 'The product manager reports to the project manager on all delivery decisions'], a: 1, w: 'Product = what and why. Project = how and when.' },
      { q: 'When one PM handles all three areas, which part is most often neglected?', o: ['Sprint meetings and day-to-day backlog upkeep', 'Strategic work such as interviews and analysis', 'Bug triage and fixing priorities with engineering', 'Release notes and the changelog for each version'], a: 1, w: 'Day-to-day delivery crowds out strategy unless you protect time for it.' },
    ],
  },
  {
    id: 'm2',
    title: 'Knowing your customers',
    summary: 'Three customer types, the over-engineering trap, and which problems are worth solving.',
    lessons: [
      {
        id: 'm2l1',
        title: 'Three kinds of customers',
        mins: 5,
        html: `
<p>"The customer" sounds like one group. It is at least three, and each tells you something different and brings money at a different time.</p>
<table class="tbl"><thead><tr><th>Type</th><th>Who they are</th><th>Revenue timing</th><th>What you learn</th></tr></thead><tbody>
<tr><td><b>Existing customers</b></td><td>Their problem is already solved, by you or a competitor</td><td>Past and present revenue</td><td>How to improve the product, what to sell them next, why competitors' customers might switch</td></tr>
<tr><td><b>Evaluating customers</b></td><td>Know their problem and are comparing solutions right now</td><td>Revenue in the near future</td><td>Buying criteria, why they pick you or a rival, whether your price feels fair</td></tr>
<tr><td><b>Potential customers</b></td><td>Have the problem, but nobody has solved it for them, or they do not know a solution exists</td><td>Revenue in the distant future</td><td>The problems your next product should solve</td></tr></tbody></table>
<p>Potential customers are usually the largest group, and the least heard. Sales talks to evaluating and existing customers. Support talks to existing customers. Nobody in the company talks to potential customers unless the PM does.</p>
<div class="note"><b>Rule of thumb</b>If you want to shape the company's future, talk to potential customers. If you want to know why deals are won or lost, talk to evaluating customers. If you want to grow revenue from your base, talk to existing customers.</div>
<p>Winning a competitor's customer has a cost. Switching often means migrating data, retraining staff or breaking a contract, and you may have to pay for that. Software vendors offering free data migration from a rival's system are a familiar example. Always ask whether that money is better spent reaching potential customers.</p>
<div class="case"><b>ClinicEase</b>Existing: 40 clinics using your pilot. Evaluating: 12 clinics that took a demo last month. Potential: thousands of single-doctor clinics in Pune that still use a paper register and a phone.</div>
<ul class="key"><li>Existing, evaluating and potential customers each answer different questions.</li><li>Potential customers are your future revenue and are rarely heard.</li><li>Switching customers costs money. Weigh it against new demand.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which customer type is each person at ClinicEase?',
          buckets: ['Existing', 'Evaluating', 'Potential'],
          items: [
            ['A clinic on your pilot asking for a Marathi interface', 0],
            ['A dentist who took a demo and is also trying a competitor', 1],
            ['A paediatrician who manages queues on paper and has never searched for software', 2],
            ['A clinic that uses a rival app and complains about its reports', 0, 'Their problem is solved, just by a competitor.'],
            ['A hospital admin requesting a quote after a webinar', 1],
            ['A physiotherapist who loses 5 hours a week to phone bookings and does not know apps exist', 2],
          ],
        },
      },
      {
        id: 'm2l2',
        title: 'The over-engineering trap',
        mins: 4,
        html: `
<p>Most of the feedback a company collects comes from existing customers. They call support, they talk to their account manager, they attend your events. It feels like listening to the market. It is actually listening to one corner of it.</p>
<p>When existing customers dominate your input, the product fills up with features for people who have already paid. A few demanding accounts shape the roadmap, each feature costs a lot to build, and new customers see a product that is more complex but no more useful to them. This is <strong>over-engineering</strong>.</p>
<h3>Balance your sources</h3>
<ul>
<li>Track who you have spoken to in a simple grid: customer type by segment (for example, single-doctor clinics, multi-doctor clinics, diagnostic centres).</li>
<li>Aim for a rough balance across existing, evaluating and potential customers.</li>
<li>Treat requests from sales and support as input into the same funnel, not as orders.</li>
</ul>
<h3>Where to find each type</h3>
<ul>
<li><b>Potential:</b> trade fairs, professional associations, community groups, LinkedIn, friends and family who fit the profile, anywhere the problem lives.</li>
<li><b>Evaluating:</b> recent demos and trials in the CRM, inbound enquiries, people who just bought or just chose a competitor.</li>
<li><b>Existing:</b> support tickets, feedback forms, user groups, training sessions, renewal calls.</li>
</ul>
<div class="note"><b>Feedback channels are free research</b>When a customer takes the time to send feedback, call them back. Ask questions, do not sell, and thank them for criticism. They are already motivated to talk.</div>
<ul class="key"><li>Existing-customer feedback alone leads to over-engineering.</li><li>Keep a grid of who you have interviewed and fill the gaps.</li><li>Every request goes into one funnel to be judged by the same rules.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Balance your sources.',
          questions: [
            { q: 'All 12 of ClinicEase’s feature requests this quarter came from its three largest existing clinics. What is the main risk?', o: ['None: paying customers know best', 'Over-engineering: the product fills with features for a few accounts while new customers see no extra value', 'The engineers will be bored', 'Support costs will fall'], a: 1, w: 'Existing customers are one corner of the market.' },
            { q: 'Your interview grid shows 9 existing customers, 1 evaluating and 0 potential. Where should your next interviews come from?', o: ['More existing customers, they are easiest to reach', 'Recent demos and trials (evaluating) and clinics still on paper registers (potential)', 'Only the sales team', 'Competitors’ staff'], a: 1, w: 'Fill the gaps in the grid.' },
          ],
        },
      },
      {
        id: 'm2l3',
        title: 'Problems worth solving',
        mins: 5,
        html: `
<p>Not every problem deserves a product. Before you invest, check three things:</p>
<ol>
<li><strong>Widespread:</strong> many people in your target market have it, not just one loud customer.</li>
<li><strong>Urgent:</strong> it hurts now, often enough that people already try to work around it.</li>
<li><strong>Worth paying for:</strong> it costs them time or money, and they would pay to make that stop.</li>
</ol>
<p>The best evidence of a real problem is a <strong>workaround</strong>. If people use spreadsheets, sticky notes, extra staff or late nights to cope, the problem is real and they are already paying for it with effort.</p>
<h3>Make the cost concrete</h3>
<p>"Patients complain about waiting" is a complaint. "The receptionist spends about 2 hours a day on confirmation calls, and 1 in 5 booked patients still does not show up" is a problem you can price. If a clinic books 40 patients a day at ₹500 a visit, one in five not turning up means 8 no-shows and ₹4,000 lost every day. A ₹1,000-a-month tool suddenly looks cheap.</p>
<div class="note"><b>Ask what bothers people, not what they want</b>People are good at describing their pain and bad at designing solutions. The often-quoted line "if I had asked people what they wanted, they would have said faster horses" makes the point: listen for the problem and leave the solution to your team.</div>
<div class="case"><b>ClinicEase</b>Three candidate problems surfaced: no-shows, long waiting-room queues, and slow GST billing. No-shows came up in 9 of 10 interviews, cost real money every day, and clinics already pay staff to make reminder calls. That is your lead problem.</div>
<div class="apply"><b>Try it at work</b><ol><li>Name one existing, one evaluating and one potential customer for your product, real people if you can.</li><li>Write down three problems you believe they have, and mark which ones you have evidence for.</li><li>Find one workaround a customer already pays for in time or money.</li></ol></div>
<ul class="key"><li>Pursue problems that are widespread, urgent and worth paying for.</li><li>Workarounds prove a problem exists.</li><li>Put a time or money cost on every problem.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pick the problem worth pursuing.',
          questions: [
            { q: 'Which ClinicEase problem should come first?', o: ['One large hospital wants a custom dashboard colour scheme', 'Most small clinics lose 15 to 20% of booked slots to no-shows and pay staff to make reminder calls', 'A doctor thinks voice commands would be cool', 'A competitor added a dark mode'], a: 1, w: 'Widespread, urgent, already costing money, with a paid workaround. That is the strongest case.' },
            { q: 'What is the strongest sign that a problem is real?', o: ['People say it would be nice to have', 'People already spend time or money on a workaround', 'A competitor mentions it on their website', 'The founder is passionate about it'], a: 1, w: 'A workaround shows people are already paying, in effort or money.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which customer type is the best source for your next product’s problems?', o: ['Existing customers', 'Evaluating customers', 'Potential customers', 'Internal sales staff'], a: 2, w: 'Potential customers have unsolved problems and represent future revenue.' },
      { q: 'Who is best placed to explain why you lost a deal?', o: ['The salesperson who ran the deal from start to finish', 'An evaluating customer who just chose a competitor', 'The CEO, who approved the final discount on the offer', 'A potential customer who has never looked at the product'], a: 1, w: 'The buyer knows the real reasons. Sellers tend to blame price or features.' },
      { q: 'Over-engineering happens mainly when…', o: ['You interview too many potential customers', 'Existing customers dominate your input', 'Engineers write the requirements themselves', 'You run surveys instead of interviews'], a: 1, w: 'A few existing customers end up shaping features that new buyers do not need.' },
      { q: 'Which three tests should a problem pass?', o: ['Cool, new, cheap', 'Widespread, urgent, worth paying for', 'Easy, fast, visible', 'Asked for by sales and support'], a: 1, w: 'Those three predict whether a solution will sell.' },
    ],
  },
  {
    id: 'm3',
    title: 'Customer interviews',
    summary: 'Plan, run and write up interviews that produce facts, then validate them at scale.',
    lessons: [
      {
        id: 'm3l1',
        title: 'Planning interviews',
        mins: 5,
        html: `
<p>The interview is the foundation of everything else in this course. Without it, every later decision rests on guesses, and guesses lead to long meetings.</p>
<h3>How many?</h3>
<p>Clear patterns usually appear after 6 to 10 well-chosen interviews per segment. Research backs this up: in a 2006 study, Greg Guest and colleagues found most themes had emerged within the first 12 interviews, and the basic ones by about six. Treat it as a starting point, not a rule: keep going while you are still hearing new things. Interviews tell you <em>what</em> the problems are. Surveys, later, tell you <em>how common</em> they are.</p>
<h3>Set it up well</h3>
<ul>
<li><b>Introduce yourself as a product manager doing research.</b> Say plainly: "I'm not selling anything. I want to understand how you handle X." People open up when they know there is no pitch coming.</li>
<li><b>Go without sales when you can.</b> A salesperson in the room turns research into a negotiation.</li>
<li><b>Go in pairs while you learn:</b> one asks, one takes notes. You can coach each other afterwards.</li>
<li><b>Prepare an open agenda,</b> a few themes rather than a rigid script.</li>
<li><b>Meet people where the problem happens.</b> Ten minutes watching a clinic front desk at 10 am teaches more than an hour on Zoom.</li>
</ul>
<div class="note"><b>Make it a habit</b>Put a number of interviews into your quarterly goals, for example 12 a quarter. It keeps discovery from being squeezed out, and it gives you a reason to ask for a travel budget.</div>
<div class="case"><b>ClinicEase plan</b>Segment: single-doctor clinics in Pune. Ten interviews: 4 potential (paper register), 3 evaluating (recent demos), 3 existing (pilot clinics). Two visits in person during morning OPD hours.</div>
<ul class="key"><li>6 to 10 interviews per segment reveal the patterns.</li><li>Present yourself as a researcher, not a seller.</li><li>Observe the problem where it happens when you can.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Plan the interviews.',
          questions: [
            { q: 'The head of sales offers to join your first clinic interviews "to help close a deal". What should you do?', o: ['Agree, it saves time', 'Politely go without sales, because a salesperson turns research into a negotiation', 'Let sales run the interview', 'Cancel the interviews'], a: 1, w: 'Research works when there is no pitch coming.' },
            { q: 'Which opening best sets up a research interview?', o: ['"Let me show you our new product."', '"I’m not selling anything. I want to understand how your clinic handles appointments today."', '"Would you buy an app for no-shows?"', '"Please fill in this 40-question survey."'], a: 1, w: 'Present yourself as a researcher, not a seller.' },
          ],
        },
      },
      {
        id: 'm3l2',
        title: 'Asking good questions',
        mins: 5,
        html: `
<p>The quality of your answers depends entirely on the quality of your questions. A few rules cover most mistakes:</p>
<ol>
<li><b>Ask open questions.</b> "Walk me through what happens when a patient doesn't turn up" gets a story. "Do no-shows bother you?" gets a yes.</li>
<li><b>Ask about real past events, not imagined futures.</b> "Tell me about the last time…" beats "Would you use…?". People are poor at predicting their own behaviour.</li>
<li><b>Dig deeper.</b> "Why is that?" "How did that start?" "What did you do next?"</li>
<li><b>Never lead.</b> "Don't you agree reminders would help?" tells them the answer you want.</li>
<li><b>One question at a time.</b> "Was booking easy and were the staff helpful?" cannot be answered honestly if one part is yes and the other no.</li>
<li><b>Ask for whole numbers, not percentages.</b> "How many hours a day go on calls?" is easier and more accurate than "What percentage of your day…?"</li>
<li><b>Do not pitch, advise or defend.</b> If they criticise your product or praise a competitor, write it down. It is real market opinion.</li>
</ol>
<h3>What you are trying to learn</h3>
<ul>
<li>What is annoying or time-consuming, and how often it happens</li>
<li>How they solve it today, and what that costs in time or money</li>
<li>Whether they would pay for a better solution</li>
<li>How they buy: who decides, who influences, what criteria each person has</li>
<li>What they know and think of you and your competitors</li>
</ul>
<div class="note"><b>Silence is a tool</b>After someone answers, wait three seconds before speaking. People often add the most useful detail to fill the pause.</div>
<ul class="key"><li>Open, past-focused, one at a time, never leading.</li><li>Numbers beat adjectives. Hours and rupees beat "a lot".</li><li>You are there to learn, not to sell or solve.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pick the better interview question each time.',
          questions: [
            { q: 'Which question gives you more useful information?', o: ['Would you use an app that sends reminders?', 'Tell me about the last time a patient missed an appointment. What happened?'], a: 1, w: 'A real past event shows the actual problem and the current workaround.' },
            { q: 'Which is better?', o: ['What percentage of your week goes on phone bookings?', 'Roughly how many hours a day does your receptionist spend on the phone with bookings?'], a: 1, w: 'Whole numbers are easier to estimate and more accurate.' },
            { q: 'Which avoids leading the answer?', o: ['How do you handle waiting-room crowding today?', 'Don’t you think a queue screen would reduce crowding?'], a: 0, w: 'The second question suggests the answer you want to hear.' },
            { q: 'Which can be answered honestly?', o: ['Is our app fast and easy to use?', 'How long does it take to book a patient with our app?'], a: 1, w: 'The first combines two questions and invites a vague yes.' },
          ],
        },
      },
      {
        id: 'm3l3',
        title: 'Notes, patterns and validation',
        mins: 5,
        html: `
<p>An interview you did not write down did not happen. Take rough notes during the conversation, then fill in a structured template within a few hours while it is fresh.</p>
<h3>A simple interview note template</h3>
<ul>
<li>Who: name, role, organisation, segment, customer type</li>
<li>Problem in their words, plus a short quote</li>
<li>When and how often it happens (the scenario)</li>
<li>Current workaround and its cost in time or money</li>
<li>Willingness to pay, and the budget owner</li>
<li>Buying process: who decides, who influences, criteria</li>
<li>What they think of us and competitors</li>
</ul>
<h3>From notes to patterns</h3>
<p>After a batch of interviews, list every problem mentioned and count how many interviews raised it. Group similar problems. The ones that come up again and again, across customer types, are your candidates.</p>
<h3>Validate at scale</h3>
<p>Interviews find problems. Surveys measure them. Once you know the problem, a short survey with <em>closed</em> questions ("In the last month, how many booked patients did not turn up?") tells you how widespread and urgent it is.</p>
<table class="tbl"><thead><tr><th>Method</th><th>Strength</th><th>Weakness</th></tr></thead><tbody>
<tr><td>In-person interview</td><td>Rich detail, follow-up questions, surprises</td><td>Few people</td></tr>
<tr><td>Phone survey</td><td>Many people, some follow-up</td><td>More setup, limited depth</td></tr>
<tr><td>Online poll</td><td>Many people, cheap</td><td>Rarely tells you why. You only learn what you thought to ask.</td></tr></tbody></table>
<div class="note"><b>Before any survey</b>Write down what you will do with each answer. If an answer would not change a decision, drop the question. Test the survey on two or three colleagues first.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write five open, past-focused interview questions about the problem you chose.</li><li>Run one 20-minute interview this week with a real user or someone who fits the customer profile.</li><li>Write the three most surprising things you heard, in their words.</li></ol><em>Friends and family count only if they truly have the problem. Avoid asking whether they would buy.</em></div>
<ul class="key"><li>Fill a structured note after every interview.</li><li>Count how often each problem appears.</li><li>Use interviews to discover and surveys to quantify.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Is this a job for interviews or for a survey?',
          buckets: ['Interview', 'Survey'],
          items: [
            ['Find out why clinics struggle with billing', 0, 'You do not know the problem yet, so you need open questions.'],
            ['Measure how many clinics in Pune have more than 5 no-shows a week', 1, 'A known question that needs numbers at scale.'],
            ['Understand how a hospital decides to buy software', 0],
            ['Check which of three known problems is most common', 1],
            ['Learn what a receptionist does in the first hour of OPD', 0],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'About how many good interviews per segment usually reveal the main patterns?', o: ['1 or 2 at most', '6 to 10', '100+', 'Only a survey can tell'], a: 1, w: 'Patterns appear quickly. Surveys then measure them.' },
      { q: 'Which question is best?', o: ['Would you buy this if we built it next month?', 'Tell me about the last time this happened', 'Don’t you hate it when this problem happens?', 'Is it fast and cheap enough for your clinic?'], a: 1, w: 'Real past events beat predictions and leading questions.' },
      { q: 'A clinic owner praises your competitor during an interview. You should…', o: ['Explain politely why your product is actually better', 'Listen and note it down as market opinion', 'End the interview and move on to the next clinic', 'Offer a discount to win them back from the competitor'], a: 1, w: 'It is real market data. Do not argue.' },
      { q: 'What is a survey best used for?', o: ['Discovering problems you do not know about yet', 'Measuring how common known problems are', 'Replacing interviews once you have enough users', 'Selling the product to the people who respond'], a: 1, w: 'Closed questions quantify what interviews uncovered.' },
    ],
  },
];
