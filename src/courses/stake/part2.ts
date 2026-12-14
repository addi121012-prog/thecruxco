import type { Module } from '../types';

// Stakeholder Management and Executive Communication. Modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 'k4',
    title: 'Updates leaders actually read',
    summary: 'One-page status updates, honest RAG ratings, presenting numbers with context, and choosing the right chart for leaders.',
    lessons: [
      {
        id: 'k4l1',
        title: 'The one-page update',
        mins: 5,
        html: `
<p>Regular updates keep stakeholders confident between big decisions. A good update takes two minutes to read and tells leaders whether they need to act.</p>
<h3>A weekly or fortnightly template</h3>
<ol>
<li><b>Status in one line:</b> "Amber: pilot on track, but vendor integration is a week late."</li>
<li><b>Progress since last update:</b> three bullets, results not activities.</li>
<li><b>Key numbers:</b> the two or three metrics that matter, with targets.</li>
<li><b>Risks and issues:</b> top three, each with its impact, an owner, the action and a due date.</li>
<li><b>Help or decisions needed:</b> what, from whom, by when, and what happens if it is not decided.</li>
</ol>
<div class="case"><b>Farah's update, week 6 (extract)</b>Amber: pilot on track for results on 31 March, but vendor integration is a week late. Risk: 2 of 5 data feeds not live; impact: route plans in Ambattur still partly manual; owner: Arjun (IT); action: vendor engineer on site; due: 20 February. Decision needed: COO to choose the phase-two warehouse order by 27 February, so training can be booked; if not decided, phase two starts a week later.</div>
<h3>Results, not activities</h3>
<table class="tbl"><thead><tr><th>Activity (weak)</th><th>Result (strong)</th></tr></thead><tbody>
<tr><td>"Held 6 training sessions"</td><td>"42 of 50 dispatchers trained and using the tool daily"</td></tr>
<tr><td>"Worked on the vendor integration"</td><td>"Integration tested end to end in Ambattur; 3 of 5 data feeds live"</td></tr></tbody></table>
<h3>Honest RAG</h3>
<p>Agree what red, amber and green mean before the first update, for example: <b>green</b> on track; <b>amber</b> at risk but recoverable by the team; <b>red</b> needs leadership action. Then report honestly. An amber reported early is a non-event; a red that appears suddenly after months of green damages trust.</p>
<ul class="key"><li>Status line, progress, numbers, risks, help needed.</li><li>Report results, not activities.</li><li>Define RAG upfront and report honestly and early.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Result or activity?',
          buckets: ['Result', 'Activity'],
          items: [
            ['"On-time delivery in the pilot warehouses rose from 87% to 93%"', 0, 'A measurable outcome.'],
            ['"Had several meetings with the vendor"', 1, 'Effort, not outcome.'],
            ['"Fuel cost per parcel down 9% in week 4"', 0, 'A measurable outcome.'],
            ['"Continued working on reports"', 1, 'Activity with no result.'],
          ],
        },
      },
      {
        id: 'k4l2',
        title: 'Numbers with context',
        mins: 4,
        html: `
<p>A number on its own means little. "On-time delivery is 91%" raises the question: is that good? Leaders need the comparison.</p>
<h3>Always answer "compared with what?"</h3>
<ul>
<li><b>Target:</b> 91% versus a 95% commitment.</li>
<li><b>Trend:</b> up from 87% four weeks ago.</li>
<li><b>Benchmark:</b> the non-pilot warehouses are at 88%.</li>
</ul>
<p>"On-time delivery in the pilot is 91%, up from 87% four weeks ago and ahead of the 88% in other warehouses, but still short of our 95% client commitment." That one sentence tells the whole story.</p>
<h3>Simple charts for leaders</h3>
<ul>
<li>A line chart for a metric over time, with the target as a dotted line.</li>
<li>A bar chart to compare pilot and non-pilot sites.</li>
<li>A title that states the message: "Pilot warehouses are now 3 points ahead of other sites on on-time delivery".</li>
</ul>
<h3>Be precise about percentages</h3>
<p>From 87% to 91% is a rise of <b>4 percentage points</b>, or about 4.6% in relative terms. Say which you mean; mixing them up is a common credibility slip.</p>
<ul class="key"><li>Give every number a target, trend or benchmark.</li><li>Simple charts with takeaway titles.</li><li>Distinguish percentage points from per cent.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Present the number.',
          questions: [
            { q: 'Which statement gives leaders the most useful context?', o: ['"On-time delivery is 91%."', '"On-time delivery is 91%, up from 87% a month ago, but below our 95% commitment."', '"Delivery is going well."', '"See dashboard."'], a: 1, w: 'Trend and target in one sentence.' },
            { q: 'On-time delivery rose from 88% to 92%. Which description is accurate?', o: ['"Up 4%"', '"Up 4 percentage points (about 4.5% relative)"', '"Up 92%"', '"Doubled"'], a: 1, w: '92 − 88 = 4 points; 4 ÷ 88 ≈ 4.5% relative.' },
          ],
        },
      },
      {
        id: 'k4l3',
        title: 'Bad news, delivered well',
        mins: 4,
        html: `
<p>How you deliver bad news shapes your reputation more than the bad news itself. Leaders forgive problems; they rarely forgive surprises.</p>
<h3>A bad-news structure</h3>
<ol>
<li><b>Say it plainly and early:</b> "The vendor integration will be two weeks late."</li>
<li><b>Impact:</b> "This moves pilot results from 31 March to 14 April. Budget is unaffected."</li>
<li><b>Cause, briefly,</b> without blaming: "The vendor underestimated the work to connect to our order system."</li>
<li><b>What you are doing:</b> "We have agreed daily check-ins and a penalty clause applies."</li>
<li><b>Options or decisions needed,</b> if any.</li>
</ol>
<h3>Phrases to avoid</h3>
<ul>
<li>"Small hiccup" for a serious delay: understatement looks like hiding.</li>
<li>"It's not our fault": even if true, lead with impact and action.</li>
<li>Burying it in paragraph four of a long update.</li>
</ul>
<div class="apply"><b>Try it at work</b><ol><li>Agree RAG definitions with your manager.</li><li>Send your next update as a one-page status: status line, results, key numbers, top risks, help needed.</li><li>If anything is slipping, report it now using plain-and-early, impact, cause, action.</li></ol></div>
<ul class="key"><li>Plainly and early, then impact, cause, action and options.</li><li>Don’t understate or blame.</li><li>No surprises: leaders forgive problems, not ambushes.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Deliver it well.',
          questions: [
            { q: 'Which opening is best for bad news?', o: ['"Just a small hiccup, nothing to worry about…"', '"The vendor integration will be two weeks late. Pilot results move to 14 April; budget is unaffected."', '"The vendor messed up badly again."', 'Mention it at the end of a long update'], a: 1, w: 'Plain, early, with the impact.' },
            { q: 'When should Farah tell the COO about a likely delay?', o: ['After it happens', 'As soon as it is likely, with impact and actions', 'Only if asked', 'At the quarterly review'], a: 1, w: 'Early warning gives leaders time to help.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which belongs in a one-page update?', o: ['Meetings held, documents produced and hours logged', 'Status, results, numbers, owned risks, decisions needed', 'The full project plan, so leaders can check every task', 'Detailed minutes and action lists from every workstream'], a: 1, w: 'Two minutes to read, clear on action.' },
      { q: '"On-time delivery is 91%" needs:', o: ['A second decimal place for precision', 'Context: target, trend or benchmark', 'A pie chart to make it visual', 'A note on how the data was collected'], a: 1, w: 'Compared with what?' },
      { q: 'A rate rising from 60% to 66% is:', o: ['+6% relative and +6 percentage points', '+6 points, +10% relative', '+10 percentage points and +6% relative', '+66% relative and +6 percentage points'], a: 1, w: '66 − 60 = 6 points; 6 ÷ 60 = 10%.' },
      { q: 'What do leaders forgive least?', o: ['Problems', 'Surprises', 'Questions', 'Delays'], a: 1, w: 'Early warnings build trust.' },
    ],
  },
  {
    id: 'k5',
    title: 'Getting a yes in the room',
    summary: 'Pre-wiring decisions, running a decision meeting, and handling tough questions and pushback.',
    lessons: [
      {
        id: 'k5l1',
        title: 'Pre-wire the decision',
        mins: 4,
        html: `
<p>Important decisions are often settled before the meeting itself. They are shaped in the conversations before it. "Pre-wiring" means meeting key stakeholders one-to-one before the decision meeting, so there are no surprises in the room.</p>
<h3>Why it works</h3>
<ul>
<li>People raise concerns more honestly in private than in front of their peers or bosses.</li>
<li>You can adjust the proposal to address real concerns before it is formally judged.</li>
<li>Nobody important is blindsided, so nobody needs to block it to save face.</li>
</ul>
<h3>How to pre-wire</h3>
<ol>
<li>Share the core idea and ask: "What would make you comfortable supporting this?"</li>
<li>Listen for concerns and note them exactly.</li>
<li>Where you can, change the proposal; where you can't, prepare a clear answer.</li>
<li>In the meeting, credit their input: "Following Raghav's suggestion, we've phased the spend."</li>
</ol>
<div class="case"><b>Farah</b>Last year's failed proposal went straight to the leadership meeting, where the CFO questioned the numbers and the COO raised the peak-season risk for the first time. Farah meets both, plus the IT security head and the finance controller, in the two weeks before. By the meeting, each concern is already addressed in the proposal.</div>
<ul class="key"><li>Decisions are shaped before the meeting.</li><li>Meet key people one-to-one, ask what they need, adjust.</li><li>Credit their input in the meeting.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pre-wire it.',
          questions: [
            { q: 'Two weeks before the leadership meeting, what should Farah do with the CFO?', o: ['Nothing, to keep the proposal a surprise', 'A one-to-one walkthrough asking what would make him comfortable supporting it', 'Email the full deck without comment', 'Ask the CEO to pressure him'], a: 1, w: 'Private conversations surface honest concerns early.' },
            { q: 'In pre-wiring, the IT security head raises a data-hosting concern. Best response?', o: ['Dismiss it as minor', 'Note it, work with her to resolve it, and include the solution in the proposal', 'Remove IT from the meeting invite', 'Wait for her to raise it in the meeting'], a: 1, w: 'Resolve concerns before the decision meeting.' },
          ],
        },
      },
      {
        id: 'k5l2',
        title: 'Running the decision meeting',
        mins: 4,
        html: `
<p>Treat the meeting as a decision, not a presentation.</p>
<h3>Structure for a 30-minute slot</h3>
<ol>
<li><b>Two minutes:</b> the decision you need, upfront. "We're asking for approval of a ₹40 lakh pilot."</li>
<li><b>Five minutes:</b> the case: SCQA, three reasons, key numbers.</li>
<li><b>Fifteen minutes:</b> discussion and questions. This is the real work.</li>
<li><b>Last five minutes:</b> confirm the decision, owners and dates out loud.</li>
</ol>
<h3>Slides for leaders</h3>
<ul>
<li>Few slides, each with a takeaway title.</li>
<li>Expect to be interrupted; leaders often jump to the slide they care about. Know your material well enough to go anywhere.</li>
<li>Keep detail in an appendix, ready for questions.</li>
</ul>
<h3>Close the loop with a decision record</h3>
<p>Within 24 hours, send a short decision record and file it where the team can find it: the decision, who made it (the Accountable person) and when, options considered and why this one, conditions, owners and due dates, and when it will be reviewed. Decisions not written down tend to be remembered differently by different people.</p>
<ul class="key"><li>Decision first, short case, most time for discussion, confirm at the end.</li><li>Few slides with takeaway titles; detail in an appendix.</li><li>Send and file a written decision record within 24 hours.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Order Farah’s 30-minute meeting. Higher score = earlier.',
          scoreLabel: 'Order (higher comes first)',
          formula: 'the meeting structure in this lesson',
          items: [
            { label: 'State the decision needed: approve a ₹40 lakh pilot', meta: 'Upfront', score: 4 },
            { label: 'Present the case: SCQA, three reasons, key numbers', meta: 'Short', score: 3 },
            { label: 'Discussion and questions', meta: 'Most of the time', score: 2 },
            { label: 'Confirm decision, owners and dates out loud', meta: 'Close', score: 1 },
          ],
        },
      },
      {
        id: 'k5l3',
        title: 'Handling tough questions and pushback',
        mins: 4,
        html: `
<p>Tough questions are a sign leaders are taking your proposal seriously. How you handle them often matters more than the answer itself.</p>
<h3>A method for hard questions</h3>
<ol>
<li><b>Listen fully;</b> don't interrupt or answer the question you expected.</li>
<li><b>Acknowledge:</b> "That's a fair concern."</li>
<li><b>Answer directly,</b> in one or two sentences, then stop.</li>
<li><b>Give evidence</b> if needed: a number, a pilot result.</li>
<li><b>Check:</b> "Does that address your concern?"</li>
</ol>
<h3>When you don't know</h3>
<p>Say so: "I don't have that number with me. I'll send it by 5 pm today." Then do. Guessing in front of leaders, and being wrong, costs far more credibility than an honest "I'll find out".</p>
<h3>When someone pushes back hard</h3>
<ul>
<li>Separate the concern from the tone; respond to the concern.</li>
<li>Look for the interest behind the objection: risk, cost, workload, reputation.</li>
<li>Offer options: "Would a smaller pilot, or a later start, address that?"</li>
<li>If it can't be resolved in the room, agree a next step rather than forcing a decision.</li>
</ul>
<div class="apply"><b>Try it at work</b><ol><li>Before your next decision meeting, meet each key stakeholder one-to-one and ask what would make them comfortable supporting it.</li><li>Prepare answers to the five hardest questions you expect.</li><li>Within 24 hours of the meeting, send a written summary of decisions, owners and dates.</li></ol></div>
<ul class="key"><li>Listen, acknowledge, answer briefly, evidence, check.</li><li>"I don’t know, I’ll find out by…" beats guessing.</li><li>Respond to the concern beneath the pushback; offer options.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Handle the question.',
          questions: [
            { q: 'The CEO asks for the projected savings in the Coimbatore warehouse. Farah doesn’t have it. Best response?', o: ['Guess a number confidently', '"I don’t have the Coimbatore figure with me; I’ll send it by 5 pm today."', 'Change the subject', '"It’s probably similar to the others."'], a: 1, w: 'Honest and specific beats a confident guess.' },
            { q: 'The COO says sharply, "This will wreck our festive season." What is the best reply?', o: ['"No it won’t."', '"That’s a fair concern. That’s why the pilot runs from January to March, well outside peak, with a manual fallback. Does that address it?"', 'Stay silent', '"Let’s take it offline" and never follow up'], a: 1, w: 'Acknowledge, answer the real concern, check.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Pre-wiring means:', o: ['Sending the full deck to everyone a week ahead', 'One-to-one talks with key people before the meeting', 'Agreeing the decision privately and cancelling the meeting', 'Rehearsing the presentation with your own team'], a: 1, w: 'No surprises in the room.' },
      { q: 'How should most of a decision meeting be spent?', o: ['Presenting the slides in full', 'Discussion and questions', 'Walking through the background', 'Reviewing the detailed appendix'], a: 1, w: 'Discussion is where decisions get made.' },
      { q: 'You are asked a question you can’t answer. You should:', o: ['Give your best estimate and correct it later if needed', 'Say you’ll find out, give a time, then do it', 'Say it is out of scope and move on to the next item', 'Ask a colleague in the room to answer for you'], a: 1, w: 'Credibility comes from honesty and follow-through.' },
      { q: 'Within a day of a decision meeting, you should:', o: ['Rely on the invite and the slides as the record', 'File a record: decision, decider, owners and dates', 'Wait for the chair to circulate minutes, if any', 'Book a follow-up meeting to confirm what was agreed'], a: 1, w: 'Writing it down prevents different memories.' },
    ],
  },
  {
    id: 'k6',
    title: 'Escalation and difficult stakeholders',
    summary: 'When and how to escalate, managing conflicting stakeholders, saying no to senior people, and managing up.',
    lessons: [
      {
        id: 'k6l1',
        title: 'Escalating well',
        mins: 4,
        html: `
<p>Escalation is not failure or tattling. It is getting a decision from the right level when something is outside your authority, and doing it in a way that keeps relationships intact.</p>
<h3>When to escalate</h3>
<ul>
<li>A decision or resource is outside your authority.</li>
<li>A risk threatens a key milestone, budget or commitment.</li>
<li>Peers cannot agree after a genuine attempt to resolve it.</li>
<li>Something is unethical, unsafe or non-compliant: escalate immediately.</li>
</ul>
<h3>How to escalate</h3>
<ol>
<li><b>Tell the other party first</b> (where appropriate): "We see this differently; I'd like to take it to our managers together." Not for suspected fraud, misconduct or a serious compliance breach: use your company's formal reporting channel.</li>
<li><b>Bring facts, not blame:</b> what happened and the impact.</li>
<li><b>Bring options and a recommendation.</b></li>
<li><b>Be clear about the decision needed and by when.</b></li>
</ol>
<div class="note"><b>Escalate together where you can</b>A joint escalation ("We need you to decide between A and B") keeps peer relationships strong. A one-sided escalation behind someone's back damages them.</div>
<ul class="key"><li>Escalate when decisions are beyond your authority, key commitments are at risk, or ethics are involved.</li><li>Tell the other party first; bring facts, options and a recommendation.</li><li>Joint escalation protects relationships.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Escalate now, or resolve at your level first?',
          buckets: ['Escalate now', 'Try to resolve first'],
          items: [
            ['The vendor asks Farah to approve customer data being hosted outside the approved region, against policy', 0, 'Compliance issue: escalate immediately.'],
            ['A warehouse head wants the training on Tuesday, not Monday', 1, 'Easily solved directly.'],
            ['The pilot needs ₹8 lakh beyond the approved budget', 0, 'Outside her authority.'],
            ['Two coordinators disagree about the shift for go-live, and haven’t discussed it yet', 1, 'Try a direct conversation first.'],
          ],
        },
      },
      {
        id: 'k6l2',
        title: 'Conflicting stakeholders',
        mins: 4,
        html: `
<p>Sometimes two powerful stakeholders want incompatible things: sales wants the rollout to start with the biggest client's warehouse; operations wants to start with the simplest one.</p>
<h3>Steps</h3>
<ol>
<li><b>Understand each interest:</b> sales wants to impress a key client; operations wants a low-risk start.</li>
<li><b>Look for an option that serves both:</b> start in the simplest warehouse for four weeks, then the key client's, with a joint visit for the client.</li>
<li><b>Make trade-offs visible</b> if no such option exists: a short table of options with their impact on each goal.</li>
<li><b>Take it to the person who can decide,</b> together, rather than choosing sides yourself.</li>
</ol>
<h3>Stay neutral</h3>
<p>If you are seen as one side's ally, the other side stops trusting your information. Present both views fairly, with your recommendation clearly labelled as yours.</p>
<ul class="key"><li>Dig beneath conflicting positions to the interests.</li><li>Look for options that serve both; otherwise lay out trade-offs.</li><li>Escalate jointly to the decision-maker; stay seen as fair.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Handle the conflict.',
          questions: [
            { q: 'Sales wants the pilot in the key client’s warehouse; operations wants the simplest warehouse. Best first step?', o: ['Pick the side with more power', 'Understand each side’s underlying interest and look for an option that serves both', 'Delay the pilot indefinitely', 'Run both secretly'], a: 1, w: 'Interests open up options positions hide.' },
            { q: 'No option satisfies both. What should Farah do?', o: ['Decide herself and announce it', 'Present the options and trade-offs jointly to the COO for a decision, with her recommendation clearly labelled', 'Ask sales and operations to vote', 'Avoid both'], a: 1, w: 'The right person decides, with a fair picture.' },
          ],
        },
      },
      {
        id: 'k6l3',
        title: 'Saying no upwards, and managing up',
        mins: 5,
        html: `
<h3>Saying no to senior people</h3>
<p>When a senior leader asks for something that would harm the project, "no" is rarely the best word. Show the trade-off and let them choose:</p>
<ul>
<li>"We can add the three new warehouses to the pilot. It would push results back two months and add ₹15 lakh. Or we keep the pilot as planned and add them in phase two. Which would you prefer?"</li>
<li>"I want to make this work. To do it by Friday, I'd need to stop the vendor review. Is that the right priority?"</li>
</ul>
<h3>Managing up</h3>
<ul>
<li><b>Know your manager's goals</b> and how they are judged; connect your updates to them.</li>
<li><b>Agree how they want updates:</b> format, frequency, level of detail.</li>
<li><b>No surprises:</b> they should never hear bad news about your work from someone else first.</li>
<li><b>Make them look good:</b> give them material they can use with their own bosses.</li>
<li><b>Disagree privately, support publicly,</b> unless something is unethical.</li>
</ul>
<div class="case"><b>Farah, four months on</b>The leadership team approved the pilot in one meeting, with no surprises. Pilot warehouses cut fuel cost per parcel by 9% and reached 94% on-time delivery. Farah's update, two lines on top and one chart, earned approval for the full ₹2 crore rollout. The CFO asked her to present the approach at the next leadership offsite.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write down when you would escalate on your current project, and to whom.</li><li>Next time a senior person adds scope, reply with the trade-off and two options.</li><li>Ask your manager how they prefer to receive updates and bad news, and adjust.</li></ol></div>
<ul class="key"><li>Say no by showing trade-offs and asking the leader to choose.</li><li>Manage up: their goals, their preferred updates, no surprises.</li><li>Disagree privately, support publicly.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Respond upwards.',
          questions: [
            { q: 'The CEO asks to add three more warehouses to the pilot "this month". It would delay results by two months. Best reply?', o: ['"No, that’s impossible."', '"We can. It pushes results back two months and adds ₹15 lakh. Or we add them in phase two and keep results on schedule. Which would you prefer?"', '"Sure!" and quietly miss the date', 'Ask the COO to say no for you'], a: 1, w: 'Show the trade-off; let the leader choose.' },
            { q: 'Farah’s manager hears from the CFO that the pilot is over budget, before Farah has told her. What went wrong?', o: ['Nothing', 'Farah broke the "no surprises" rule: bad news should reach her manager from her first', 'The CFO overstepped', 'The budget was wrong'], a: 1, w: 'Your manager should never be surprised about your work.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which situation calls for immediate escalation?', o: ['A colleague prefers a different meeting time', 'A vendor asks you to breach data policy', 'A peer disagrees with your slide structure', 'A warehouse head wants training moved a day'], a: 1, w: 'Ethics and compliance issues go up immediately.' },
      { q: 'Before escalating a disagreement with a peer, you should usually:', o: ['Raise it with your own boss first, quietly', 'Tell the peer, and ideally escalate together', 'Collect evidence of the peer’s mistakes first', 'Wait to see whether the problem resolves itself'], a: 1, w: 'Joint escalation protects relationships.' },
      { q: 'The best way to say no to a senior leader’s request is to:', o: ['Refuse firmly and explain the plan is fixed', 'Show the trade-off and let them choose', 'Agree now and raise the problems later', 'Ask your manager to decline it on your behalf'], a: 1, w: 'They decide with full information.' },
      { q: 'Managing up includes:', o: ['Agreeing with your manager in every meeting', 'Knowing their goals and update style; no surprises', 'Copying them on every email you send or receive', 'Taking issues straight to their boss when you disagree'], a: 1, w: 'Make it easy for them to support you.' },
    ],
  },
];
