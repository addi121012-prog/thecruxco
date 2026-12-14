import type { Module } from '../types';

// Project Management: Plan, Deliver, Succeed. Modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 'j4',
    title: 'Schedule: dependencies, critical path and estimates',
    summary: 'Sequencing activities, finding the critical path, estimating with ranges, and building a schedule people believe.',
    lessons: [
      {
        id: 'j4l1',
        title: 'Activities and dependencies',
        mins: 4,
        html: `
<p>To build a schedule, break work packages into activities, then work out which must happen before which.</p>
<h3>Types of dependency</h3>
<table class="tbl"><thead><tr><th>Type</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Finish-to-start</b> (most common)</td><td>B cannot start until A finishes</td><td>Train staff only after the system is configured</td></tr>
<tr><td><b>Start-to-start</b></td><td>B cannot start until A starts</td><td>Testing can start once migration starts</td></tr>
<tr><td><b>Finish-to-finish</b></td><td>B cannot finish until A finishes</td><td>Documentation finishes when configuration finishes</td></tr></tbody></table>
<h3>Hard and soft logic</h3>
<ul>
<li><b>Mandatory:</b> built into the nature of the project's own work. You cannot verify data that has not been migrated.</li>
<li><b>Discretionary:</b> a team preference. "We'd like the pilot to finish before training others." Useful to know, because these can be changed to save time.</li>
<li><b>External:</b> depends on someone outside the project, like a vendor delivery or a regulator's approval. Such a link may also be unavoidable, but label it external first: you cannot control it, so it carries the most risk and needs a named contact and a chase date.</li>
</ul>
<h3>Milestones</h3>
<p>A milestone is a significant point with zero duration: "Pilot branch live", "All data migrated". Leaders track milestones; teams track activities.</p>
<ul class="key"><li>Break work into activities and link them with dependencies.</li><li>Finish-to-start is most common; know which links are mandatory, discretionary or external.</li><li>Milestones mark key points for leaders.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'What kind of dependency is this?',
          buckets: ['Mandatory', 'Discretionary', 'External'],
          items: [
            ['Data must be migrated before it can be verified', 0, 'You cannot verify what does not exist yet.'],
            ['The team prefers to finish the pilot before training other branches', 1, 'A choice that could be changed if needed.'],
            ['Configuration can start only after the vendor delivers the licence keys', 2, 'Depends on someone outside the project.'],
            ['Go-live needs the regulator’s approval of the new invoice format', 2, 'An outside party controls it.'],
          ],
        },
      },
      {
        id: 'j4l2',
        title: 'The critical path',
        mins: 4,
        html: `
<p>The <strong>critical path</strong> is the longest chain of dependent activities from start to finish. It sets the shortest possible project duration. Any delay to a critical activity delays the whole project.</p>
<h3>A small example</h3>
<table class="tbl"><thead><tr><th>Activity</th><th>Duration</th><th>Depends on</th></tr></thead><tbody>
<tr><td>A: Configure system</td><td>3 weeks</td><td>—</td></tr>
<tr><td>B: Migrate data</td><td>5 weeks</td><td>A</td></tr>
<tr><td>C: Prepare training</td><td>4 weeks</td><td>A</td></tr>
<tr><td>D: Pilot go-live</td><td>2 weeks</td><td>B and C</td></tr></tbody></table>
<p>Two paths run from start to finish:</p>
<ul>
<li>A → B → D = 3 + 5 + 2 = <b>10 weeks</b></li>
<li>A → C → D = 3 + 4 + 2 = 9 weeks</li>
</ul>
<p>The critical path is A → B → D, so the project takes 10 weeks. Activity C has <b>1 week of float</b> (slack): it can slip by one week without delaying the end.</p>
<h3>Why it matters</h3>
<ul>
<li>Focus attention and your best people on critical activities.</li>
<li>To finish sooner, you must shorten critical activities. Speeding up C saves nothing.</li>
<li>Ways to shorten: add people where work can be split (<b>crashing</b>, which costs more) or run activities in parallel that were planned in sequence (<b>fast-tracking</b>, which adds risk).</li>
<li>The critical path can change as work progresses. Recheck it regularly.</li>
</ul>
<ul class="key"><li>Critical path = longest chain of dependent work = shortest project duration.</li><li>Float is how far a non-critical activity can slip.</li><li>Shorten the project only by shortening critical activities (crash or fast-track).</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Work out the path.',
          questions: [
            { q: 'Activities: P (2 weeks) then Q (6 weeks); and separately P then R (3 weeks) then S (2 weeks). Q and S must both finish before T (1 week). How long is the project?', o: ['8 weeks', '9 weeks', '14 weeks', '6 weeks'], a: 1, w: 'P-Q-T = 2+6+1 = 9; P-R-S-T = 2+3+2+1 = 8. The longest path, 9 weeks, sets the duration.' },
            { q: 'In that project, how much float does the R-S chain have?', o: ['0 weeks', '1 week', '3 weeks', '6 weeks'], a: 1, w: 'Its path is 8 weeks against the critical 9, so it can slip 1 week.' },
          ],
        },
      },
      {
        id: 'j4l3',
        title: 'Estimating honestly',
        mins: 4,
        html: `
<p>Most schedules are late before they start, because the estimates assumed everything would go right. Psychologists Daniel Kahneman and Amos Tversky called this the <strong>planning fallacy</strong>: people underestimate how long their own tasks will take, even when they know similar tasks ran late before.</p>
<h3>Techniques that help</h3>
<table class="tbl"><thead><tr><th>Technique</th><th>How</th></tr></thead><tbody>
<tr><td><b>Ask the doers</b></td><td>The people doing the work estimate it, not the manager alone</td></tr>
<tr><td><b>Analogous</b></td><td>Use how long a similar past project actually took</td></tr>
<tr><td><b>Three-point (PERT)</b></td><td>Estimate optimistic (O), most likely (M) and pessimistic (P), then (O + 4M + P) ÷ 6</td></tr>
<tr><td><b>Ranges, not single dates</b></td><td>"6 to 8 weeks, most likely 7" communicates uncertainty honestly</td></tr></tbody></table>
<h3>A PERT example</h3>
<p>Data migration: optimistic 4 weeks, most likely 5, pessimistic 12 (if the old data is very messy). PERT estimate = (4 + 20 + 12) ÷ 6 = <b>6 weeks</b>. The long pessimistic tail pulls the estimate above the "most likely" 5 weeks, which is exactly the realism single-point estimates lack.</p>
<h3>Buffers</h3>
<p>Add contingency for known risks, and show it openly, ideally at the end of the critical path or before key milestones, rather than hiding padding in every task. Hidden padding tends to get used up; visible buffers get managed.</p>
<div class="apply"><b>Try it at work</b><ol><li>List ten activities from your WBS with durations and dependencies.</li><li>Find the critical path by adding up each route, and note the float on the others.</li><li>Re-estimate your two riskiest activities with three-point estimates.</li></ol></div>
<ul class="key"><li>The planning fallacy makes everyone too optimistic.</li><li>Ask the doers, use past projects, use three-point estimates and ranges.</li><li>Keep buffers visible and manage them.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Estimate it.',
          questions: [
            { q: 'Training preparation: optimistic 2 weeks, most likely 3, pessimistic 10. What is the PERT estimate?', o: ['3 weeks', '4 weeks', '5 weeks', '10 weeks'], a: 1, w: '(2 + 12 + 10) ÷ 6 = 4 weeks.' },
            { q: 'A sponsor asks for "one exact date" for a task with a lot of uncertainty. Best answer?', o: ['Give the optimistic date to please them, and recover any slip later', 'Give a range with the most likely date and what drives the uncertainty', 'Refuse to estimate until all of the uncertainty has been removed from the task', 'Double every estimate silently so that the single date is always safe'], a: 1, w: 'A range is more honest, and explaining the drivers helps them plan.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'The most common dependency type is:', o: ['Start-to-finish', 'Finish-to-start', 'Finish-to-finish', 'Start-to-start'], a: 1, w: 'B starts after A finishes.' },
      { q: 'The critical path is:', o: ['The activities with the highest cost, which need the closest budget control and approval', 'The longest chain of dependent activities; it sets the shortest possible duration', 'The list of top risks that the sponsor reviews each month', 'The activities with the most people assigned to them'], a: 1, w: 'Delay on it delays the whole project.' },
      { q: 'Speeding up an activity that has float (not on the critical path):', o: ['Shortens the project by the same amount', 'Usually does not shorten the project, as the critical path is unchanged', 'Always adds risk to the critical activities', 'Reduces the float of the critical path'], a: 1, w: 'Only critical activities control the end date.' },
      { q: 'O = 3, M = 6, P = 15 days. PERT estimate?', o: ['6 days', '7 days', '8 days', '15 days'], a: 1, w: '(3 + 24 + 15) ÷ 6 = 7.' },
    ],
  },
  {
    id: 'j5',
    title: 'Cost and progress: budgets and earned value',
    summary: 'Estimating cost, building a budget with contingency, and using earned value to see real progress early.',
    lessons: [
      {
        id: 'j5l1',
        title: 'Estimating cost and building the budget',
        mins: 4,
        html: `
<p>A budget is built from the WBS upwards: estimate each work package, add them up, then add reserves for uncertainty.</p>
<h3>What to include</h3>
<ul>
<li><b>People:</b> internal staff time (hours × cost per hour) and external consultants.</li>
<li><b>Materials and licences:</b> software, hardware, devices.</li>
<li><b>Vendors and services:</b> implementation partner, data migration, training venues.</li>
<li><b>Travel and logistics:</b> visiting 12 branches adds up.</li>
<li><b>Taxes:</b> GST on services and purchases, if your organisation cannot claim it back. (A diagnostics lab whose services are GST-exempt generally cannot claim input tax credit, so GST is a real cost.)</li>
</ul>
<h3>Two kinds of reserve</h3>
<table class="tbl"><thead><tr><th>Reserve</th><th>For</th><th>Controlled by</th></tr></thead><tbody>
<tr><td><b>Contingency reserve</b></td><td>Known risks ("data may need extra cleaning")</td><td>Usually the project manager; it sits inside the cost baseline</td></tr>
<tr><td><b>Management reserve</b></td><td>Unknown surprises</td><td>Sponsor or management; part of the total budget but outside the cost baseline</td></tr></tbody></table>
<h3>The cost baseline</h3>
<p>Spread the budget across time according to the schedule. This time-phased plan, often drawn as an S-curve, is your <b>baseline</b>: what you planned to spend by each date. You cannot tell whether you are on track without one.</p>
<ul class="key"><li>Build cost bottom-up from the WBS.</li><li>Include people, licences, vendors, travel and taxes.</li><li>Separate contingency (known risks) from management reserve (unknowns); set a time-phased baseline.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Contingency reserve or management reserve?',
          buckets: ['Contingency reserve', 'Management reserve'],
          items: [
            ['Extra data-cleaning effort, because the risk register shows branch data quality is poor', 0, 'A known, identified risk.'],
            ['Funds for problems nobody has identified, kept for genuine surprises', 1, 'An unknown unknown.'],
            ['Extra trainer days if the pilot shows staff need more help', 0, 'An identified risk with a planned response.'],
          ],
        },
      },
      {
        id: 'j5l2',
        title: 'Earned value: the honest progress report',
        mins: 5,
        html: `
<p>"We've spent 55% of the budget and we're halfway through the timeline" tells you nothing about whether the project is healthy. You need to know how much <em>work</em> has actually been done. That is what <strong>earned value management (EVM)</strong> measures.</p>
<h3>Three numbers</h3>
<table class="tbl"><thead><tr><th>Term</th><th>Question it answers</th></tr></thead><tbody>
<tr><td><b>Planned value (PV)</b></td><td>How much work, in money terms, should be done by now?</td></tr>
<tr><td><b>Earned value (EV)</b></td><td>How much work, in money terms, is actually done? (% complete × total budget)</td></tr>
<tr><td><b>Actual cost (AC)</b></td><td>How much have we actually spent?</td></tr></tbody></table>
<h3>What they tell you</h3>
<ul>
<li><b>Schedule variance</b> SV = EV − PV (negative = behind). <b>SPI</b> = EV ÷ PV (below 1 = behind).</li>
<li><b>Cost variance</b> CV = EV − AC (negative = over budget). <b>CPI</b> = EV ÷ AC (below 1 = over budget).</li>
<li><b>Forecast (estimate at completion, EAC):</b> if the cost trend continues, EAC = total budget (BAC) ÷ CPI. If the overrun was a one-off that will not recur, EAC = AC + (BAC − EV) instead. Report the first unless you can show why the trend has stopped.</li>
</ul>
<h3>Arjun's month 3</h3>
<p>Take the configuration and data-migration work, budgeted at ₹40 lakh of the ₹1.2 crore. By now, 50% of it should be done (PV = ₹20 lakh). Only 40% is done (EV = ₹16 lakh), and ₹22 lakh has been spent (AC). SPI = 16 ÷ 20 = 0.8; CPI = 16 ÷ 22 ≈ 0.73. This work is behind and over budget, and if the trend continues it will cost about ₹40 lakh ÷ 0.73 ≈ ₹55 lakh. Even if the overrun never recurs, it will cost ₹22 + (40 − 16) = ₹46 lakh. A plain "we're 55% spent" report would have hidden all of that.</p>
<div class="note"><b>Measure "done" strictly</b>EVM is only as honest as your % complete. Many teams use simple rules such as 0% until started, 50% once started, 100% only when accepted, to stop "90% done" tasks that never finish.</div>
<ul class="key"><li>PV = planned work, EV = work done, AC = money spent.</li><li>SPI and CPI below 1 mean behind schedule and over budget.</li><li>Forecast final cost (EAC) ≈ budget ÷ CPI; measure "done" strictly.</li></ul>`,
        exercise: {
          type: 'calc',
          id: 'evm',
          prompt: 'Arjun’s month-3 numbers are filled in. Change them, for example raise the work done to 50%, and see how SPI, CPI and the forecast respond.',
        },
      },
      {
        id: 'j5l3',
        title: 'Acting on the numbers',
        mins: 4,
        html: `
<p>Numbers are only useful if they lead to decisions. When EVM or any tracking shows trouble, work through the options with the sponsor rather than hoping it recovers.</p>
<table class="tbl"><thead><tr><th>Situation</th><th>Options</th></tr></thead><tbody>
<tr><td>Behind schedule, on budget</td><td>Fast-track (overlap activities), add people to critical tasks (crash), or move the date</td></tr>
<tr><td>Over budget, on schedule</td><td>Cut lower-priority scope, renegotiate vendor terms, or approve more budget</td></tr>
<tr><td>Behind and over</td><td>Re-plan honestly: reduce scope to the Must-haves and agree a new baseline</td></tr></tbody></table>
<h3>Re-baselining</h3>
<p>If the original plan is no longer realistic, the sponsor can approve a new baseline. Do it openly and record why. Quietly moving the plan to match reality hides the history leaders need to learn from.</p>
<div class="case"><b>Arjun</b>With SPI 0.8 and CPI 0.73, Arjun brings three options to the COO: (1) delay the last four branches by two weeks; (2) add ₹8 lakh for a second migration contractor; (3) drop the management dashboard to phase two. The COO picks a mix of 1 and 3. The decision and the new baseline are recorded.</div>
<div class="apply"><b>Try it at work</b><ol><li>Build a simple time-phased budget for your project in a spreadsheet.</li><li>At your next checkpoint, calculate PV, EV and AC, then SPI and CPI, using a strict rule for % complete.</li><li>If either index is below 0.9, write three options for the sponsor.</li></ol></div>
<ul class="key"><li>Bring options, not just bad news.</li><li>Schedule problems: fast-track, crash or move the date; cost problems: cut scope or add budget.</li><li>Re-baseline openly, with the reason recorded.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read the numbers.',
          questions: [
            { q: 'SPI = 1.1, CPI = 0.85. The project is:', o: ['Behind schedule and under budget', 'Ahead of schedule and over budget', 'On track on both schedule and cost', 'Behind schedule and over budget'], a: 1, w: 'SPI above 1 means ahead; CPI below 1 means over budget.' },
            { q: 'Budget ₹50 lakh, CPI 0.8. If the trend continues, final cost is about:', o: ['₹40 lakh', '₹50 lakh', '₹62.5 lakh', '₹78.1 lakh'], a: 2, w: '₹50 lakh ÷ 0.8 = ₹62.5 lakh.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What is earned value (EV)?', o: ['Money spent so far on the work, including all invoices', 'The budgeted value of the work actually completed', 'The profit the project will earn once benefits arrive', 'The planned spend to date, from the cost baseline'], a: 1, w: 'EV = % complete × total budget.' },
      { q: 'CPI below 1 means:', o: ['Ahead of schedule for the work planned', 'Over budget for the work done', 'Under budget for the work done so far', 'Behind schedule against the baseline'], a: 1, w: 'You are getting less than ₹1 of work for each ₹1 spent.' },
      { q: 'A reserve for known, identified risks is the:', o: ['Management reserve', 'Contingency reserve', 'Performance measurement baseline', 'Total float'], a: 1, w: 'Management reserve covers unknowns.' },
      { q: 'If the original plan is no longer realistic, the right move is to:', o: ['Quietly edit the plan so the reports match reality again', 'Bring options to the sponsor and re-baseline openly, recording why', 'Keep reporting against the old plan until the project recovers', 'Ask the team to work overtime and weekends until the original dates are met'], a: 1, w: 'Open re-baselining keeps trust and history.' },
    ],
  },
  {
    id: 'j6',
    title: 'Risk and quality',
    summary: 'Building a risk register that people use, scoring and responding to risks, telling risks from issues, and building quality in.',
    lessons: [
      {
        id: 'j6l1',
        title: 'The risk register',
        mins: 4,
        html: `
<p>A <strong>risk</strong> is an uncertain event that, if it happens, affects your objectives. Risk management means spotting these early and deciding what to do while there is still time.</p>
<h3>Write risks properly</h3>
<p>Use cause, risk and effect: "<i>Because</i> branch data is stored in three old systems, <i>there is a risk that</i> migration takes longer than planned, <i>which would</i> delay go-live for later branches." Vague entries like "data issues" cannot be managed.</p>
<h3>Score them</h3>
<p>Rate <b>probability</b> and <b>impact</b>, often 1 to 5 each, and multiply for a score. Focus on the highest scores first.</p>
<table class="tbl"><thead><tr><th>Column</th><th>Example</th></tr></thead><tbody>
<tr><td>Risk (cause → risk → effect)</td><td>Vendor's lead consultant may leave mid-project, delaying configuration</td></tr>
<tr><td>Probability (1–5)</td><td>3</td></tr>
<tr><td>Impact (1–5)</td><td>4</td></tr>
<tr><td>Score</td><td>12</td></tr>
<tr><td>Response</td><td>Contract clause requiring a named backup; weekly knowledge-transfer sessions</td></tr>
<tr><td>Owner</td><td>Arjun</td></tr>
<tr><td>Review date</td><td>Every two weeks</td></tr></tbody></table>
<div class="note"><b>Keep it alive</b>A risk register written once at kick-off and never opened again is decoration. Review the top risks in every status meeting and add new ones as they appear.</div>
<ul class="key"><li>Write risks as cause → risk → effect.</li><li>Score probability × impact and focus on the top.</li><li>Give each risk an owner, a response and a review date; review regularly.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Rank Arjun’s risks from highest to lowest score.',
          scoreLabel: 'Risk score',
          formula: 'probability (1–5) × impact (1–5)',
          items: [
            { label: 'Old branch data is too messy to migrate on time', meta: 'probability 4 · impact 4', score: 16 },
            { label: 'Vendor’s lead consultant leaves mid-project', meta: 'probability 3 · impact 4', score: 12 },
            { label: 'Staff resist the new screens at go-live', meta: 'probability 3 · impact 3', score: 9 },
            { label: 'A branch loses internet on go-live day', meta: 'probability 2 · impact 3', score: 6 },
          ],
        },
      },
      {
        id: 'j6l2',
        title: 'Risk responses, and risks versus issues',
        mins: 4,
        html: `
<h3>Responses to threats</h3>
<table class="tbl"><thead><tr><th>Response</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Avoid</b></td><td>Change the plan so the risk cannot happen</td><td>Don't go live in the week of the financial year-end</td></tr>
<tr><td><b>Mitigate</b></td><td>Reduce the probability or the impact</td><td>Clean data in a trial run before the real migration</td></tr>
<tr><td><b>Transfer</b></td><td>Shift the impact to someone else</td><td>A contract penalty if the vendor misses dates; insurance</td></tr>
<tr><td><b>Accept</b></td><td>Do nothing now, but monitor (and perhaps set aside contingency)</td><td>Minor risk of a printer delay at one branch</td></tr></tbody></table>
<p>PMBOK adds a fifth, <b>escalate</b>: when a threat is outside the project's authority (for example, a company-wide hiring freeze), hand it to the person who owns it and confirm they have accepted it. Opportunities (good risks) have matching responses: exploit, enhance, share, accept and escalate.</p>
<h3>Risk versus issue</h3>
<ul>
<li>A <b>risk</b> might happen. You plan responses in advance.</li>
<li>An <b>issue</b> is happening now. You act on it immediately, and track it in an issue log with an owner and a due date.</li>
</ul>
<p>When a risk occurs, it becomes an issue. A good risk register means many of your issues arrive with a response already planned.</p>
<ul class="key"><li>Threat responses: avoid, mitigate, transfer, accept, and escalate what is outside your authority.</li><li>A risk might happen; an issue is happening.</li><li>Good risk planning turns surprises into prepared responses.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which response is this?',
          buckets: ['Avoid', 'Mitigate', 'Transfer', 'Accept'],
          items: [
            ['Moving go-live out of the busy monsoon-season week to remove the clash', 0, 'Changes the plan so the risk cannot occur.'],
            ['Running a full test migration a month early to find data problems', 1, 'Reduces the probability and impact.'],
            ['A contract clause making the vendor pay penalties for late delivery', 2, 'Shifts the financial impact.'],
            ['Noting a small chance of a courier delay for printed manuals, and doing nothing yet', 3, 'Accepted and monitored.'],
          ],
        },
      },
      {
        id: 'j6l3',
        title: 'Quality: build it in, then test it',
        mins: 4,
        html: `
<p>Quality is meeting the requirements and being fit for use. The cheapest quality is built in early; the most expensive is found by customers after go-live.</p>
<h3>Quality planning and control</h3>
<table class="tbl"><thead><tr><th></th><th>Quality assurance</th><th>Quality control</th></tr></thead><tbody>
<tr><td><b>Focus</b></td><td>The process: are we working in a way that produces quality?</td><td>The output: does this deliverable meet the standard?</td></tr>
<tr><td><b>Example</b></td><td>Checklists, peer reviews, a standard migration procedure</td><td>Testing, reconciling migrated totals, user acceptance tests</td></tr></tbody></table>
<h3>Acceptance criteria and sign-off</h3>
<p>For each major deliverable, agree in advance how it will be accepted: "Migration is accepted when patient counts and outstanding balances for each branch match the old system to the rupee, checked and signed by the branch accountant, with the COO giving final approval." Clear criteria prevent endless "almost done".</p>
<h3>User acceptance testing (UAT)</h3>
<p>Before go-live, real users test real scenarios: a walk-in patient, a corporate client bill, a refund, a day-end report. They find what specifications missed. Plan time to fix what they find; UAT that discovers problems with no time left to fix them is just theatre.</p>
<div class="apply"><b>Try it at work</b><ol><li>Write your top five risks as cause → risk → effect and score them.</li><li>Choose a response and an owner for the top three.</li><li>Write acceptance criteria for your most important deliverable and agree who signs it off.</li></ol></div>
<ul class="key"><li>Assurance checks the process; control checks the output.</li><li>Agree acceptance criteria and who signs off before work starts.</li><li>Plan UAT with real scenarios, and time to fix findings.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Quality assurance or quality control?',
          buckets: ['Quality assurance (process)', 'Quality control (output)'],
          items: [
            ['A standard checklist every migration engineer follows', 0, 'Builds quality into how work is done.'],
            ['Reconciling each branch’s balances after migration', 1, 'Checks the actual output.'],
            ['Peer review of configuration settings before they are applied', 0, 'A process step to prevent errors.'],
            ['Branch staff testing a refund scenario before go-live', 1, 'Tests the delivered system.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which is a well-written risk?', o: ['"Data issues"', '"Because data sits in three old systems, migration may take longer, delaying go-live for later branches"', '"Vendor"', '"Migration problems: data quality, vendor delays, staff availability, network outages and anything else that might go wrong later"'], a: 1, w: 'Cause, risk and effect make it manageable.' },
      { q: 'A contract clause that makes the vendor pay for delays is an example of:', o: ['Avoidance', 'Mitigation', 'Transfer', 'Acceptance'], a: 2, w: 'It shifts the financial impact.' },
      { q: 'What is the difference between a risk and an issue?', o: ['There is no real difference; the terms are interchangeable', 'A risk is an uncertain event that might happen; an issue is already happening now', 'Issues are small problems; risks are the large ones', 'Risks concern money; issues concern people and time'], a: 1, w: 'When a risk occurs, it becomes an issue.' },
      { q: 'User acceptance testing should:', o: ['Be run by the vendor’s testers, since they know the system best', 'Use real users and real scenarios, with time planned to fix findings', 'Happen in the first weeks after go-live, when real data is available', 'Focus on screen layouts and colours, since the logic was already tested'], a: 1, w: 'Users find what specifications miss.' },
    ],
  },
];
