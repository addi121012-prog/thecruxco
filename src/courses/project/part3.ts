import type { Module } from '../types';

// Project Management: Plan, Deliver, Succeed. Modules 7 and 8.
export const PART3: Module[] = [
  {
    id: 'j7',
    title: 'Agile in practice: Scrum and Kanban',
    summary: 'Scrum’s roles, events and artefacts as the Scrum Guide defines them, Kanban and WIP limits, user stories, and velocity.',
    lessons: [
      {
        id: 'j7l1',
        title: 'Scrum in one lesson',
        mins: 4,
        html: `
<p>Scrum is one of the most widely used agile frameworks. It is defined in <i>The Scrum Guide</i> by Ken Schwaber and Jeff Sutherland, whose current version was published in November 2020. Scrum is deliberately light: a small set of roles, events and artefacts.</p>
<h3>The Scrum Team (three accountabilities)</h3>
<table class="tbl"><thead><tr><th>Accountability</th><th>Owns</th></tr></thead><tbody>
<tr><td><b>Product Owner</b></td><td>Maximising the value of the product; the Product Backlog and its order</td></tr>
<tr><td><b>Scrum Master</b></td><td>The team's effectiveness; helping everyone understand Scrum and removing impediments</td></tr>
<tr><td><b>Developers</b></td><td>Creating a usable Increment each Sprint (anyone doing the work, not only programmers)</td></tr></tbody></table>
<h3>The events</h3>
<ul>
<li><b>Sprint:</b> a fixed period of one month or less in which the work happens. All other events sit inside it.</li>
<li><b>Sprint Planning:</b> what can be delivered this Sprint, and how; it sets the Sprint Goal.</li>
<li><b>Daily Scrum:</b> 15 minutes for the Developers to inspect progress towards the Sprint Goal and adapt the plan.</li>
<li><b>Sprint Review:</b> a working session where the team and stakeholders inspect the result and decide what to adapt next (not a one-way demo).</li>
<li><b>Sprint Retrospective:</b> the team looks at how it worked and picks improvements.</li>
</ul>
<h3>The artefacts and their commitments</h3>
<ul>
<li><b>Product Backlog</b> → committed to the <b>Product Goal</b>.</li>
<li><b>Sprint Backlog</b> → committed to the <b>Sprint Goal</b>.</li>
<li><b>Increment</b> → committed to the <b>Definition of Done</b>: the quality bar a piece of work must meet to count as done.</li>
</ul>
<ul class="key"><li>Scrum Guide (2020): Product Owner, Scrum Master, Developers.</li><li>Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.</li><li>Product Backlog, Sprint Backlog and Increment, with their goals and Definition of Done.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which Scrum element is this?',
          buckets: ['Accountability', 'Event', 'Artefact'],
          items: [
            ['Product Owner', 0, 'One of the three accountabilities.'],
            ['Sprint Retrospective', 1, 'An event for improving how the team works.'],
            ['Product Backlog', 2, 'The ordered list of what is needed.'],
            ['Daily Scrum', 1, 'A 15-minute event for the Developers.'],
            ['Increment', 2, 'The usable result that meets the Definition of Done.'],
            ['Scrum Master', 0, 'Accountable for the team’s effectiveness.'],
          ],
        },
      },
      {
        id: 'j7l2',
        title: 'User stories, estimation and velocity',
        mins: 4,
        html: `
<h3>User stories</h3>
<p>A common way to write backlog items: <b>"As a [type of user], I want [something], so that [benefit]."</b></p>
<p>"As a branch manager, I want a daily collections report by payment mode, so that I can reconcile cash and UPI before closing."</p>
<p>Add <b>acceptance criteria</b>: "Totals match the bank deposit; report available by 8 pm; exportable to Excel."</p>
<h3>Good stories are INVEST</h3>
<p>A checklist created by Bill Wake: <b>I</b>ndependent, <b>N</b>egotiable, <b>V</b>aluable, <b>E</b>stimable, <b>S</b>mall, <b>T</b>estable.</p>
<h3>Relative estimation and velocity</h3>
<p>Many teams estimate stories in <b>story points</b>: relative size compared with other stories, not hours. (Story points are a common team practice; they are not part of the Scrum Guide itself.) <b>Velocity</b> is the number of points a team typically completes per Sprint, which helps forecast.</p>
<ul>
<li>If the team averages 30 points per Sprint and 180 points remain, expect roughly six more Sprints.</li>
<li>Velocity is for the team's own planning, never for comparing teams or judging individuals. Points mean different things in different teams.</li>
</ul>
<ul class="key"><li>Stories: as a user, I want, so that, plus acceptance criteria.</li><li>INVEST: independent, negotiable, valuable, estimable, small, testable.</li><li>Velocity forecasts; it is not a performance score.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Apply it.',
          questions: [
            { q: 'Which is the best user story?', o: ['"Build reports"', '"As a branch manager, I want a daily collections report by payment mode so that I can reconcile cash and UPI before closing"', '"The system shall provide comprehensive, configurable reporting for all branch managers across all twelve branches, with filters and exports"', '"Reports module, phase 2"'], a: 1, w: 'A user, a need and the benefit, ready for acceptance criteria.' },
            { q: 'A team averages 25 points per Sprint. 150 points remain. Roughly how many Sprints?', o: ['4', '6', '10', '25'], a: 1, w: '150 ÷ 25 = 6. Treat it as a forecast range, not a promise.' },
          ],
        },
      },
      {
        id: 'j7l3',
        title: 'Kanban and work-in-progress limits',
        mins: 5,
        html: `
<p>Kanban is a method for managing flow. It suits teams with a steady stream of incoming work, such as support, operations or maintenance, where fixed Sprints feel artificial.</p>
<h3>Three basics</h3>
<ol>
<li><b>Visualise the work:</b> a board with columns such as To do, In progress, Review, Done.</li>
<li><b>Limit work in progress (WIP):</b> for example, no more than 3 cards in "In progress" at once.</li>
<li><b>Manage flow:</b> watch how long items take from start to finish (cycle time) and remove what slows them.</li>
</ol>
<h3>Why WIP limits work</h3>
<p>Starting more work does not finish more work. It spreads attention thin, adds switching time and hides bottlenecks. Little's Law, from queueing theory, says that in a reasonably stable system, average time in the system = average work in progress ÷ average throughput. If your team finishes 10 items a week and has 40 in progress, each item takes about 4 weeks. Cut WIP to 20 and, with the same throughput, items take about 2 weeks.</p>
<h3>Scrum or Kanban?</h3>
<table class="tbl"><thead><tr><th></th><th>Scrum</th><th>Kanban</th></tr></thead><tbody>
<tr><td>Cadence</td><td>Fixed Sprints</td><td>Continuous flow</td></tr>
<tr><td>Roles</td><td>Product Owner, Scrum Master, Developers</td><td>No required roles</td></tr>
<tr><td>Best for</td><td>Building a product in increments</td><td>Steady, unpredictable incoming work</td></tr></tbody></table>
<p>Many teams combine them: Scrum events with a Kanban board and WIP limits.</p>
<div class="apply"><b>Try it at work</b><ol><li>Turn three pieces of upcoming work into user stories with acceptance criteria.</li><li>Draw a simple board (To do, In progress, Review, Done) for your team's work this week.</li><li>Set a WIP limit for In progress and watch what happens to finish times over two weeks.</li></ol></div>
<ul class="key"><li>Visualise work, limit WIP, manage flow.</li><li>Little’s Law: lower WIP means faster delivery at the same throughput.</li><li>Scrum for incremental product work; Kanban for steady flows; mix as needed.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Think in flow.',
          questions: [
            { q: 'A support team finishes about 20 tickets a week and has 60 open in progress. On average, how long does a ticket take?', o: ['1 week', '3 weeks', '6 weeks', '20 weeks'], a: 1, w: 'Little’s Law: 60 ÷ 20 = 3 weeks.' },
            { q: 'Work keeps piling up in "Review". Best Kanban response?', o: ['Start more new work so that the team always stays busy', 'Respect the WIP limit; help clear the review bottleneck', 'Remove the Review column so that work moves straight to Done', 'Add more columns to the board so each stage is visible in detail'], a: 1, w: 'Stop starting, start finishing: swarm the bottleneck.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'According to the Scrum Guide, a Sprint lasts:', o: ['Exactly two weeks', 'One month or less', 'Three months', 'As long as needed'], a: 1, w: 'Fixed length, one month or less.' },
      { q: 'Who is accountable for ordering the Product Backlog?', o: ['Scrum Master', 'Product Owner', 'Developers', 'Project sponsor'], a: 1, w: 'The Product Owner maximises value through the backlog.' },
      { q: 'The commitment for the Increment is the:', o: ['Product Goal', 'Sprint Goal', 'Definition of Done', 'Definition of Ready'], a: 2, w: 'Work counts as done only when it meets the Definition of Done.' },
      { q: 'What is the main purpose of a WIP limit?', o: ['Keep everyone fully busy so no capacity is wasted', 'Finish work faster by cutting multitasking and exposing bottlenecks', 'Slow the team down so quality checks are not skipped', 'Replace planning, since the board decides what is next'], a: 1, w: 'Less in progress, faster flow.' },
    ],
  },
  {
    id: 'j8',
    title: 'People, communication and closing',
    summary: 'RACI, status reports and escalation, working with vendors, go-live and closure, and where this course fits with CAPM and PMP.',
    lessons: [
      {
        id: 'j8l1',
        title: 'Roles and the RACI chart',
        mins: 4,
        html: `
<p>"I thought you were doing that" is one of the most expensive sentences in project management. A <strong>RACI</strong> chart makes roles explicit for each deliverable or decision:</p>
<ul>
<li><b>R</b>esponsible: does the work.</li>
<li><b>A</b>ccountable: owns the outcome and signs off. <b>Only one A per item.</b></li>
<li><b>C</b>onsulted: gives input before the work or decision (two-way).</li>
<li><b>I</b>nformed: kept up to date afterwards (one-way).</li>
</ul>
<table class="tbl"><thead><tr><th>Deliverable</th><th>Arjun (PM)</th><th>Vendor</th><th>Branch accountant</th><th>COO</th></tr></thead><tbody>
<tr><td>Data migration</td><td>A</td><td>R</td><td>C</td><td>I</td></tr>
<tr><td>Migration sign-off</td><td>C</td><td>I</td><td>R</td><td>A</td></tr>
<tr><td>Staff training</td><td>A</td><td>R</td><td>C</td><td>I</td></tr></tbody></table>
<h3>Common RACI problems</h3>
<ul>
<li><b>Two As:</b> nobody truly owns it.</li>
<li><b>No R:</b> nobody does it.</li>
<li><b>Too many Cs:</b> decisions stall waiting for everyone's input.</li>
</ul>
<h3>Leading a team you don't manage</h3>
<p>Project managers often lead people who report to someone else. Your tools are clarity (goals and roles), information (sharing what's happening and why), recognition (credit to individuals and their managers) and removing obstacles quickly.</p>
<ul class="key"><li>RACI: responsible, accountable, consulted, informed.</li><li>Exactly one A per item; every item needs an R.</li><li>Lead through clarity, information, recognition and unblocking.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Fix the RACI.',
          questions: [
            { q: 'Two directors are both marked "A" for go-live approval. What is the problem?', o: ['None; more owners make the decision safer and better checked', 'Nobody truly owns the decision; there should be exactly one A', 'They should both be marked I, and the project manager becomes A', 'It needs more Cs so that both directors are properly consulted first'], a: 1, w: 'One accountable person, so decisions do not fall between two chairs.' },
            { q: 'A deliverable has an A and three Cs but no R. What will happen?', o: ['It will be done quickly, because the A will push it hard', 'Nobody is assigned to do the work, so it is likely to slip', 'The three Cs will share the work between them and finish it', 'Nothing, since the A is accountable and will make sure it gets done'], a: 1, w: 'Every item needs someone responsible for doing it.' },
          ],
        },
      },
      {
        id: 'j8l2',
        title: 'Status reports, escalation and vendors',
        mins: 4,
        html: `
<h3>A one-page status report</h3>
<ol>
<li><b>Overall status</b> (RAG: red, amber, green) with a one-line reason.</li>
<li><b>Progress since last report</b> and milestones coming up.</li>
<li><b>Key numbers:</b> schedule and cost (SPI and CPI if you use earned value).</li>
<li><b>Top risks and issues</b> with owners.</li>
<li><b>Decisions or help needed,</b> from whom, by when.</li>
</ol>
<h3>Honest RAG</h3>
<p>Agree what each colour means at the start, for example: <b>Green</b> = on track; <b>Amber</b> = at risk, recoverable within the team; <b>Red</b> = needs sponsor action. "Watermelon" projects, green outside and red inside, are the result of vague definitions and fear of bad news.</p>
<h3>Escalating well</h3>
<p>Escalate when a problem is outside your authority or will hit a key milestone. Bring: what happened, the impact, the options and your recommendation. Escalating early is a skill, not a failure.</p>
<h3>Working with vendors</h3>
<ul>
<li>A clear <b>statement of work (SOW)</b>: deliverables, acceptance criteria, timeline, payment milestones.</li>
<li><b>Pay against accepted deliverables,</b> not just time passed.</li>
<li>Regular joint reviews; treat the vendor's team as part of the project, while holding them to the contract.</li>
</ul>
<ul class="key"><li>One page: RAG and reason, progress, numbers, risks, decisions needed.</li><li>Define RAG precisely to avoid watermelon reporting.</li><li>Escalate early with options; tie vendor payments to accepted deliverables.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Green, amber or red (using the definitions in this lesson)?',
          buckets: ['Green', 'Amber', 'Red'],
          items: [
            ['All milestones on track, no significant risks', 0, 'On track.'],
            ['Migration is a week behind, but the team can recover it by adding weekend testing it controls', 1, 'At risk, recoverable within the team.'],
            ['The vendor will miss go-live by a month unless the sponsor approves extra budget', 2, 'Needs sponsor action.'],
          ],
        },
      },
      {
        id: 'j8l3',
        title: 'Go-live, closing and your next step',
        mins: 5,
        html: `
<h3>Go-live readiness</h3>
<p>Before switching over, run a go/no-go check: UAT passed, data reconciled, users trained, support rota ready, a rollback plan tested, and the sponsor's sign-off. Go live in waves where you can (a pilot, then groups of branches) so problems surface small.</p>
<h3>Closing the project</h3>
<ol>
<li><b>Confirm acceptance</b> of all deliverables in writing.</li>
<li><b>Hand over</b> to operations: support contacts, documentation, open issues.</li>
<li><b>Close contracts</b> and release the team, with thanks and feedback for their managers.</li>
<li><b>Lessons learned:</b> what to repeat, what to change. Store them where the next project will find them.</li>
<li><b>Measure benefits later:</b> the business case promised outcomes (reporting in 2 days). Check them after three to six months.</li>
</ol>
<h3>Tools and AI</h3>
<p>Jira, Trello, Asana, Microsoft Project or a well-built spreadsheet all work; the discipline matters more than the tool. AI assistants can draft charters, risk lists, status reports and meeting summaries quickly. Check them, because AI does not know your project's real dependencies, politics or commitments.</p>
<h3>Certifications</h3>
<p>PMI offers the <b>CAPM</b> (Certified Associate in Project Management) for those starting out and the <b>PMP</b> (Project Management Professional), which requires documented project-leadership experience (36 months with a bachelor’s degree). Both require formal project management education before you apply: at least 23 hours for CAPM and 35 hours for PMP (an active CAPM waives the PMP hours). Check PMI’s current rules, which tightened for live training from 1 December 2026. This course follows the same core ground as the PMBOK Guide, but it is not a PMI-accredited exam-prep course.</p>
<div class="case"><b>Arjun, at close</b>All 12 branches went live by 14 July, two weeks after the original date and within 6% of budget, through an openly approved re-baseline. Three months later, month-end reporting takes 2 days, and billing errors are at 0.4%. The lessons-learned note leads with: "Run a full test migration two months before go-live."</div>
<div class="apply"><b>Try it at work</b><ol><li>Draw a RACI for your five most important deliverables. Check: one A each, an R for each.</li><li>Write this week's one-page status report with agreed RAG definitions.</li><li>Hold a 30-minute lessons-learned session on a recently finished piece of work and store the notes where others can find them.</li></ol></div>
<ul class="key"><li>Go/no-go checklist, rollback plan, waves.</li><li>Close with acceptance, handover, contract closure, lessons learned and later benefit checks.</li><li>CAPM for beginners, PMP for experienced PMs; this course is PMBOK-aligned, not PMI-accredited.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Close it properly.',
          questions: [
            { q: 'Which item belongs on a go/no-go checklist?', o: ['The team celebration date', 'A tested rollback plan', 'The next project’s budget approval', 'Office space for the next project team'], a: 1, w: 'If go-live fails, you need a safe way back.' },
            { q: 'The business case promised reporting in 2 days. When should you check whether that benefit was achieved?', o: ['On go-live day, when the system is switched on', 'A few months after go-live, in normal use', 'At project closure, before the team is released and thanked', 'Before the project starts, during the business case review'], a: 1, w: 'Benefits show up in operations, after the project ends.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In RACI, how many people should be Accountable for each item?', o: ['None', 'Exactly one', 'At least two', 'Everyone'], a: 1, w: 'One owner prevents decisions falling between people.' },
      { q: 'A "watermelon" project is one that:', o: ['Is ahead of schedule but has hidden cost overruns', 'Reports green on the outside while it is really red, in trouble, on the inside', 'Uses agile inside and predictive governance outside', 'Has a green budget but a red schedule, reported openly'], a: 1, w: 'Precise RAG definitions and honest reporting prevent it.' },
      { q: 'What is the best basis for paying a vendor?', o: ['Time passed, at the monthly rate agreed in the contract', 'Accepted deliverables, checked against the acceptance criteria in the statement of work', 'Hours logged by the vendor team, checked against timesheets', 'Their invoice amount, once the project manager has approved it'], a: 1, w: 'Pay for value delivered and accepted.' },
      { q: 'Which certification requires documented project-leadership experience?', o: ['CAPM', 'PMP', 'Neither', 'Both equally'], a: 1, w: 'CAPM is entry-level; PMP requires experience.' },
    ],
  },
];
