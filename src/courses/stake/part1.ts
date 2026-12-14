import type { Module } from '../types';

// Stakeholder Management and Executive Communication. Modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 'k1',
    title: 'Map who matters',
    summary: 'Identifying stakeholders, the power-interest grid, the salience model, and the hidden influence network.',
    lessons: [
      {
        id: 'k1l1',
        title: 'Find every stakeholder, early',
        mins: 5,
        html: `
<p>Many projects and proposals fail not on the merits but because someone important was not consulted, felt ignored, or heard about it second-hand. Stakeholder management starts by finding everyone who can affect, or is affected by, your work.</p>
<h3>Questions that surface stakeholders</h3>
<ul>
<li>Who decides? Who approves the budget? Who can veto?</li>
<li>Whose work changes because of this?</li>
<li>Who controls something you need: data, people, systems, budget?</li>
<li>Who will be blamed if this goes wrong? Who gets credit if it goes right?</li>
<li>Who is usually consulted on things like this, formally or informally?</li>
</ul>
<h3>Pin down decision rights</h3>
<p>For each decision your work needs (budget, go-live, vendor choice), write down who holds which role. A common tool is a RACI chart: <b>Responsible</b> (does the work), <b>Accountable</b> (owns the outcome and makes the final call; exactly one person per decision), <b>Consulted</b> (gives input before the decision) and <b>Informed</b> (told after). If nobody, or two people, think they are Accountable, fix that before you ask for a yes. Variants such as DACI or RAPID use different letters for the same idea.</p>
<h3>Ask the network</h3>
<p>End every early conversation with: "Who else should I talk to about this?" The names that keep coming up are your real stakeholders.</p>
<div class="case"><b>Running case: Farah</b>Throughout this course you will follow Farah, a programme lead at a Chennai logistics company (a made-up company, built from real situations). She wants approval for ₹2.4 crore to roll out route-planning software across 14 warehouses. She has a strong business case, but last year a similar proposal from another team died in the leadership meeting. She needs to understand why.</div>
<ul class="key"><li>Find everyone who decides, approves, can veto, or is affected; name the one Accountable decider.</li><li>Ask who controls what you need, and who carries the risk.</li><li>Ask each person who else you should talk to.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Is this person a stakeholder in Farah’s proposal?',
          buckets: ['Yes, a stakeholder', 'Probably not'],
          items: [
            ['The CFO, who approves capital spending above ₹1 crore', 0, 'Decides on the budget.'],
            ['Warehouse supervisors whose daily routes will change', 0, 'Their work is directly affected.'],
            ['The IT security head, who must approve new cloud software', 0, 'Can effectively veto.'],
            ['A marketing intern working on a festive campaign', 1, 'Neither affects nor is affected by the rollout.'],
            ['The drivers’ union representative', 0, 'Drivers’ routes and shifts change.'],
          ],
        },
      },
      {
        id: 'k1l2',
        title: 'Power, interest and salience',
        mins: 5,
        html: `
<h3>The power-interest grid</h3>
<p>The power-interest grid grew out of Aubrey Mendelow's stakeholder-mapping work (a 1981 conference paper, often cited as 1991, which mapped stakeholder power against how fast their environment changes). It is one of the most widely used mapping tools. The quadrant labels below are common in project-management guides; other sources word them differently:</p>
<table class="tbl"><thead><tr><th></th><th>Low interest</th><th>High interest</th></tr></thead><tbody>
<tr><td><b>High power</b></td><td><b>Keep satisfied:</b> concise updates, consult on what affects them, no surprises</td><td><b>Manage closely:</b> involve in shaping the proposal and key decisions</td></tr>
<tr><td><b>Low power</b></td><td><b>Monitor:</b> light updates</td><td><b>Keep informed:</b> regular updates, listen, use their insight</td></tr></tbody></table>
<h3>The salience model</h3>
<p>Mitchell, Agle and Wood (1997) add nuance with three attributes: <b>power</b> (can they make it happen or stop it?), <b>legitimacy</b> (is their claim valid?) and <b>urgency</b> (does it need attention now?). Stakeholders with all three have the strongest claim on immediate attention. Salience changes over time: a group with an urgent, legitimate claim but little power today, such as a union whose members are affected, can gain power, for example through allies, regulators or collective action, and become a stakeholder you cannot ignore.</p>
<h3>Map attitude too</h3>
<p>Add each person's current stance: champion, supporter, neutral, sceptic or blocker. Then note where you need them to be. The gap is your engagement plan.</p>
<div class="case"><b>Farah</b>Farah maps the CFO as high power, low interest (keep satisfied), the COO as high power, high interest (manage closely), and the drivers' union as rising power because the change affects shift timings. Last year's proposal ignored the union and the COO heard objections second-hand. Farah plans to meet both first.</div>
<ul class="key"><li>Power-interest decides how closely to engage each stakeholder.</li><li>Salience adds legitimacy and urgency; it changes, and groups with valid claims can gain power.</li><li>Map current attitude and the attitude you need.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Where does each stakeholder sit on the grid?',
          buckets: ['Manage closely', 'Keep satisfied', 'Keep informed', 'Monitor'],
          items: [
            ['The COO, sponsor of the rollout, judged on delivery costs', 0, 'High power, high interest.'],
            ['The CFO: approves the money but has many other priorities', 1, 'High power, lower interest.'],
            ['Dispatch coordinators who will use the tool daily', 2, 'High interest, little formal power.'],
            ['The head of the corporate social media team', 3, 'Low power, low interest in this change.'],
          ],
        },
      },
      {
        id: 'k1l3',
        title: 'The informal network',
        mins: 4,
        html: `
<p>The organisation chart shows who reports to whom. It does not show who listens to whom. Decisions are often shaped before the formal meeting by trusted advisers, long-serving experts and informal leaders.</p>
<h3>Spot the influencers</h3>
<ul>
<li><b>Trusted advisers:</b> the person the CFO always checks numbers with.</li>
<li><b>Gatekeepers:</b> executive assistants and chiefs of staff who manage agendas and access.</li>
<li><b>Experts:</b> the operations veteran everyone asks before changing anything.</li>
<li><b>Connectors:</b> people with relationships across many teams who spread opinions fast.</li>
</ul>
<h3>Using it, respectfully</h3>
<p>Ask advisers for their honest view early; their concerns are likely to be the decision-maker's concerns. Treat gatekeepers as partners: they know the timing, mood and format their boss prefers. Never try to go around someone; it is noticed and resented.</p>
<div class="apply"><b>Try it at work</b><ol><li>Pick one piece of work you need approved in the next quarter.</li><li>List every stakeholder, place each on the power-interest grid and note their current and needed attitude.</li><li>Ask two people: “Who else should I talk to about this?” and add the names.</li></ol></div>
<ul class="key"><li>Influence often flows outside the org chart.</li><li>Find trusted advisers, gatekeepers, experts and connectors.</li><li>Engage them early and openly, never around them.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Work the network.',
          questions: [
            { q: 'Farah learns the CFO always asks the finance controller, Raghav, to review big proposals. What should she do?', o: ['Avoid Raghav so he can’t object', 'Meet Raghav early, walk through the numbers and ask for his concerns', 'Complain that Raghav is not a decision-maker', 'Send the proposal straight to the CFO'], a: 1, w: 'The adviser’s concerns are likely the decision-maker’s. Address them early.' },
            { q: 'The COO’s executive assistant says the COO prefers a one-page summary the day before any meeting. Best response?', o: ['Ignore it; the deck is ready', 'Thank her and send a one-page summary the day before', 'Ask the COO directly instead', 'Send a 30-page deck'], a: 1, w: 'Gatekeepers know what works. Treat them as partners.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'A high-power, high-interest stakeholder should be:', o: ['Monitored with light, occasional updates', 'Kept satisfied with brief updates', 'Managed closely and involved in key decisions', 'Kept informed through regular newsletters and reports'], a: 2, w: 'Involve them in shaping key decisions.' },
      { q: 'In the salience model, the three attributes are:', o: ['Power, interest and attitude', 'Power, legitimacy and urgency', 'Influence, interest and impact', 'Authority, budget and timing'], a: 1, w: 'Mitchell, Agle and Wood (1997).' },
      { q: 'In a RACI chart for the pilot go/no-go decision, which set-up is healthiest?', o: ['COO and CFO both Accountable, to share ownership of the call', 'COO Accountable; CFO and IT head Consulted; warehouses Informed', 'Everyone Consulted and Accountable, so that nobody feels left out', 'Farah Accountable because she prepared most of the proposal'], a: 1, w: 'Exactly one Accountable decider; input from those Consulted; others Informed. Doing the work makes Farah Responsible, not Accountable.' },
      { q: 'Why engage a decision-maker’s trusted adviser early?', o: ['So the adviser can approve it on the decision-maker’s behalf', 'Their concerns often mirror the decision-maker’s', 'So the decision-maker does not need to see the full proposal', 'Because advisers usually hold the budget for such proposals'], a: 1, w: 'Respectful early engagement, never going around.' },
    ],
  },
  {
    id: 'k2',
    title: 'Understand what each stakeholder needs',
    summary: 'Interests and concerns, communication preferences, building trust before you need it, and an engagement plan.',
    lessons: [
      {
        id: 'k2l1',
        title: 'What’s in it for them?',
        mins: 4,
        html: `
<p>Every stakeholder evaluates your proposal through their own goals and risks. Before you present, write down for each key person:</p>
<table class="tbl"><thead><tr><th>Question</th><th>CFO</th><th>COO</th><th>Warehouse heads</th></tr></thead><tbody>
<tr><td>What are they measured on?</td><td>Return on capital, cash</td><td>Cost per delivery, on-time rate</td><td>Daily dispatch targets, staff stability</td></tr>
<tr><td>What could they gain?</td><td>Payback in 20 months</td><td>8 to 12% lower fuel cost</td><td>Less manual route planning</td></tr>
<tr><td>What do they fear?</td><td>Overspend, unproven vendor</td><td>Disruption during festive peak</td><td>Blame if the tool fails on a busy day</td></tr>
<tr><td>What do they need to say yes?</td><td>Clear numbers, phased spend</td><td>A pilot outside peak season</td><td>Training and a fallback</td></tr></tbody></table>
<h3>Shape the proposal, not just the pitch</h3>
<p>Good stakeholder work changes the proposal itself. Phasing the spend, starting with a pilot, or adding a fallback can turn sceptics into supporters before anyone has seen a slide.</p>
<h3>Influence is an exchange</h3>
<p>Allan Cohen and David Bradford's <i>Influence Without Authority</i> (1990) treats influence as trade: find the "currencies" each person values (resources, recognition, less risk, less work, a good relationship) and offer them in return for support. The last row of the table is where you find those currencies.</p>
<ul class="key"><li>Know what each stakeholder is measured on, could gain and fears.</li><li>Find what they need in order to say yes.</li><li>Change the proposal to meet real concerns.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read their needs.',
          questions: [
            { q: 'The CFO’s main fear is a large upfront commitment to an unproven vendor. Which change to the proposal addresses it best?', o: ['A longer deck', 'Phase the spend: a ₹40 lakh pilot in two warehouses, with the rest approved only if pilot targets are met', 'A bigger discount request', 'Skip the CFO'], a: 1, w: 'Phasing turns a big bet into a series of smaller, evidence-based decisions.' },
            { q: 'Warehouse heads fear blame if the tool fails on a busy day. What helps most?', o: ['Telling them it won’t fail', 'Training, a manual fallback process and a go-live outside peak days', 'Making them sign a commitment', 'Excluding them from the pilot'], a: 1, w: 'Address the real risk they carry.' },
          ],
        },
      },
      {
        id: 'k2l2',
        title: 'Communicate in their style',
        mins: 4,
        html: `
<p>The same message lands differently depending on how it is delivered. Ask, or observe, how each stakeholder likes to receive information.</p>
<table class="tbl"><thead><tr><th>Preference</th><th>Adjust by</th></tr></thead><tbody>
<tr><td>Detail-oriented</td><td>Send data and an appendix in advance; expect probing questions</td></tr>
<tr><td>Big-picture</td><td>One page, the decision and the headline numbers; detail on request</td></tr>
<tr><td>Relationship-first</td><td>A conversation before any document</td></tr>
<tr><td>Fast decision-maker</td><td>Options and your recommendation, in a few lines</td></tr>
<tr><td>Written versus verbal</td><td>Match the channel: an email summary or a 10-minute call</td></tr></tbody></table>
<h3>Cadence</h3>
<p>Agree how often each key stakeholder hears from you, and stick to it. Predictable updates build confidence; long silences create anxiety and rumours.</p>
<div class="note"><b>Language and culture</b>In many Indian organisations, hierarchy and relationships matter a great deal. Senior stakeholders may expect to be consulted personally before anything is circulated, and may be reluctant to object in a group setting. One-to-one conversations before group meetings matter even more.</div>
<ul class="key"><li>Match format and channel to each stakeholder’s preference.</li><li>Agree and keep a communication cadence.</li><li>Consult senior people one-to-one before group settings.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'How should Farah adapt for each stakeholder?',
          buckets: ['Send detail in advance', 'One page and the decision', 'Talk first, document after'],
          items: [
            ['The finance controller, who checks every number', 0, 'Detail-oriented: give him the data early.'],
            ['The CEO, who decides fast and dislikes long decks', 1, 'Big-picture and quick.'],
            ['The long-serving operations head who values personal relationships', 2, 'Relationship-first.'],
          ],
        },
      },
      {
        id: 'k2l3',
        title: 'Build trust before you need it',
        mins: 4,
        html: `
<p>Trust is hard to build in the moment you need a favour. It accumulates through many small interactions beforehand.</p>
<h3>The trust equation</h3>
<p>David Maister, Charles Green and Robert Galford's <i>The Trusted Advisor</i> (2000) proposes that trust grows with <b>credibility</b> (you know your stuff), <b>reliability</b> (you do what you say) and <b>intimacy</b> (people feel safe sharing concerns with you), and shrinks with <b>self-orientation</b> (how much you seem focused on yourself rather than them).</p>
<h3>Everyday trust-builders</h3>
<ul>
<li>Keep small promises: send the note you said you would, on time.</li>
<li>Share useful information even when you don't need anything.</li>
<li>Flag problems early, including your own.</li>
<li>Keep confidences.</li>
<li>Give credit to their team in front of their bosses.</li>
</ul>
<div class="apply"><b>Try it at work</b><ol><li>For your three most important stakeholders, write what they are measured on, could gain, fear and need to say yes.</li><li>Change one thing in your proposal to meet a real concern.</li><li>Agree an update cadence and format with each of them.</li></ol></div>
<ul class="key"><li>Trust = credibility, reliability and intimacy, reduced by self-orientation.</li><li>Build it through small, consistent actions long before you need it.</li><li>Early bad news and shared credit build trust fastest.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Build trust.',
          questions: [
            { q: 'Which action builds the most trust with the COO over time?', o: ['Contacting her only when you need approval', 'Sharing a useful insight about delivery costs every few weeks, and keeping every small promise', 'Praising her in every email', 'Copying her on everything'], a: 1, w: 'Helpful contact and reliability, consistently.' },
            { q: 'In the trust equation, what reduces trust?', o: ['Credibility', 'Reliability', 'Self-orientation', 'Intimacy'], a: 2, w: 'Seeming focused on yourself undercuts everything else.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Before presenting, which set of facts about each key stakeholder matters most?', o: ['Their job title, team size and reporting line', 'Their measures, gains, fears and what they need to say yes', 'Their past positions on every proposal from your team', 'Their preferred meeting rooms, time slots and slide templates'], a: 1, w: 'Their lens decides how they judge your proposal.' },
      { q: 'Phasing spend into a pilot before full rollout mainly addresses:', o: ['The IT team’s wish to test the software before buying it', 'A finance fear of a large, unproven commitment', 'The warehouse heads’ worry about extra training time', 'The vendor’s preference for a smaller first order'], a: 1, w: 'Smaller, evidence-based decisions.' },
      { q: 'A big-picture executive prefers:', o: ['The full data pack in advance, with every assumption', 'One page: the decision and headline numbers', 'A conversation first, with the documents sent after', 'A detailed deck walking through the whole analysis'], a: 1, w: 'Detail on request.' },
      { q: 'Trust is best built:', o: ['Mainly in the weeks just before a big decision', 'Through small, consistent actions before you need it', 'By agreeing with senior stakeholders whenever possible', 'By keeping in touch only when you have good news'], a: 1, w: 'It accumulates over time.' },
    ],
  },
  {
    id: 'k3',
    title: 'Executive messages',
    summary: 'Answer-first structure, SCQA, the executive summary, and writing for leaders who read on their phones.',
    lessons: [
      {
        id: 'k3l1',
        title: 'Answer first, then support',
        mins: 4,
        html: `
<p>Senior leaders manage many decisions a day. They want your conclusion first, the reasons second and the detail only if needed. This is the core of Barbara Minto's <i>The Pyramid Principle</i>, developed at McKinsey.</p>
<h3>Top-down structure</h3>
<ol>
<li><b>Governing thought:</b> your recommendation or answer, in one sentence.</li>
<li><b>Key supporting points:</b> usually three, each a reason the governing thought is right.</li>
<li><b>Evidence:</b> data and examples under each point.</li>
</ol>
<h3>SCQA: an opening that frames the decision</h3>
<table class="tbl"><thead><tr><th>Part</th><th>Farah's version</th></tr></thead><tbody>
<tr><td><b>Situation</b></td><td>We deliver 18,000 parcels a day from 14 warehouses, with routes planned by hand.</td></tr>
<tr><td><b>Complication</b></td><td>Fuel costs rose 14% this year and on-time delivery fell to 88%, below our 95% client commitment.</td></tr>
<tr><td><b>Question</b></td><td>How do we cut cost and recover on-time delivery before peak season?</td></tr>
<tr><td><b>Answer</b></td><td>Approve a ₹40 lakh, two-warehouse pilot of route-planning software now, with full rollout (₹2 crore more) only if the pilot hits its targets.</td></tr></tbody></table>
<ul class="key"><li>Lead with the answer; support with about three reasons; evidence beneath.</li><li>SCQA frames the decision in terms leaders already accept.</li><li>If you can’t state the answer in one sentence, you aren’t ready.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which part of SCQA is this?',
          buckets: ['Situation', 'Complication', 'Question', 'Answer'],
          items: [
            ['"We run 14 warehouses with routes planned manually."', 0, 'The agreed starting point.'],
            ['"On-time delivery has fallen to 88%, below our client commitment."', 1, 'The problem that creates tension.'],
            ['"How do we recover on-time delivery before peak?"', 2, 'The question the audience now has.'],
            ['"Approve a ₹40 lakh pilot in two warehouses now."', 3, 'Your recommendation.'],
          ],
        },
      },
      {
        id: 'k3l2',
        title: 'The executive summary',
        mins: 4,
        html: `
<p>Many senior readers read only the executive summary. Write it so that it could stand alone.</p>
<h3>A five-part executive summary</h3>
<ol>
<li><b>The decision or ask</b> ("We request approval for…").</li>
<li><b>Why now:</b> the problem and its cost.</li>
<li><b>The recommendation and its benefits,</b> with the key numbers.</li>
<li><b>Risks and how they are handled.</b></li>
<li><b>Next steps and the decision needed by when.</b></li>
</ol>
<h3>Write for the phone</h3>
<p>Many executives read on mobile, between meetings. Keep paragraphs to two or three lines, put numbers in the text rather than only in attachments, and make sure the first screen contains the ask.</p>
<h3>Numbers leaders trust</h3>
<ul>
<li>Round sensibly: "₹2.4 crore" not "₹2,41,37,500".</li>
<li>Always give context: compared with what? ("8% lower fuel cost than last year".)</li>
<li>Be conservative, and say so: "Our base case assumes 8%; the vendor claims 15%."</li>
</ul>
<ul class="key"><li>Ask, why now, recommendation and benefits, risks, next steps.</li><li>Write for a phone screen: ask first, short paragraphs.</li><li>Round sensibly, give context and use conservative assumptions.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Improve the summary.',
          questions: [
            { q: 'Which first line of an executive summary is best?', o: ['"This document provides an overview of our logistics journey."', '"We request approval for a ₹40 lakh, 12-week route-planning pilot in two warehouses, starting 5 January."', '"Background: in 2019 we opened our first warehouse…"', '"Please read the attached 30 slides."'], a: 1, w: 'The ask, the amount, the scope and the date, immediately.' },
            { q: 'The vendor claims 15% fuel savings; Farah’s own analysis suggests 8%. What should the summary use?', o: ['15%, it’s more exciting', 'The 8% base case, noting the vendor’s higher claim', 'An average of 11.5%', 'No number'], a: 1, w: 'Conservative, transparent numbers build credibility.' },
          ],
        },
      },
      {
        id: 'k3l3',
        title: 'Cut it to what matters',
        mins: 4,
        html: `
<p>Executive communication is mostly editing. The first draft is for you; the final draft is for them.</p>
<h3>An editing checklist</h3>
<ul>
<li>Can the ask be found in the first two lines?</li>
<li>Does every paragraph support the recommendation? Cut the ones that don't, or move them to an appendix.</li>
<li>Are there any terms or abbreviations the reader might not know?</li>
<li>Is every number given with its comparison?</li>
<li>Are risks stated honestly, with how you will handle them?</li>
<li>Is the decision needed, the owner and the date clear?</li>
</ul>
<h3>Using AI to edit</h3>
<p>AI assistants are useful for tightening drafts: "Rewrite this for a CFO in 150 words, recommendation first." Check that no number, caveat or commitment was changed or dropped in the process, and never paste confidential board material into tools your company has not approved.</p>
<div class="apply"><b>Try it at work</b><ol><li>Rewrite your next proposal or long email using SCQA, with the answer in one sentence.</li><li>Write a five-part executive summary that fits on one phone screen.</li><li>Check every number has a comparison and is rounded sensibly.</li></ol></div>
<ul class="key"><li>Edit ruthlessly: everything supports the recommendation.</li><li>Check for jargon, context for numbers, honest risks and a clear decision.</li><li>Use approved AI tools to tighten drafts, and check every number survived.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Keep in the executive summary, or move to the appendix?',
          buckets: ['Keep in summary', 'Move to appendix'],
          items: [
            ['The ₹40 lakh ask and the 5 January start', 0, 'The decision itself.'],
            ['A detailed table of fuel prices by month for three years', 1, 'Supporting detail for those who want it.'],
            ['The main risk (peak-season disruption) and how the pilot timing avoids it', 0, 'Leaders need the key risk and mitigation.'],
            ['The vendor’s full technical architecture', 1, 'Detail for IT reviewers.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In the Pyramid Principle, what comes first?', o: ['The background and history of the problem', 'The governing thought: your answer', 'The analysis and method you used', 'The evidence, grouped into key points'], a: 1, w: 'Answer first.' },
      { q: 'SCQA stands for:', o: ['Scope, Cost, Quality, Approval', 'Situation, Complication, Question, Answer', 'Summary, Context, Questions, Actions', 'Situation, Challenge, Quantification, Action'], a: 1, w: 'Minto’s opening structure.' },
      { q: 'Which number is best for an executive summary?', o: ['₹2,41,37,500, exact to the rupee for accuracy', '₹2.4 crore, against ₹2.9 crore of extra fuel spend', '₹2.41 crore, to two decimals so it looks precise', 'About ₹2 to 3 crore, depending on the final vendor terms'], a: 1, w: 'Rounded and in context.' },
      { q: 'When using AI to shorten an executive summary, you must check:', o: ['That it fits the word limit and reads smoothly', 'That no number, caveat or commitment was dropped', 'That the tone sounds senior and confident enough', 'That the AI tool has kept your original headings'], a: 1, w: 'Accuracy remains your responsibility.' },
    ],
  },
];
