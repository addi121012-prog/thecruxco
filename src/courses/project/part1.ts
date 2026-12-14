import type { Module } from '../types';

// Project Management: Plan, Deliver, Succeed. Modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 'j1',
    title: 'Projects and how to run them',
    summary: 'What makes work a project, the constraints every project lives with, and choosing between predictive, agile and hybrid approaches.',
    lessons: [
      {
        id: 'j1l1',
        title: 'What a project is, and what a project manager does',
        mins: 5,
        html: `
<p>A <strong>project</strong> is temporary work to create something unique: a new branch, a software rollout, a product launch, a wedding. It has a start and an end. <strong>Operations</strong>, by contrast, is the ongoing work that keeps things running: billing customers every month, running the branch once it is open. Related projects managed together for shared benefits form a <strong>programme</strong>; all the projects and programmes an organisation chooses to fund form its <strong>portfolio</strong>.</p>
<p>The project manager owns <em>how</em> the work gets delivered: planning, coordinating people, tracking progress, managing risk and keeping everyone informed. (The <em>product</em> manager owns what to build and why; the two roles work closely but are different.)</p>
<h3>The constraints every project lives with</h3>
<p>The classic picture is a triangle of <b>scope</b> (what you deliver), <b>time</b> and <b>cost</b>, with <b>quality</b> in the middle. Change one and the others move. Want it sooner? You will need more money, less scope, or you will put quality at risk. Modern guidance adds risk, resources and benefits, but the core trade-off holds.</p>
<h3>The standard behind this course</h3>
<p>The Project Management Institute (PMI) publishes <i>A Guide to the Project Management Body of Knowledge</i> (the PMBOK Guide). Its Eighth Edition, released in November 2025, is organised around six principles: adopt a holistic view, focus on value, embed quality, lead accountably, integrate sustainability and build empowered teams. It also covers seven performance domains: governance, scope, schedule, finance, stakeholders, resources and risk. This course follows the same ground in plain language.</p>
<div class="case"><b>Running case: Arjun</b>Throughout this course you will follow Arjun, who has been asked to roll out a new billing and reporting system across 12 branches of a diagnostics lab chain in Maharashtra in six months (a made-up company, built from real situations). The software exists; the project is to configure it, migrate data, train 180 staff and switch over without disrupting patients.</div>
<ul class="key"><li>Projects are temporary and unique; operations are ongoing.</li><li>Scope, time and cost trade off against each other, with quality at stake.</li><li>PMBOK Eighth Edition (2025): six principles, seven performance domains.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Project or operations?',
          buckets: ['Project', 'Operations'],
          items: [
            ['Opening a new lab branch in Nashik', 0, 'Temporary and unique, with a clear end.'],
            ['Processing patient bills every day', 1, 'Ongoing, repeated work.'],
            ['Migrating five years of records to the new system', 0, 'A one-time piece of work.'],
            ['Monthly payroll', 1, 'Repeats every month.'],
            ['Training 180 staff on the new billing screens before go-live', 0, 'A defined effort with an end date.'],
          ],
        },
      },
      {
        id: 'j1l2',
        title: 'Predictive, agile or hybrid?',
        mins: 4,
        html: `
<table class="tbl"><thead><tr><th></th><th>Predictive (often called waterfall)</th><th>Agile</th></tr></thead><tbody>
<tr><td><b>Planning</b></td><td>Plan most of the work up front</td><td>Plan a little, then adjust every few weeks</td></tr>
<tr><td><b>Delivery</b></td><td>In phases: requirements → design → build → test → launch</td><td>Small working pieces every 1 to 4 weeks</td></tr>
<tr><td><b>Change</b></td><td>Controlled through formal change requests</td><td>Expected and welcomed between cycles</td></tr>
<tr><td><b>Suits</b></td><td>Clear, stable requirements; high cost of change (construction, regulated rollouts)</td><td>Uncertain requirements; fast feedback possible (new apps, digital products)</td></tr></tbody></table>
<h3>Hybrid: what most real projects do</h3>
<p>Many organisations fix the big things (budget, go-live date, regulatory milestones) and work in short agile cycles inside them. A bank might plan a branch-network rollout predictively while the mobile app team works in two-week sprints.</p>
<h3>How to choose</h3>
<ul>
<li><b>How well do we know what is needed?</b> Clear → predictive. Unclear → agile.</li>
<li><b>How expensive is changing course later?</b> Very expensive (concrete, contracts, regulators) → predictive.</li>
<li><b>Can users try early pieces?</b> Yes → agile gets value from their feedback.</li>
</ul>
<div class="case"><b>Arjun</b>The go-live date and the 12-branch sequence are fixed by the business, so Arjun plans those predictively. The custom reports, which branch managers will only understand once they see them, are built in two-week cycles with feedback from two pilot branches. That is hybrid.</div>
<ul class="key"><li>Predictive: plan up front, deliver in phases, control change.</li><li>Agile: short cycles, welcome change, get feedback early.</li><li>Choose by certainty of requirements and the cost of change; hybrid is common.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which approach fits best?',
          buckets: ['Predictive', 'Agile', 'Hybrid'],
          items: [
            ['Building a new hospital wing to approved architectural plans', 0, 'Clear requirements and very costly changes.'],
            ['A start-up testing a new app feature with users every two weeks', 1, 'Uncertain needs and quick feedback.'],
            ['A fixed-date regulatory system rollout where the reports are still being designed with users', 2, 'Fixed milestones, flexible work inside them.'],
            ['Upgrading every office’s network switches to a set specification', 0, 'Well understood and repeatable.'],
          ],
        },
      },
      {
        id: 'j1l3',
        title: 'Why projects fail, and what good PMs do differently',
        mins: 4,
        html: `
<p>Projects rarely fail because of one dramatic event. They fail through a pile-up of small, predictable problems that nobody acted on early.</p>
<table class="tbl"><thead><tr><th>Common cause</th><th>What it looks like</th><th>Prevention (and the module)</th></tr></thead><tbody>
<tr><td>Unclear goals</td><td>Each stakeholder thinks the project delivers something different</td><td>Charter and success criteria (Module 2)</td></tr>
<tr><td>Scope creep</td><td>"Small" additions every week, no change in date or budget</td><td>Clear scope and change control (Module 3)</td></tr>
<tr><td>Optimistic plans</td><td>Estimates that assume nothing goes wrong</td><td>Dependencies, ranges, buffers (Module 4)</td></tr>
<tr><td>Late bad news</td><td>Status is green for months, then suddenly red</td><td>Earned value and honest reporting (Modules 5, 8)</td></tr>
<tr><td>Ignored risks</td><td>The thing everyone worried about happens</td><td>A living risk register (Module 6)</td></tr>
<tr><td>Weak engagement</td><td>Users resist the change at go-live</td><td>Stakeholder engagement and training (Modules 2, 8)</td></tr></tbody></table>
<h3>Habits of strong project managers</h3>
<ul>
<li>They write things down: decisions, assumptions, owners and dates.</li>
<li>They raise problems early, with options.</li>
<li>They spend real time with stakeholders, not just with the plan.</li>
<li>They protect the team from constant changes in direction.</li>
</ul>
<div class="apply"><b>Try it at work</b><ol><li>Pick a piece of work you are involved in. Write whether it is a project or operations, and why.</li><li>Decide whether it suits predictive, agile or hybrid, using the three questions from lesson 2.</li><li>List which of the six failure causes it is most exposed to.</li></ol><em>No project at work? Plan a personal one, such as moving house or organising a family event.</em></div>
<ul class="key"><li>Most failures are a pile-up of small, predictable problems.</li><li>Clear goals, controlled scope, realistic plans, honest status, managed risk.</li><li>Write it down and raise problems early.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which cause, and which fix?',
          questions: [
            { q: 'Every week a branch manager asks Arjun for "one more small report". No dates or budgets change. This is:', o: ['Good stakeholder engagement worth encouraging', 'Scope creep: route requests through change control and assess their impact', 'Normal, since no date or budget has moved', 'A schedule risk only, for the risk register'], a: 1, w: 'Unmanaged additions quietly sink the date and budget.' },
            { q: 'A project has reported "green" for four months, and suddenly reports it will be three months late. What was most likely missing?', o: ['A larger team, so that the work could have kept pace with the plan', 'Objective progress tracking (such as earned value) and honest, early reporting', 'More frequent status meetings with the sponsor and the steering group', 'A detailed Gantt chart with every task broken down to the day'], a: 1, w: 'Earned value and clear status rules expose slippage early.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which is a project rather than operations?', o: ['Running the daily customer support desk in the new city', 'Launching a new product in a new city', 'Processing monthly payroll for all staff in every branch', 'Routine quarterly maintenance of the branch equipment'], a: 1, w: 'Temporary, unique work with an end date.' },
      { q: 'If a sponsor wants the same scope delivered sooner, what usually has to give?', o: ['Nothing, if the team is told the new date clearly enough', 'Cost goes up or quality is put at risk, because more work must fit in less time', 'Scope automatically grows to fill the time available', 'Risk disappears, because there is less time for things to go wrong'], a: 1, w: 'Scope, time and cost trade off; quality sits in the middle.' },
      { q: 'An agile approach suits best when:', o: ['Requirements are fixed and any later change is very costly', 'Requirements are uncertain and users can give quick feedback', 'There is a legal contract for a fixed and fully approved design', 'The team is very large, spread out and rarely meets real users'], a: 1, w: 'Short cycles with feedback reduce the risk of building the wrong thing.' },
      { q: 'Which is one of the six principles in the PMBOK Guide, Eighth Edition?', o: ['Minimise documentation', 'Focus on value', 'Follow a fixed life cycle', 'Plan everything up front'], a: 1, w: 'The six: holistic view, value, quality, accountable leadership, sustainability, empowered teams.' },
    ],
  },
  {
    id: 'j2',
    title: 'Starting right: business case, charter and stakeholders',
    summary: 'Why the project exists, what success means, who has a stake in it, and the one-page charter that authorises it.',
    lessons: [
      {
        id: 'j2l1',
        title: 'Business case and success criteria',
        mins: 4,
        html: `
<p>Before planning tasks, be clear why the project exists. The <strong>business case</strong> explains the problem, the expected benefits and the cost, so leaders can decide whether it is worth doing.</p>
<h3>A short business case</h3>
<ol>
<li><b>Problem or opportunity:</b> "Branches use three different billing systems, so month-end reporting takes 9 days and errors cost about ₹18 lakh a year in write-offs."</li>
<li><b>Options considered:</b> do nothing, patch the old systems, roll out one new system.</li>
<li><b>Recommended option, cost and benefits:</b> ₹1.2 crore one-time; saves about ₹40 lakh a year; reporting in 2 days.</li>
<li><b>Risks and assumptions:</b> data quality, staff adoption.</li>
</ol>
<h3>Success criteria: how you will know it worked</h3>
<p>Write them before you start, and make them measurable:</p>
<ul>
<li>All 12 branches live on the new system by 30 June.</li>
<li>Month-end reporting done in 2 working days or less by September.</li>
<li>Billing errors below 0.5% of invoices in the first three months.</li>
<li>Within a budget of ₹1.2 crore, plus or minus 10%.</li>
</ul>
<div class="note"><b>Output versus outcome</b>"System installed" is an output. "Reporting in 2 days and fewer errors" is an outcome, the reason the project exists. PMBOK's "focus on value" principle asks you to manage towards the outcome, not just finish the outputs.</div>
<ul class="key"><li>The business case says why: problem, options, cost, benefits, risks.</li><li>Agree measurable success criteria before starting.</li><li>Manage towards outcomes, not just outputs.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Output or outcome?',
          buckets: ['Output', 'Outcome'],
          items: [
            ['New billing software installed in all branches', 0, 'A thing delivered.'],
            ['Month-end reporting time cut from 9 days to 2', 1, 'The benefit the project is for.'],
            ['180 staff attended training', 0, 'An activity completed.'],
            ['Billing errors fall below 0.5% of invoices', 1, 'A measurable improvement in results.'],
          ],
        },
      },
      {
        id: 'j2l2',
        title: 'Stakeholders: find them, map them, engage them',
        mins: 4,
        html: `
<p>A <strong>stakeholder</strong> is anyone who affects the project or is affected by it. Missing one important stakeholder is one of the fastest ways to get a project blocked late.</p>
<h3>1. Identify</h3>
<p>Brainstorm widely: sponsor, users, their managers, IT, finance, vendors, regulators, customers, unions or staff representatives. Ask each person you meet: "Who else should I talk to?"</p>
<h3>2. Map on power and interest</h3>
<table class="tbl"><thead><tr><th></th><th>Low interest</th><th>High interest</th></tr></thead><tbody>
<tr><td><b>High power</b></td><td><b>Keep satisfied:</b> brief, focused updates; no surprises (e.g. CFO)</td><td><b>Manage closely:</b> involve in key decisions (e.g. sponsor, COO)</td></tr>
<tr><td><b>Low power</b></td><td><b>Monitor:</b> light-touch updates</td><td><b>Keep informed:</b> regular updates, listen to concerns (e.g. front-desk staff)</td></tr></tbody></table>
<h3>3. Engage</h3>
<p>For each key stakeholder, note what they care about, what they fear, and how and how often you will communicate with them. Positions change: the person neutral today can become a blocker when the change reaches their team.</p>
<div class="case"><b>Arjun</b>Arjun nearly misses the lab technicians' supervisor. The new system changes how test results are linked to bills, adding two clicks per sample. A 20-minute meeting early on, and one change to the screen design, turns a likely opponent into the project's champion at the branches.</div>
<ul class="key"><li>Stakeholders are anyone who affects or is affected by the project.</li><li>Map on power and interest; engage each quadrant differently.</li><li>Track what each key person cares about and fears, and revisit it.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Where does each stakeholder sit on the power-interest grid?',
          buckets: ['Manage closely', 'Keep satisfied', 'Keep informed', 'Monitor'],
          items: [
            ['The COO who sponsors the project and will be judged on it', 0, 'High power, high interest.'],
            ['The CFO, who controls budgets but is not following the rollout', 1, 'High power, lower interest: keep them satisfied.'],
            ['Front-desk billing staff who will use the system daily', 2, 'Very interested, little formal power.'],
            ['The landlord of one branch building', 3, 'Low power and low interest in this project.'],
          ],
        },
      },
      {
        id: 'j2l3',
        title: 'The project charter',
        mins: 4,
        html: `
<p>The <strong>project charter</strong> is a short document, often one or two pages, that formally starts the project and gives the project manager authority to use resources. When there is confusion later, the charter is what everyone goes back to.</p>
<h3>What goes in it</h3>
<table class="tbl"><thead><tr><th>Section</th><th>Arjun's example</th></tr></thead><tbody>
<tr><td>Purpose</td><td>One billing and reporting system across all branches, to cut reporting time and errors</td></tr>
<tr><td>Objectives and success criteria</td><td>12 branches live by 30 June; reporting in 2 days; errors below 0.5%</td></tr>
<tr><td>High-level scope</td><td>In: billing, reports, data migration, training. Out: lab equipment integration (next phase)</td></tr>
<tr><td>Key milestones</td><td>Pilot live 15 March; all branches live 30 June</td></tr>
<tr><td>Budget</td><td>₹1.2 crore</td></tr>
<tr><td>Key risks and assumptions</td><td>Vendor available on time; branch data can be cleaned</td></tr>
<tr><td>Roles</td><td>Sponsor: COO. Project manager: Arjun, with authority to assign the core team</td></tr>
<tr><td>Approval</td><td>Signed by the sponsor</td></tr></tbody></table>
<div class="note"><b>Write the "out of scope" line</b>Saying explicitly what the project will not do prevents many future arguments. "Lab equipment integration is not part of this project" is worth more than a page of in-scope detail.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write a one-page charter for your project: purpose, success criteria, scope in and out, milestones, budget, risks, roles.</li><li>List at least ten stakeholders and place each on the power-interest grid.</li><li>Book a short conversation with the one stakeholder you know least about.</li></ol></div>
<ul class="key"><li>The charter authorises the project and the PM.</li><li>Purpose, objectives, scope in and out, milestones, budget, risks, roles.</li><li>Always write what is out of scope.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Charter decisions.',
          questions: [
            { q: 'Who should sign the project charter?', o: ['The newest team member', 'The project sponsor', 'The vendor', 'Nobody; it is informal'], a: 1, w: 'The sponsor authorises the project and the PM’s use of resources.' },
            { q: 'Two months in, a director insists lab equipment integration "was always part of this". What helps most?', o: ['Agreeing to add it, but asking for the date to stay the same', 'The signed charter showing it out of scope, plus change control', 'Asking the sponsor to overrule the director without discussing it', 'Starting the work quietly so that the director stays supportive'], a: 1, w: 'A clear out-of-scope line turns an argument into a change request with a real cost and date.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What does a business case explain?', o: ['The detailed schedule of tasks and owners', 'Why the project is worth doing: problem, options, cost and benefits', 'The rules for approving changes once work starts', 'Who is responsible and accountable for each deliverable'], a: 1, w: 'It supports the decision to invest. Schedules, change rules and RACI come later, in planning.' },
      { q: 'Which is a measurable success criterion?', o: ['A better billing experience for patients and branch staff', 'Month-end reporting in 2 working days by September', 'Happy, well-trained staff who like the new system', 'Modern, cloud-based technology across all twelve branches'], a: 1, w: 'It has a measure and a date.' },
      { q: 'A stakeholder with high power and low interest should be:', o: ['Managed closely', 'Kept satisfied', 'Kept informed', 'Ignored'], a: 1, w: 'Brief, focused updates and no surprises.' },
      { q: 'What formally authorises a project and its manager?', o: ['The Gantt chart', 'The project charter', 'The risk register', 'The kick-off meeting minutes'], a: 1, w: 'The sponsor-signed charter.' },
    ],
  },
  {
    id: 'j3',
    title: 'Scope: requirements, WBS and change control',
    summary: 'Turning goals into requirements, breaking work into a work breakdown structure, and keeping scope creep under control.',
    lessons: [
      {
        id: 'j3l1',
        title: 'Collecting requirements',
        mins: 4,
        html: `
<p>Requirements describe what the project must deliver for the stakeholders to be satisfied. Unclear requirements are behind a large share of rework, delay and disappointment.</p>
<h3>Ways to collect them</h3>
<ul>
<li><b>Interviews</b> with key users and managers.</li>
<li><b>Workshops</b> that bring different groups together to agree.</li>
<li><b>Observation:</b> watch people do the current process. What they do often differs from what they say.</li>
<li><b>Existing documents:</b> current reports, forms, regulations.</li>
<li><b>Prototypes:</b> show a mock-up and ask "is this right?"</li>
</ul>
<h3>Write them so they can be tested</h3>
<table class="tbl"><thead><tr><th>Weak</th><th>Testable</th></tr></thead><tbody>
<tr><td>The system should be fast</td><td>A bill for up to 20 tests is generated in under 3 seconds</td></tr>
<tr><td>Reports should be easy</td><td>A branch manager can produce the daily collection report in 3 clicks</td></tr>
<tr><td>Handle GST correctly</td><td>Each bill line carries the GST treatment finance has defined (diagnostic tests by a clinical establishment are generally exempt; any taxable items are taxed at the configured rate), checked on 50 sample bills signed off by finance</td></tr></tbody></table>
<h3>Prioritise with MoSCoW</h3>
<p>Label each requirement <b>Must</b> have, <b>Should</b> have, <b>Could</b> have, or <b>Won't</b> have this time. When time runs short, everyone already knows what gets cut.</p>
<ul class="key"><li>Interview, run workshops, observe, read documents, prototype.</li><li>Write requirements that can be tested.</li><li>Use MoSCoW so cuts are agreed in advance.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Testable or vague?',
          buckets: ['Testable', 'Vague'],
          items: [
            ['"The system should be user-friendly"', 1, 'No way to test it.'],
            ['"A receptionist can register a walk-in patient in under 2 minutes"', 0, 'Measurable and testable.'],
            ['"Reports must be accurate"', 1, 'Accurate against what, measured how?'],
            ['"The daily collection report totals match the bank deposit to the rupee"', 0, 'A clear test.'],
          ],
        },
      },
      {
        id: 'j3l2',
        title: 'The work breakdown structure (WBS)',
        mins: 4,
        html: `
<p>A <strong>work breakdown structure</strong> breaks the whole project into smaller pieces of deliverable work, level by level, until each piece is small enough to estimate, assign and track. It is the backbone of the schedule, the budget and the risk list.</p>
<h3>Example (top two levels)</h3>
<ol>
<li><b>Project management:</b> plans, status reports, governance</li>
<li><b>System configuration:</b> billing rules, tax setup, user roles</li>
<li><b>Data migration:</b> extract, clean, load, verify</li>
<li><b>Reports:</b> daily collections, month-end, management dashboard</li>
<li><b>Training:</b> materials, trainer sessions, branch sessions</li>
<li><b>Go-live:</b> pilot branch, rollout waves, support</li>
</ol>
<h3>Rules for a good WBS</h3>
<ul>
<li><b>The 100% rule:</b> the WBS includes all of the work, and only the work, in the project scope. If it is not in the WBS, it is not in the project.</li>
<li><b>Deliverables, not just activities:</b> name things ("Data migration verified") rather than vague effort ("Work on data").</li>
<li><b>Lowest level = work package:</b> small enough to estimate with confidence. A common rule of thumb is that one person or team can finish it in a few days to two weeks.</li>
<li><b>Build it with the team.</b> The people doing the work know what it really involves.</li>
</ul>
<div class="note"><b>Don't forget project management itself</b>Planning, meetings, reporting and coordination take real time. Give them their own branch in the WBS, or your estimates will be short.</div>
<ul class="key"><li>A WBS breaks all the scope into deliverable pieces.</li><li>100% rule: all the work, and only the work.</li><li>Work packages small enough to estimate; build it with the team.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Apply the WBS rules.',
          questions: [
            { q: 'Arjun’s WBS has configuration, migration, reports and go-live, but no training. Staff training is in scope. What rule is broken?', o: ['MoSCoW: training must have been labelled Won’t have', 'The 100% rule: all in-scope work must appear in the WBS', 'Critical path: training has float, so it can be left out', 'Earned value: training has no budget assigned to it yet'], a: 1, w: 'Missing work means missing time and budget.' },
            { q: 'Which is the better lowest-level WBS item?', o: ['"Data migration phase: all branches, all records"', '"Branch 1 to 4 patient records migrated and reconciled"', '"Work on the data migration until the vendor and team are happy"', '"Phase 2: everything after the pilot go-live"'], a: 1, w: 'A specific deliverable that can be estimated and checked.' },
          ],
        },
      },
      {
        id: 'j3l3',
        title: 'Scope creep and change control',
        mins: 5,
        html: `
<p>Change is normal. Unmanaged change is what sinks projects. <strong>Scope creep</strong> is the slow growth of scope without matching changes to time, budget or resources.</p>
<h3>A simple change control process</h3>
<ol>
<li><b>Log the request:</b> who asked, what, and why.</li>
<li><b>Assess the impact</b> on scope, schedule, cost, quality and risk.</li>
<li><b>Decide:</b> the sponsor or a change board approves, rejects or defers it, based on the impact.</li>
<li><b>Update</b> the plan, budget and WBS if approved, and tell everyone affected.</li>
</ol>
<h3>Make change visible, not difficult</h3>
<p>The aim is not to say no. It is to make the trade-off clear: "Yes, we can add the referral-doctor commission report. It adds two weeks and ₹3 lakh, or we can drop the dashboard redesign to keep the date. Which do you prefer?"</p>
<h3>Watch for gold-plating</h3>
<p>Scope creep does not only come from stakeholders. <b>Gold-plating</b> is when the team adds extras nobody asked for, "because it would be nice". It uses time and adds risk without agreed value.</p>
<div class="case"><b>Arjun</b>In month two, Arjun logs eleven change requests. Four are approved with date or budget changes, five are deferred to phase two, and two are rejected. Because every decision is logged with its impact, nobody is surprised when the plan shifts by one week.</div>
<div class="apply"><b>Try it at work</b><ol><li>Rewrite five requirements so each can be tested, and label them with MoSCoW.</li><li>Draft a two-level WBS with your team, including project management itself.</li><li>Set up a simple change log: request, impact, decision, date.</li></ol></div>
<ul class="key"><li>Scope creep is change without matching time, cost or resources.</li><li>Log, assess impact, decide, update and communicate.</li><li>Show the trade-off rather than just saying no; avoid gold-plating.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Is this controlled change, scope creep or gold-plating?',
          buckets: ['Controlled change', 'Scope creep', 'Gold-plating'],
          items: [
            ['A new report is approved by the sponsor with a two-week extension recorded in the plan', 0, 'Assessed, decided and reflected in the plan.'],
            ['A manager emails a developer directly to "quickly add" three fields, with no change to the date', 1, 'Unlogged additions with no impact assessment.'],
            ['A developer adds animated charts nobody asked for, delaying testing by a week', 2, 'Extras the team chose to add.'],
            ['A request is logged, assessed at ₹2 lakh, and deferred to phase two by the change board', 0, 'Managed through the process.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which requirement is testable?', o: ['"The app must be intuitive and easy for every user at every branch"', '"A bill for up to 20 tests is generated in under 3 seconds"', '"Reports should look modern and professional"', '"Performance must be good, even at peak hours"'], a: 1, w: 'It has a measurable pass or fail.' },
      { q: 'The 100% rule of a WBS means:', o: ['Every task is 100% complete before the next one starts', 'The WBS contains all the work in scope, and nothing outside it', 'The team is allocated to the project for 100% of its working time', 'All estimates are 100% certain before the baseline is approved'], a: 1, w: 'If it is not in the WBS, it is not in the project.' },
      { q: 'What should happen first when a stakeholder requests a change?', o: ['Start it if it looks small, and tell the sponsor afterwards', 'Log it and assess its impact on scope, time, cost and risk', 'Reject it, because the scope has been signed off', 'Ask the sponsor to approve it straight away'], a: 1, w: 'Then the right person decides with the facts. Approving or rejecting before the impact is known is guessing.' },
      { q: 'Team members adding features nobody requested is called:', o: ['Change control', 'Gold-plating', 'Critical path', 'MoSCoW'], a: 1, w: 'It consumes time and adds risk without agreed value.' },
    ],
  },
];
