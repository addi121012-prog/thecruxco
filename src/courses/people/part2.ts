import type { Module } from '../types';

// People Management and Leadership Essentials, modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 'p4',
    title: 'Delegation and setting direction',
    summary: 'What to delegate, how much freedom to give each person, and goals that are clear enough to act on.',
    lessons: [
      {
        id: 'p4l1',
        title: 'What to delegate and what to keep',
        mins: 4,
        html: `
<p>New managers tend to delegate too little ("it's faster if I do it") or dump work without context ("just handle it"). Good delegation sits in between: you hand over the work and the reason for it, and you stay available.</p>
<h3>A simple sorting rule</h3>
<table class="tbl"><thead><tr><th>Keep</th><th>Delegate</th></tr></thead><tbody>
<tr><td>Performance reviews, pay and promotion decisions</td><td>Recurring tasks someone else can learn</td></tr>
<tr><td>Confidential people matters</td><td>Work that would stretch and grow a team member</td></tr>
<tr><td>Setting the team's goals and priorities</td><td>Tasks where someone is closer to the detail than you</td></tr>
<tr><td>Crises where you are accountable to leadership</td><td>Representing the team in routine meetings</td></tr></tbody></table>
<h3>Delegate the outcome, not just the steps</h3>
<p>A good handover covers five things:</p>
<ol>
<li><b>What</b> needs to be done, and what "done" looks like.</li>
<li><b>Why</b> it matters, so they can make sensible choices on their own.</li>
<li><b>By when,</b> and how important it is compared to their other work.</li>
<li><b>Authority:</b> what they can decide alone, and what needs your input.</li>
<li><b>Check-ins:</b> when you will look at progress, set before you start.</li>
</ol>
<div class="note"><b>Delegation is not abdication</b>You hand over the work, not the accountability. If it goes wrong, your manager still comes to you, so stay close enough to help without taking over.</div>
<ul class="key"><li>Keep people decisions, priorities and confidential matters.</li><li>Delegate recurring work and stretch work, with context.</li><li>Cover what, why, by when, authority and check-ins.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Should Rohan keep this or delegate it?',
          buckets: ['Keep', 'Delegate'],
          items: [
            ['Writing Aman’s annual performance review', 0, 'Performance decisions are the manager’s job.'],
            ['Running the weekly renewals report', 1, 'Recurring work someone can own and learn from.'],
            ['Leading the onboarding of a new mid-size customer', 1, 'A stretch opportunity for a capable team member.'],
            ['Deciding who gets the one promotion slot this year', 0, 'Pay and promotion stay with the manager.'],
            ['Attending the monthly cross-team tooling meeting', 1, 'Someone else can represent the team with clear authority.'],
            ['Handling a confidential complaint about a team member', 0, 'Confidential people matters stay with you, and often HR.'],
          ],
        },
      },
      {
        id: 'p4l2',
        title: 'Match the freedom to the person and the task',
        mins: 5,
        html: `
<p>The same person can need close guidance on one task and almost none on another. Grove called this <strong>task-relevant maturity</strong>: how experienced and capable someone is <em>on this particular task</em>. Hersey and Blanchard's Situational Leadership model makes the same point: there is no single best management style, only the right style for this person on this task. It is widely taught but has limited research support, so treat it as a practical checklist rather than a proven law.</p>
<table class="tbl"><thead><tr><th>Their readiness on this task</th><th>Your style</th><th>What it looks like</th></tr></thead><tbody>
<tr><td>New to it, unsure</td><td><b>Direct</b></td><td>Clear steps, examples, frequent check-ins</td></tr>
<tr><td>Learning, some confidence</td><td><b>Coach</b></td><td>Explain why, discuss options, check in regularly</td></tr>
<tr><td>Capable, still building confidence</td><td><b>Support</b></td><td>Ask for their plan, encourage, be available</td></tr>
<tr><td>Experienced and confident</td><td><b>Delegate</b></td><td>Agree the outcome, step back, review results</td></tr></tbody></table>
<h3>The two classic mistakes</h3>
<ul>
<li><b>Micromanaging the experienced:</b> checking every step of someone who has done this for years. They feel distrusted, and you waste time.</li>
<li><b>Abandoning the new:</b> "you'll figure it out" to someone doing it for the first time. They struggle silently and you get a nasty surprise.</li>
</ul>
<p>Google's Project Oxygen research on what its best managers do lists "empowers team and does not micromanage" as one of the key behaviours, alongside being a good coach.</p>
<div class="case"><b>Rohan</b>Suresh has handled renewals for eight years: Rohan agrees targets and reviews monthly. Neha, three months in, is handling her first renewal: Rohan walks her through the checklist, sits in on the first call, and checks in twice a week. Same task, different styles.</div>
<ul class="key"><li>Readiness is per task, not per person.</li><li>Direct, coach, support or delegate, depending on readiness.</li><li>Avoid both micromanaging the expert and abandoning the beginner.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which style fits?',
          questions: [
            { q: 'Divya is excellent with clients but has never built a pricing proposal. Rohan asks her to build one. Which style?', o: ['Delegate: she is a top performer', 'Direct or coach: she is new to this task, so give a template, an example and early check-ins', 'Ignore it until the deadline', 'Do it himself'], a: 1, w: 'Readiness is task-specific. A star on one task can be a beginner on another.' },
            { q: 'Suresh has run the quarterly business review for years and does it well. Which style?', o: ['Direct, with step-by-step instructions', 'Delegate: agree the outcome and review the results', 'Check every slide before he sends it', 'Take it over to learn it'], a: 1, w: 'High readiness on this task calls for delegation. Micromanaging would waste both their time.' },
          ],
        },
      },
      {
        id: 'p4l3',
        title: 'Goals people can act on',
        mins: 5,
        html: `
<p>"Improve customer satisfaction" is a hope, not a goal. A goal people can act on tells them what to achieve, how it will be measured and by when.</p>
<h3>SMART, used sensibly</h3>
<p>The SMART test still works. George Doran first set it out in 1981 (his letters stood for slightly different words); the version most used today is <b>S</b>pecific, <b>M</b>easurable, <b>A</b>chievable, <b>R</b>elevant, <b>T</b>ime-bound.</p>
<table class="tbl"><thead><tr><th>Vague</th><th>Actionable</th></tr></thead><tbody>
<tr><td>Improve customer satisfaction</td><td>Raise the average post-ticket rating from 4.1 to 4.4 by 31 March</td></tr>
<tr><td>Be faster on tickets</td><td>Reply to 90% of priority tickets within 2 working hours this quarter</td></tr>
<tr><td>Learn more about the product</td><td>Complete the product certification and run one demo for a new customer by June</td></tr></tbody></table>
<h3>OKRs for team goals</h3>
<p>Many companies use <strong>Objectives and Key Results (OKRs)</strong>, a method developed at Intel by Andy Grove and spread by John Doerr in <i>Measure What Matters</i> (2018). An objective is the qualitative ambition; two to four key results are the measurable proof.</p>
<div class="note"><b>Example OKR for Rohan's team</b><br>Objective: Customers stay because we make them successful.<br>KR1: Renewal rate from 84% to 90%.<br>KR2: Every new customer live within 7 days, down from 14.<br>KR3: At-risk accounts flagged at least 60 days before renewal.</div>
<h3>Link goals to people</h3>
<p>Each team member should be able to say how their own work moves the team's goals. If they cannot, either the goal or their role needs explaining.</p>
<div class="apply"><b>Try it at work</b><ol><li>List the main tasks you could hand to each person, and mark their readiness on each: new, learning, capable or expert.</li><li>Delegate one task this week using the five-part handover: what, why, by when, authority, check-ins.</li><li>Rewrite one of your team's goals so it is specific, measurable and dated.</li></ol></div>
<ul class="key"><li>A goal says what, how measured, and by when.</li><li>OKRs: an inspiring objective plus measurable key results.</li><li>Everyone should see how their work moves the team goal.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Is this goal actionable?',
          buckets: ['Actionable', 'Too vague'],
          items: [
            ['"Be more proactive with clients"', 1, 'How would anyone know it was achieved?'],
            ['"Hold a business review with each of your 12 key accounts by 30 June"', 0, 'Specific, measurable and dated.'],
            ['"Cut average onboarding time from 14 days to 7 by the end of Q2"', 0, 'Clear measure, baseline, target and deadline.'],
            ['"Work on communication skills"', 1, 'No measure, no deadline, no clear behaviour.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which task should a manager usually keep?', o: ['Running the weekly renewals report', 'Deciding pay rises and promotions', 'Representing the team in routine meetings', 'Training new joiners on the tracker'], a: 1, w: 'People decisions stay with the manager.' },
      { q: '“Task-relevant maturity” means:', o: ['How senior and experienced someone is across their whole career', 'How capable and experienced someone is on a particular task', 'How long someone has worked at the company overall', 'How calm and mature someone is under pressure'], a: 1, w: 'Readiness depends on the task, not the person overall.' },
      { q: 'A new joiner is doing a task for the first time. The right style is:', o: ['Delegate: agree the outcome, then step back fully', 'Direct: clear steps and frequent check-ins', 'Support: ask for their plan and encourage', 'Hands-off: let them learn by trial and error'], a: 1, w: 'Beginners need structure, then you step back as they grow.' },
      { q: 'Which is a well-written key result?', o: ['Delight customers at every renewal conversation this year', 'Raise renewal rate from 84% to 90% by Q4', 'Run a renewal campaign in Q4', 'Be the best renewals team in India'], a: 1, w: 'Measurable, with a baseline, a target and a date.' },
    ],
  },
  {
    id: 'p5',
    title: 'Motivation and engagement',
    summary: 'What actually motivates people at work, the role of recognition, and how to spot burnout before it costs you a good person.',
    lessons: [
      {
        id: 'p5l1',
        title: 'What really motivates people',
        mins: 4,
        html: `
<p>Managers often assume money is the main motivator. Research says it is more complicated, and that is good news, because most of what motivates people is in your control.</p>
<h3>Herzberg: dissatisfiers and motivators</h3>
<p>Frederick Herzberg's research in the late 1950s split work factors into two groups:</p>
<table class="tbl"><thead><tr><th>Hygiene factors</th><th>Motivators</th></tr></thead><tbody>
<tr><td>Pay, job security, working conditions, policies, relationship with the boss</td><td>Achievement, recognition, interesting work, responsibility, growth</td></tr>
<tr><td>When poor, they cause dissatisfaction</td><td>When present, they create real motivation</td></tr>
<tr><td>Fixing them removes complaints but rarely inspires</td><td>These drive effort and commitment</td></tr></tbody></table>
<p>Unfair or below-market pay will drive people away. But a pay rise alone rarely makes someone love their work. Herzberg's method has been criticised and later studies found the split less clean (pay and recognition can affect both satisfaction and dissatisfaction), so use the model as a lens, not a rule.</p>
<h3>Autonomy, mastery, purpose</h3>
<p>Daniel Pink's <i>Drive</i> (2009) summarises decades of motivation research into three needs for thinking work:</p>
<ul>
<li><b>Autonomy:</b> some control over how they do their work.</li>
<li><b>Mastery:</b> getting better at something that matters.</li>
<li><b>Purpose:</b> knowing why the work matters and who it helps.</li>
</ul>
<div class="case"><b>Rohan</b>Rohan cannot change salaries until the annual cycle. He can let the team choose how they split accounts (autonomy), sponsor Neha's product certification (mastery), and share a customer's thank-you email every Friday (purpose). Engagement scores rise in the next survey.</div>
<ul class="key"><li>Hygiene factors prevent dissatisfaction; motivators create commitment.</li><li>Fair pay matters, but rarely motivates on its own.</li><li>Autonomy, mastery and purpose are mostly in your hands.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Herzberg’s hygiene factor or motivator?',
          buckets: ['Hygiene factor', 'Motivator'],
          items: [
            ['A broken laptop that slows work every day', 0, 'Poor working conditions cause dissatisfaction.'],
            ['Being trusted to lead a key client project', 1, 'Responsibility is a motivator.'],
            ['Salary below what similar roles pay', 0, 'Pay is a hygiene factor: unfair pay drives people away.'],
            ['Learning a new skill that leads to a bigger role', 1, 'Growth is a motivator.'],
            ['A confusing leave policy', 0, 'Policies are hygiene factors.'],
            ['Being thanked in front of leadership for a great result', 1, 'Recognition motivates.'],
          ],
        },
      },
      {
        id: 'p5l2',
        title: 'Recognition that works',
        mins: 4,
        html: `
<p>Recognition is one of the cheapest and most powerful tools a manager has, and one of the most often wasted. "Great job, team!" every Friday becomes background noise.</p>
<h3>Make it specific, timely and personal</h3>
<ul>
<li><b>Specific:</b> name exactly what they did and why it mattered (SBI works here too).</li>
<li><b>Timely:</b> soon after it happens, not saved for the annual review.</li>
<li><b>Personal:</b> some people love public praise; others find it embarrassing and prefer a private note or a word with your boss. Ask them.</li>
<li><b>Fair:</b> notice the quiet, steady contributors, not just the loudest wins.</li>
</ul>
<h3>Ways to recognise without a budget</h3>
<table class="tbl"><thead><tr><th>Recognition</th><th>Example</th></tr></thead><tbody>
<tr><td>Visibility</td><td>Let them present their work to leadership</td></tr>
<tr><td>Credit upwards</td><td>"Neha built this analysis" in your update to your boss</td></tr>
<tr><td>Opportunity</td><td>A stretch project or a seat at an important meeting</td></tr>
<tr><td>Thanks from the customer</td><td>Forward the client's appreciation with a personal note</td></tr></tbody></table>
<div class="note"><b>Credit goes down, blame stops with you</b>When things go well, name your team. When things go wrong, take it on yourself in front of leadership, then fix it with the team privately. Nothing builds loyalty faster.</div>
<ul class="key"><li>Specific, timely, personal, fair.</li><li>Visibility, credit and opportunity cost nothing.</li><li>Pass credit down; take blame on yourself.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Better recognition?',
          questions: [
            { q: 'Aman stayed calm and saved a renewal after a major outage. What is the best recognition?', o: ['"Good job" in the team chat', 'A specific thank-you naming what he did and the result, plus telling Rohan’s boss that Aman saved the account', 'Mention it at the annual review in six months', 'Nothing; it is his job'], a: 1, w: 'Specific, timely and visible to leadership, which also helps his career.' },
            { q: 'Divya dislikes public attention. She did excellent work on a tough escalation. Best approach?', o: ['Praise her loudly at the all-hands', 'A private, specific thank-you, and credit in Rohan’s update to his manager', 'Skip recognition to respect her privacy', 'Give her extra work as a reward'], a: 1, w: 'Recognition should fit the person. Private praise plus upward credit works for quieter people.' },
          ],
        },
      },
      {
        id: 'p5l3',
        title: 'Spotting burnout and disengagement early',
        mins: 5,
        html: `
<p>The World Health Organization describes burnout in its International Classification of Diseases (ICD-11) as a syndrome resulting from chronic workplace stress that has not been successfully managed. It is classed as an occupational phenomenon, not a medical condition. It shows up in three ways: exhaustion, growing mental distance or cynicism about the job, and reduced professional effectiveness. You are not there to diagnose anyone; your job is to notice changes and fix what is in your control.</p>
<h3>Early warning signs</h3>
<table class="tbl"><thead><tr><th>Watch for</th><th>What it can look like</th></tr></thead><tbody>
<tr><td>Change from their normal</td><td>A usually chatty person goes quiet; a careful person starts making errors</td></tr>
<tr><td>Withdrawal</td><td>Camera off, skipping optional meetings, short replies</td></tr>
<tr><td>Cynicism</td><td>"What's the point?" "Nothing will change anyway."</td></tr>
<tr><td>Always on</td><td>Messages at midnight and on weekends, no leave taken for months</td></tr></tbody></table>
<h3>What to do</h3>
<ol>
<li><b>Ask privately and gently:</b> "You seem more stretched than usual lately. How are you doing?"</li>
<li><b>Look at the workload honestly.</b> Often the cause is simply too much work, unclear priorities or constant interruptions. Those are yours to fix.</li>
<li><b>Remove or delay something.</b> Saying "stop this project for now" helps more than "take care of yourself".</li>
<li><b>Model it:</b> take your own leave, and do not send late-night messages that imply instant replies are expected.</li>
<li><b>Point to support:</b> your company's employee assistance programme or HR, if available. You are a manager, not a counsellor.</li>
</ol>
<div class="note"><b>Know your limits</b>If someone mentions thoughts of suicide or self-harm, take it seriously, listen calmly without judging, and do not try to handle it alone. Encourage them to contact professional help now: in India, the government's free, 24x7 Tele-MANAS helpline is 14416 (or 1-800-891-4416). If there is immediate danger, call 112 and stay with them until help arrives. Involve HR or your employee assistance programme, sharing only what is needed to keep the person safe.</div>
<div class="apply"><b>Try it at work</b><ol><li>For each person, write down one thing you know motivates them. If you are not sure, ask in your next one-on-one: "What part of your work gives you the most energy?"</li><li>Give one specific, timely piece of recognition this week, in the form that person prefers.</li><li>Check your team's leave records: has anyone not taken leave for months? Talk to them.</li></ol></div>
<ul class="key"><li>Burnout: exhaustion, cynicism, reduced effectiveness.</li><li>Watch for change from someone's normal.</li><li>Fix workload and priorities; point to professional support when needed.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'How should Rohan respond?',
          questions: [
            { q: 'Neha has been replying to client emails at midnight for three weeks and her error rate has gone up. Best first step?', o: ['Praise her dedication', 'Talk privately, ask how she is, and review her workload together to remove or delay something', 'Give her a warning about errors', 'Wait for the next appraisal'], a: 1, w: 'Changes from someone’s normal are early warnings. Workload is often the cause, and it is the manager’s to fix.' },
            { q: 'Which action best shows the team that rest is expected?', o: ['Saying "work-life balance matters" in a meeting', 'Rohan taking his own leave and scheduling non-urgent messages for working hours', 'Banning overtime without changing deadlines', 'Sending wellness articles'], a: 1, w: 'People follow what the manager does, not what the manager says.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In Herzberg’s model, pay is mainly:', o: ['A motivator: higher pay creates lasting commitment to the work', 'A hygiene factor: unfair pay mainly causes dissatisfaction', 'Irrelevant: people work mainly for meaning', 'A motivator, but mainly for junior and entry-level employees'], a: 1, w: 'Fix unfair pay, but look to motivators for commitment.' },
      { q: 'Daniel Pink’s three drivers of motivation for thinking work are:', o: ['Money, fear and status', 'Autonomy, mastery and purpose', 'Rules, rewards and reviews', 'Speed, scale and size'], a: 1, w: 'All three are largely within a manager’s influence.' },
      { q: 'Which recognition is most effective?', o: ['A "great job, everyone" message to the whole team every Friday afternoon', 'A specific thank-you for what someone did and its result, soon after', 'A detailed mention in the annual review, months later', 'A certificate given to the whole team each quarter'], a: 1, w: 'Specific and timely recognition teaches and motivates.' },
      { q: 'An early sign of burnout is most often:', o: ['Taking a long planned holiday', 'A change from their usual behaviour, such as withdrawal', 'Asking to join a training course', 'Disagreeing strongly in a team meeting'], a: 1, w: 'Look for change from their normal, then ask privately.' },
    ],
  },
  {
    id: 'p6',
    title: 'Building a strong team',
    summary: 'Psychological safety, what Google learned about effective teams, running good team meetings, and handling conflict between team members.',
    lessons: [
      {
        id: 'p6l1',
        title: 'Psychological safety',
        mins: 4,
        html: `
<p>Harvard professor Amy Edmondson defined <strong>psychological safety</strong> in 1999 as a shared belief that the team is safe for interpersonal risk-taking: people can ask questions, admit mistakes and disagree without being punished or humiliated.</p>
<h3>What Google found</h3>
<p>Google's Project Aristotle studied what made some of its teams more effective than others. Who was on the team mattered less than how the team worked together. Of the five dynamics it identified, psychological safety mattered most:</p>
<ol>
<li><b>Psychological safety:</b> can we take risks without feeling insecure or embarrassed?</li>
<li><b>Dependability:</b> can we count on each other to do quality work on time?</li>
<li><b>Structure and clarity:</b> are goals, roles and plans clear?</li>
<li><b>Meaning:</b> is the work personally important to us?</li>
<li><b>Impact:</b> do we believe our work matters?</li>
</ol>
<h3>What managers do that builds it, or kills it</h3>
<table class="tbl"><thead><tr><th>Builds safety</th><th>Kills safety</th></tr></thead><tbody>
<tr><td>"What am I missing?" and genuinely listening</td><td>Mocking a question in front of others</td></tr>
<tr><td>Admitting your own mistakes openly</td><td>Blaming individuals publicly when things go wrong</td></tr>
<tr><td>Thanking the person who raised the bad news</td><td>Shooting the messenger</td></tr>
<tr><td>Asking the quietest person for their view</td><td>Letting the loudest voice always decide</td></tr></tbody></table>
<div class="note"><b>Safety is not softness</b>Edmondson stresses that psychological safety is not about being nice or lowering standards. The best teams combine high safety with high standards: people speak up precisely because they care about doing excellent work.</div>
<ul class="key"><li>Psychological safety: people can speak up, admit mistakes and disagree safely.</li><li>Google found it was the most important of five team dynamics.</li><li>High safety and high standards go together.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Does this build or damage psychological safety?',
          buckets: ['Builds it', 'Damages it'],
          items: [
            ['Rohan says, "I got the forecast wrong last month. Here’s what I learned."', 0, 'A leader admitting mistakes makes it safe for others to do the same.'],
            ['Asking "Who made this mistake?" in front of the whole team', 1, 'Public blame teaches people to hide problems.'],
            ['Thanking Neha for flagging a risk that turns out to be real', 0, 'Rewarding bad news gets you more early warnings.'],
            ['Rolling eyes when a new joiner asks a basic question', 1, 'Small signals of contempt silence people fast.'],
            ['Going round the table so everyone speaks before a decision', 0, 'It brings out quieter voices.'],
          ],
        },
      },
      {
        id: 'p6l2',
        title: 'Team meetings worth attending',
        mins: 4,
        html: `
<p>A bad weekly meeting wastes an hour for every person in it. For a team of eight, that is eight hours a week, or about 400 hours a year.</p>
<h3>Before: is a meeting even needed?</h3>
<ul>
<li><b>Information only?</b> Send a written update instead.</li>
<li><b>A decision or a discussion?</b> That is what meetings are for.</li>
</ul>
<h3>Rules for good team meetings</h3>
<ol>
<li><b>A purpose and agenda,</b> shared beforehand, with the decision needed for each item.</li>
<li><b>Only the people needed.</b> Others can read the notes.</li>
<li><b>Start and end on time.</b> Respecting time builds trust.</li>
<li><b>Discussion, not reading aloud.</b> Share material in advance; use the meeting to discuss it.</li>
<li><b>Close with actions:</b> what was decided, who does what, by when. Send it within a day.</li>
</ol>
<h3>Common team rhythms</h3>
<table class="tbl"><thead><tr><th>Meeting</th><th>Purpose</th><th>Typical length</th></tr></thead><tbody>
<tr><td>Daily stand-up</td><td>Plans for today and blockers</td><td>10 to 15 minutes</td></tr>
<tr><td>Weekly team meeting</td><td>Priorities, decisions, shared problems</td><td>30 to 45 minutes</td></tr>
<tr><td>Monthly or quarterly review</td><td>Progress on goals, lessons learned</td><td>60 to 90 minutes</td></tr></tbody></table>
<ul class="key"><li>Inform in writing; meet to discuss and decide.</li><li>Agenda, right people, on time, actions recorded.</li><li>A clear team rhythm reduces ad hoc interruptions.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Fix the meeting.',
          questions: [
            { q: 'Rohan’s weekly meeting is 60 minutes of each person reading their ticket status aloud. Best fix?', o: ['Make it 90 minutes so everyone has time', 'Move status to a shared tracker read beforehand, and use 30 minutes for blockers and decisions', 'Cancel all team meetings', 'Let only Rohan speak'], a: 1, w: 'Written status frees the meeting for what needs discussion.' },
            { q: 'A meeting ends with a good discussion but no notes. A week later, nobody remembers what was decided. What was missing?', o: ['A longer meeting', 'Recorded decisions and actions with owners and dates, shared afterwards', 'More attendees', 'A follow-up meeting to discuss it again'], a: 1, w: 'Without written actions and owners, decisions fade.' },
          ],
        },
      },
      {
        id: 'p6l3',
        title: 'Conflict between team members',
        mins: 5,
        html: `
<p>Some conflict is healthy: disagreement about ideas, approaches and priorities makes decisions better. What hurts teams is conflict that becomes personal, or is avoided until it explodes.</p>
<h3>Task conflict versus relationship conflict</h3>
<table class="tbl"><thead><tr><th>Task conflict</th><th>Relationship conflict</th></tr></thead><tbody>
<tr><td>"I think we should onboard customers in phases, not all at once."</td><td>"She always takes credit for my work."</td></tr>
<tr><td>Often useful: encourage it, with respect</td><td>Usually harmful: deal with it early and privately</td></tr></tbody></table>
<h3>When two team members clash</h3>
<ol>
<li><b>Act early.</b> Small tensions are easier to fix than open feuds.</li>
<li><b>Meet each person separately first.</b> Listen to understand their view and what they need.</li>
<li><b>Then bring them together</b> with clear ground rules: one speaks at a time, talk about behaviour and impact, not character.</li>
<li><b>Find the shared goal</b> (usually the customer or the team's target) and agree specific changes on both sides.</li>
<li><b>Follow up</b> after a week or two to check it is holding.</li>
</ol>
<div class="note"><b>Know when it is not just conflict</b>Harassment, discrimination or bullying are not "personality clashes". In India, the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, known as the POSH Act, requires every employer with 10 or more employees to set up an Internal Committee (often called the ICC) to handle complaints; smaller workplaces are covered by a district-level Local Committee. The Act protects women, though many company policies extend the same process to everyone. A complaint is normally due within three months of the incident. As a manager, take any such complaint seriously, keep it confidential, do not investigate or mediate it yourself, and route it to the Internal Committee (or the channel your policy names) straight away.</div>
<div class="apply"><b>Try it at work</b><ol><li>At your next team meeting, ask "What am I missing?" before deciding anything, and go round the room so the quietest people speak.</li><li>Look at your recurring meetings: cut one, shorten one, or turn one into a written update.</li><li>If two people on your team are in quiet conflict, meet each separately this week.</li></ol></div>
<ul class="key"><li>Encourage task conflict; resolve relationship conflict early.</li><li>Separately first, then together, with ground rules and a shared goal.</li><li>Harassment complaints go to the formal channel, such as the POSH Internal Committee.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Task conflict, relationship conflict, or a formal complaint?',
          buckets: ['Task conflict (healthy if respectful)', 'Relationship conflict (resolve early)', 'Formal channel needed'],
          items: [
            ['Aman and Divya disagree on whether to offer a discount to keep a client', 0, 'A disagreement about the work itself.'],
            ['Aman says Divya "never pulls her weight" and they have stopped talking', 1, 'It has become personal. Step in early.'],
            ['A woman on the team reports repeated unwelcome comments of a sexual nature from a male colleague', 2, 'This is harassment and goes to the POSH Internal Committee.'],
            ['Two team members debate which tool to use for customer notes', 0, 'Healthy debate about approach.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Psychological safety means:', o: ['People are protected from any criticism of their work or ideas', 'People can speak up, admit mistakes and disagree without fear', 'The team reaches agreement before any decision', 'Standards are relaxed a little so that people feel comfortable'], a: 1, w: 'Safety and high standards go together.' },
      { q: 'In Google’s Project Aristotle, which team dynamic mattered most?', o: ['Team size', 'Psychological safety', 'Seniority of members', 'Dependability'], a: 1, w: 'How the team works together mattered more than who was on it.' },
      { q: 'A team meeting is mainly people reading status updates. The best change is:', o: ['Hold it daily so each update is shorter', 'Share status in writing; meet for decisions and blockers', 'Give each person a strict two-minute slot', 'Invite leadership so the status updates reach them directly and quickly'], a: 1, w: 'Meet to discuss and decide; inform in writing.' },
      { q: 'Under India’s POSH Act, employers with 10 or more employees must:', o: ['Refer every complaint to the local police station', 'Set up an Internal Committee to handle sexual harassment complaints', 'Appoint one senior HR manager to investigate and decide every complaint alone', 'Ban romantic relationships between employees'], a: 1, w: 'Complaints go to the Internal Committee, confidentially and promptly.' },
    ],
  },
];
