import type { Module } from '../types';

// People Management and Leadership Essentials, modules 7 and 8.
export const PART3: Module[] = [
  {
    id: 'p7',
    title: 'Performance and difficult conversations',
    summary: 'Diagnosing underperformance, running a hard conversation, improvement plans, and fair performance reviews.',
    lessons: [
      {
        id: 'p7l1',
        title: 'Why someone is underperforming',
        mins: 4,
        html: `
<p>Before you act on poor performance, find the cause. The fix for someone who does not know how is completely different from the fix for someone who does not care, and very different again from someone dealing with a crisis at home.</p>
<h3>A diagnostic checklist</h3>
<table class="tbl"><thead><tr><th>Possible cause</th><th>Question to ask yourself</th><th>Likely fix</th></tr></thead><tbody>
<tr><td><b>Unclear expectations</b></td><td>Do they actually know what good looks like?</td><td>Clarify the goal and the standard, in writing</td></tr>
<tr><td><b>Skill gap</b></td><td>Have they been trained and shown how?</td><td>Training, coaching, a buddy</td></tr>
<tr><td><b>Resources or obstacles</b></td><td>Do they have the tools, information and time?</td><td>Remove the blocker</td></tr>
<tr><td><b>Wrong fit</b></td><td>Is the role a poor match for their strengths?</td><td>Adjust the role or find a better one</td></tr>
<tr><td><b>Personal circumstances</b></td><td>Has something changed in their life?</td><td>Flexibility, leave, support</td></tr>
<tr><td><b>Motivation (will)</b></td><td>Can they do it, but are choosing not to?</td><td>A direct conversation about expectations and consequences</td></tr></tbody></table>
<p>Work down the list in order. Most performance problems sit in the first three rows, and those are partly the manager's responsibility.</p>
<div class="case"><b>Rohan</b>Neha's renewal calls keep going badly. Rohan's first thought is that she is not trying. In their one-on-one he learns nobody ever showed her the pricing tool, so she has been calculating discounts by hand during calls. A 30-minute training session fixes most of the problem.</div>
<ul class="key"><li>Diagnose before you act: will, skill or situation?</li><li>Start with expectations, skills and obstacles.</li><li>Many performance problems are partly a management problem.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'What is the most likely cause?',
          buckets: ['Skill gap', 'Unclear expectations', 'Obstacle', 'Motivation'],
          items: [
            ['A new joiner’s reports are poorly structured, and nobody has shown her the template', 0, 'She has not been taught how.'],
            ['Aman thought "respond quickly" meant within a day; Rohan meant within two hours', 1, 'The standard was never made clear.'],
            ['Suresh misses targets because the CRM crashes every afternoon', 2, 'A tool problem is blocking him.'],
            ['Someone trained, capable and clear on targets keeps skipping client calls with no reason given', 3, 'They can do it and know what is expected.'],
          ],
        },
      },
      {
        id: 'p7l2',
        title: 'Running the difficult conversation',
        mins: 5,
        html: `
<p>Most managers delay difficult conversations, hoping things improve. They rarely do. The longer you wait, the bigger the problem and the more surprised the person will be.</p>
<h3>Prepare</h3>
<ul>
<li>Write down two or three specific examples, with dates and the impact (SBI).</li>
<li>Know the one outcome you need from the conversation.</li>
<li>Choose a private place and enough time. Never by chat, never in public.</li>
</ul>
<h3>A structure that works</h3>
<ol>
<li><b>Get to the point quickly.</b> "I want to talk about the missed client deadlines this month." Long small talk before bad news makes it worse.</li>
<li><b>Share the facts</b> using SBI.</li>
<li><b>Ask and listen.</b> "How do you see it? What's getting in the way?" You may learn something that changes the picture.</li>
<li><b>Agree the standard and the next steps</b>: what will change, what support you will give, and when you will review it.</li>
<li><b>Write it down</b> and share a short summary afterwards.</li>
</ol>
<h3>Handling reactions</h3>
<table class="tbl"><thead><tr><th>Reaction</th><th>What helps</th></tr></thead><tbody>
<tr><td>Defensiveness</td><td>Stay calm and return to the specific facts</td></tr>
<tr><td>Tears or distress</td><td>Pause, offer water or a break, continue when ready. Do not drop the message</td></tr>
<tr><td>Blaming others</td><td>Acknowledge, then bring it back: "What part of this is in your control?"</td></tr>
<tr><td>Silence</td><td>Give them time; ask an open question; offer to continue tomorrow</td></tr></tbody></table>
<div class="note"><b>Kind is clear</b>Softening the message until it disappears is not kindness. The kind thing is to make sure they understand the problem and have a fair chance to fix it.</div>
<ul class="key"><li>Do not wait. Problems grow and surprises hurt more later.</li><li>Get to the point, share facts, listen, agree next steps, write it down.</li><li>Stay calm and keep the message clear through any reaction.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'What is the better move?',
          questions: [
            { q: 'How should Rohan open a conversation about Aman’s repeated missed deadlines?', o: ['Ten minutes of small talk, then hint at "some concerns"', '"I want to talk about the three missed client deadlines this month," then the specifics', 'Send a message: "We need to talk about your attitude"', 'Raise it in the team meeting so everyone learns'], a: 1, w: 'Clear and specific from the start, in private.' },
            { q: 'Aman says the deadlines slipped because sales keeps changing the scope. What next?', o: ['"That’s not my problem."', 'Explore it: ask for examples, agree what Aman can control, and what Rohan will raise with sales', 'Drop the topic entirely', 'Tell Aman to complain to sales himself'], a: 1, w: 'Listen to the cause, separate what is in his control, and remove the obstacle that is yours to remove.' },
          ],
        },
      },
      {
        id: 'p7l3',
        title: 'Improvement plans and fair reviews',
        mins: 5,
        html: `
<h3>Performance improvement plans (PIPs)</h3>
<p>If coaching and clear conversations have not worked, many companies use a formal improvement plan. Done well, it is a genuine, documented chance to improve, not paperwork before an exit.</p>
<ul>
<li><b>Specific goals</b> with measures ("90% of priority tickets answered within 2 hours").</li>
<li><b>A realistic timeframe,</b> commonly 30 to 90 days.</li>
<li><b>Support you will provide:</b> training, more frequent one-on-ones, a mentor.</li>
<li><b>Regular reviews</b> with written notes.</li>
<li><b>Clear consequences,</b> stated honestly and in line with company policy.</li>
</ul>
<p>Always involve HR before starting a formal plan. In India, no law requires a PIP, but the process that must be followed comes from company policy, the person's appointment letter (which usually sets the notice period) and labour law. The four labour codes have applied since 21 November 2025. Under the Industrial Relations Code, staff classed as "workers" (broadly, everyone except managerial or administrative staff and supervisors earning over ₹18,000 a month) have extra protections, such as notice and compensation if retrenched. Dismissal for misconduct also needs a fair process: the specific charge in writing and a real chance to respond. Never decide an exit on your own; HR and, where needed, legal advice come first.</p>
<h3>Fair performance reviews</h3>
<p>Reviews feel unfair when they are based on memory and impressions. Common biases to guard against:</p>
<table class="tbl"><thead><tr><th>Bias</th><th>What happens</th><th>Fix</th></tr></thead><tbody>
<tr><td><b>Recency</b></td><td>The last month outweighs the whole year</td><td>Use your one-on-one notes from the full period</td></tr>
<tr><td><b>Halo or horns</b></td><td>One great or bad trait colours everything</td><td>Rate each goal separately with evidence</td></tr>
<tr><td><b>Similarity</b></td><td>Rating people like you more highly</td><td>Compare against the written standard, not your style</td></tr>
<tr><td><b>Central tendency</b></td><td>Rating everyone "average" to avoid hard talks</td><td>Differentiate honestly; explain why</td></tr></tbody></table>
<div class="note"><b>No surprises</b>If someone is surprised by their annual rating, the manager has failed earlier in the year. Feedback should have happened in one-on-ones as things occurred.</div>
<div class="apply"><b>Try it at work</b><ol><li>Pick one performance concern on your team. Work through the six possible causes in order and write down which fits.</li><li>Collect two specific, dated examples and plan the opening sentence of the conversation.</li><li>Open your notes for the last three months and check: would your current ratings of each person survive the recency and halo tests?</li></ol></div>
<ul class="key"><li>A PIP is a real chance: specific goals, time, support and reviews. Involve HR.</li><li>Guard against recency, halo, similarity and central-tendency bias.</li><li>Annual reviews should hold no surprises.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which bias is this?',
          buckets: ['Recency', 'Halo', 'Similarity', 'Central tendency'],
          items: [
            ['Rohan rates Divya low for the year because of one bad week in March, the month before reviews', 0, 'The latest events are crowding out the full year.'],
            ['Because Suresh is brilliant with clients, Rohan rates his weak reporting highly too', 1, 'One strong trait is colouring every other rating.'],
            ['Rohan rates the person who shares his love of cricket and his working style higher', 2, 'Liking people who resemble you.'],
            ['Rohan gives all seven people "meets expectations" to avoid difficult conversations', 3, 'Avoiding real differences between people.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Before addressing poor performance, a manager should first:', o: ['Start a formal improvement plan with HR so the issue is on record', 'Diagnose the cause, such as skills, clarity or obstacles', 'Give a written warning so it is on record', 'Set tighter targets to raise the urgency'], a: 1, w: 'The right fix depends on the cause.' },
      { q: 'How should a difficult conversation start?', o: ['With some friendly small talk to put them at ease first', 'By getting to the point with a specific issue', 'By hinting at concerns and letting them raise it', 'With a chat message so they can prepare'], a: 1, w: 'Clear and early, in private.' },
      { q: 'Rating someone mainly on the last month of the year is:', o: ['Halo bias', 'Recency bias', 'Similarity bias', 'Fair practice'], a: 1, w: 'Use notes from the whole period.' },
      { q: 'If an employee is surprised by a poor annual rating, this usually means:', o: ['They did not read their goals carefully', 'Feedback was not given clearly during the year', 'The rating scale is badly designed', 'Their self-review was too generous'], a: 1, w: 'Good managers give feedback as things happen.' },
    ],
  },
  {
    id: 'p8',
    title: 'Hiring well and managing up',
    summary: 'Structured interviews, onboarding new joiners, working with your own manager, and growing as a leader.',
    lessons: [
      {
        id: 'p8l1',
        title: 'Hiring: structured beats gut feel',
        mins: 5,
        html: `
<p>Every hire shapes your team for years. Yet many interviews are casual chats that test how likeable the candidate is, not whether they can do the job.</p>
<h3>What the research says</h3>
<p>Large reviews of decades of hiring research, from Frank Schmidt and John Hunter's influential 1998 analysis to an updated review by Paul Sackett and colleagues in 2022, consistently find that <strong>structured interviews</strong> predict job performance much better than unstructured ones. In the 2022 review, structured interviews ranked first among the methods re-examined, although it also found that most methods predict less well than older estimates suggested. No method is perfect, which is why structure matters.</p>
<h3>What "structured" means</h3>
<ol>
<li><b>Define the job first:</b> the three to five skills or behaviours that matter most.</li>
<li><b>Same questions for every candidate,</b> linked to those skills.</li>
<li><b>Use behavioural and situational questions:</b> "Tell me about a time a customer threatened to leave. What did you do?" or "What would you do if…?"</li>
<li><b>Score each answer on a written scale</b> right after the interview, before discussing with others.</li>
<li><b>Add a work sample</b> where possible: a short, realistic task like drafting a reply to an angry customer.</li>
</ol>
<h3>Traps to avoid</h3>
<ul>
<li><b>"Culture fit" as "like me":</b> it quietly filters out different backgrounds. Look for "values fit" and what they would add.</li>
<li><b>Brainteasers</b> ("how many golf balls fit in a plane?"): Google's own people-analytics team found they did not predict performance.</li>
<li><b>Deciding in the first five minutes</b> and spending the rest confirming it.</li>
<li><b>Inappropriate questions</b> about marriage plans, pregnancy, religion or caste. They are irrelevant to the job, invite discrimination, and expose the company to legal and reputational risk.</li>
</ul>
<ul class="key"><li>Structured interviews predict performance far better than chats.</li><li>Same job-linked questions, scored on a scale, plus a work sample.</li><li>Avoid "like me" fit, brainteasers and personal questions.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Good interview practice or a trap?',
          buckets: ['Good practice', 'Trap'],
          items: [
            ['Asking every candidate: "Tell me about a time you turned around an unhappy customer"', 0, 'A behavioural question, the same for everyone.'],
            ['"Are you planning to get married soon?"', 1, 'Irrelevant to the job and inappropriate.'],
            ['A 30-minute task: reply to a real (anonymised) angry customer email', 0, 'A realistic work sample.'],
            ['Hiring the candidate who went to your college because "they just clicked"', 1, 'Similarity bias dressed up as culture fit.'],
            ['Each interviewer scores answers on a 1 to 5 scale before the group discussion', 0, 'Independent scoring reduces groupthink.'],
          ],
        },
      },
      {
        id: 'p8l2',
        title: 'Onboarding: the first 30 days',
        mins: 4,
        html: `
<p>A great hire can still fail with a poor start. Onboarding is not the HR induction; it is how quickly a new person understands the work, the people and what success looks like.</p>
<h3>Before day one</h3>
<ul>
<li>Laptop, logins and tools ready. Nothing says "we weren't expecting you" like a week without access.</li>
<li>A buddy assigned: a peer they can ask "silly" questions.</li>
<li>A simple 30-day plan written down.</li>
</ul>
<h3>A 30-day plan</h3>
<table class="tbl"><thead><tr><th>Week</th><th>Focus</th></tr></thead><tbody>
<tr><td>Week 1</td><td>Meet the team and key partners, learn the product, shadow calls</td></tr>
<tr><td>Week 2</td><td>Do real tasks with support: handle simple tickets, reviewed by the buddy</td></tr>
<tr><td>Week 3</td><td>Own a small area end to end</td></tr>
<tr><td>Week 4</td><td>Review together: what's going well, what's unclear, goals for the next 60 days</td></tr></tbody></table>
<div class="note"><b>Ask the newcomer for fresh eyes</b>New people notice what everyone else stopped seeing. In week four, ask: "What confused you? What seems harder than it should be?" You will get some of your best process improvements this way.</div>
<ul class="key"><li>Tools ready, a buddy and a written 30-day plan before day one.</li><li>Shadow, then do with support, then own a small area.</li><li>Use newcomers' fresh eyes to improve your processes.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Rohan has an hour before a new joiner arrives tomorrow. Rank these by how much they will help her first week, using his scores (impact out of 10).',
          scoreLabel: 'Impact score',
          formula: 'Rohan’s rating of how much each helps her first week',
          items: [
            { label: 'Make sure her laptop and logins work', meta: 'Without access she can do nothing at all', score: 10 },
            { label: 'Assign Suresh as her buddy', meta: 'Someone to ask questions every day', score: 8 },
            { label: 'Write a one-page 30-day plan', meta: 'Clarity on what success looks like', score: 7 },
            { label: 'Order a welcome kit with company merchandise', meta: 'Nice, but not urgent', score: 3 },
          ],
        },
      },
      {
        id: 'p8l3',
        title: 'Managing up and growing as a leader',
        mins: 5,
        html: `
<p>Your relationship with your own manager shapes your team's resources, visibility and freedom. Managing up is not flattery; it is making it easy for your manager to support you and your team.</p>
<h3>Five habits of managing up</h3>
<ol>
<li><b>Know their priorities.</b> Ask: "What are the two or three things you most need from my team this quarter?"</li>
<li><b>No surprises.</b> Share bad news early, with your plan. A problem heard first from someone else damages trust.</li>
<li><b>Bring solutions, not just problems:</b> "We'll miss the target by 5%. Here are two options to close the gap."</li>
<li><b>Adapt to their style.</b> Some want detail, some want a one-line summary; some like messages, some meetings. Ask.</li>
<li><b>Advocate for your team:</b> make their work visible, and push for the resources they need.</li>
</ol>
<h3>Disagreeing with your manager</h3>
<p>Disagree privately, with evidence, and with the goal in mind: "I'm worried this deadline puts the Q3 renewals at risk. Could we move it two weeks or drop feature X?" If the decision goes against you, and it is not unethical, commit to it in front of your team. Undermining it later hurts your credibility and theirs.</p>
<h3>Keep growing</h3>
<ul>
<li>Ask your own manager and your team for feedback on your management every quarter.</li>
<li>Find a peer manager to compare notes with.</li>
<li>Re-read your one-on-one notes each month. Patterns show where you need to change.</li>
</ul>
<div class="case"><b>Rohan, three months on</b>Rohan now spends most of his week on one-on-ones, coaching and removing blockers. Suresh mentors new joiners, Neha owns onboarding, and Aman leads renewals for key accounts. Renewals are up, and when Rohan took a week of leave, nothing fell apart. That is the test of a team that is managed well.</div>
<div class="apply"><b>Try it at work</b><ol><li>For your next hire (or an imaginary one), write the three skills that matter most and one behavioural question for each.</li><li>Ask your own manager: "What are the two or three things you most need from my team this quarter?"</li><li>Book a quarterly check-in with yourself: re-read your one-on-one notes and list what you will change as a manager.</li></ol></div>
<ul class="key"><li>Learn your manager's priorities and style; avoid surprises.</li><li>Bring options, not just problems.</li><li>Disagree in private with evidence; commit once decided, unless it is unethical.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Manage up well.',
          questions: [
            { q: 'Rohan realises the team will miss this quarter’s renewal target by about 4%. Best move?', o: ['Wait until the quarter ends and hope', 'Tell his manager now, with the cause and two options to close or reduce the gap', 'Quietly push the team to work weekends', 'Blame sales in the next leadership meeting'], a: 1, w: 'Early news plus options keeps trust and gives his manager time to help.' },
            { q: 'Rohan’s manager decides on a tool Rohan argued against. The tool is not unsafe or unethical, just not his preference. What should Rohan do?', o: ['Tell his team he disagrees and they can ignore it', 'Commit to it in front of the team and help make it work, raising evidence later if problems appear', 'Refuse to use it', 'Escalate to the CEO'], a: 1, w: 'Disagree in private, commit in public. Revisit with evidence if needed.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which hiring method predicts job performance best, according to the research reviews?', o: ['Unstructured interviews led by your most experienced hiring managers', 'Structured interviews with job-linked questions and scoring', 'Brainteasers that test quick problem-solving', 'Screening CVs carefully for top colleges and well-known companies'], a: 1, w: 'Structure makes interviews far more predictive and fairer.' },
      { q: 'Which interview question is appropriate?', o: ['"Do you plan to have children in the next few years?"', '"Tell me about a time you kept a customer who was about to leave."', '"Which religion do you follow, and do you fast often?"', '"Are you married, or are you planning to get married in the next year or so?"'], a: 1, w: 'Ask about job-relevant behaviour only.' },
      { q: 'What is the most important thing to have ready before a new joiner’s first day?', o: ['Their full annual targets', 'Working laptop, logins and a buddy', 'A welcome kit and team lunch', 'A day of HR induction slides'], a: 1, w: 'Without access and someone to ask, the first week is wasted.' },
      { q: 'When you disagree with your manager’s non-ethical decision, you should:', o: ['Accept it silently to avoid looking difficult', 'Raise it privately with evidence, then commit to it', 'Tell your team you disagree with it, but that you will comply anyway', 'Escalate to your manager’s manager at once'], a: 1, w: 'Disagree privately, commit publicly.' },
    ],
  },
];
