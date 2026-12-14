import type { Module } from '../types';

// Soft Skills for Career Growth: Communication, Influence and Negotiation. Modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 's4',
    title: 'Conflict and difficult conversations',
    summary: 'Five ways people handle conflict, making difficult conversations safe, and taking feedback well.',
    lessons: [
      {
        id: 's4l1',
        title: 'Five ways to handle conflict',
        mins: 4,
        html: `
<p>The Thomas-Kilmann model, developed by Kenneth Thomas and Ralph Kilmann in the 1970s, maps conflict styles on two dimensions: how much you push for your own concerns (assertiveness) and how much you consider the other person's (cooperativeness).</p>
<table class="tbl"><thead><tr><th>Style</th><th>What it looks like</th><th>When it fits</th></tr></thead><tbody>
<tr><td><b>Competing</b></td><td>Push for your position</td><td>Emergencies, safety or ethics issues</td></tr>
<tr><td><b>Collaborating</b></td><td>Work together for a solution that fully meets both sides' needs</td><td>Important issues and relationships, with time to talk</td></tr>
<tr><td><b>Compromising</b></td><td>Each side gives up something</td><td>Moderate stakes, time pressure</td></tr>
<tr><td><b>Avoiding</b></td><td>Postpone or sidestep</td><td>Trivial issues, or when emotions need to cool first</td></tr>
<tr><td><b>Accommodating</b></td><td>Give the other side what they want</td><td>It matters more to them; to build goodwill</td></tr></tbody></table>
<p>No style is always right. Problems come from using one style for everything: always avoiding lets resentment build, always competing damages relationships.</p>
<div class="case"><b>Ishaan</b>Ishaan and a colleague both want the strongest analyst for their projects. Rather than compete, Ishaan asks what each project really needs. They agree the analyst spends mornings on his project's modelling and afternoons on the colleague's client deliverables: collaboration that serves both.</div>
<ul class="key"><li>Five styles: competing, collaborating, compromising, avoiding, accommodating.</li><li>Match the style to the stakes and the relationship.</li><li>Overusing any one style causes problems.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which conflict style is shown?',
          buckets: ['Competing', 'Collaborating', 'Compromising', 'Avoiding', 'Accommodating'],
          items: [
            ['Insisting a report with a compliance error is not sent to the client', 0, 'A firm stand on a non-negotiable issue.'],
            ['Working with sales to redesign the handover so both teams get what they need', 1, 'A solution that meets both sides’ full needs.'],
            ['Splitting the shared budget 50:50 because time is short', 2, 'Each side gives something up.'],
            ['Not raising a minor disagreement about slide fonts', 3, 'Not worth the conflict.'],
            ['Letting a colleague take the preferred holiday week because it matters more to them', 4, 'Giving way to build goodwill.'],
          ],
        },
      },
      {
        id: 's4l2',
        title: 'Making difficult conversations safe',
        mins: 4,
        html: `
<p>The authors of <i>Crucial Conversations</i> (Kerry Patterson, Joseph Grenny, Ron McMillan and Al Switzler, first published 2002) define a crucial conversation as one where stakes are high, opinions differ and emotions run strong. Their central advice: when people feel unsafe, they go to silence or to aggression, so restore safety before pushing content.</p>
<h3>Signs safety is at risk</h3>
<ul>
<li><b>Silence:</b> going quiet, sarcasm, changing the subject.</li>
<li><b>Violence (verbal):</b> raised voice, labelling ("you always…"), controlling the conversation.</li>
</ul>
<h3>Restoring safety</h3>
<ul>
<li><b>Mutual purpose:</b> "We both want the client to stay happy."</li>
<li><b>Mutual respect:</b> "I value how much work you put into this."</li>
<li><b>Contrasting:</b> "I don't mean that your work was poor. I do mean the numbers need checking before they go out."</li>
</ul>
<h3>Sharing your view without starting a fight</h3>
<ol>
<li>Start with facts: "The deck went to the client with last month's figures."</li>
<li>Share your interpretation tentatively: "I'm wondering if the update step got missed."</li>
<li>Invite their view: "How do you see it?"</li>
</ol>
<ul class="key"><li>When safety drops, people go silent or aggressive.</li><li>Restore mutual purpose and respect; use contrasting.</li><li>Facts first, tentative interpretation, then ask for their view.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Keep it safe.',
          questions: [
            { q: 'Ishaan needs to tell a teammate that her section of the report had errors. Which opening keeps it safe?', o: ['"Your section was a mess."', '"I know you worked hard on this, and we both want the client to trust our numbers. Two figures in your section don’t match the source. Can we look at them together?"', '"Someone made mistakes again."', 'Fix it silently and say nothing'], a: 1, w: 'Mutual purpose and respect first, then specific facts and an invitation.' },
            { q: 'Halfway through, the teammate goes quiet and replies "fine, whatever". What is happening?', o: ['She agrees', 'She feels unsafe and has moved to silence; step back and restore safety', 'The conversation is over', 'She is being rude, so escalate'], a: 1, w: 'Silence is a signal to rebuild safety, not to push harder.' },
          ],
        },
      },
      {
        id: 's4l3',
        title: 'Taking feedback well',
        mins: 4,
        html: `
<p>Douglas Stone and Sheila Heen's <i>Thanks for the Feedback</i> (2014) argues that receiving feedback is a skill, and that we tend to reject feedback for three kinds of reason:</p>
<table class="tbl"><thead><tr><th>Trigger</th><th>What we think</th><th>A better move</th></tr></thead><tbody>
<tr><td><b>Truth</b></td><td>"That's just wrong."</td><td>Ask for examples; look for the part that might be right</td></tr>
<tr><td><b>Relationship</b></td><td>"Who are they to tell me?"</td><td>Separate the message from the messenger</td></tr>
<tr><td><b>Identity</b></td><td>"I'm a failure."</td><td>Remember one piece of feedback is about one behaviour, not your worth</td></tr></tbody></table>
<h3>Ask for it, specifically</h3>
<p>"Any feedback?" gets "All good." Try: "What's one thing I could do to make my client updates more useful?" Then thank them, act on it, and tell them what you changed.</p>
<h3>Coaching, appreciation and evaluation</h3>
<p>Stone and Heen also distinguish three types: <b>appreciation</b> (you are valued), <b>coaching</b> (how to improve) and <b>evaluation</b> (where you stand). Confusion between them, such as wanting coaching but getting a rating, causes a lot of frustration. Ask which one you are getting, or which one you need.</p>
<div class="apply"><b>Try it at work</b><ol><li>Think of a conflict you are avoiding. Decide which of the five styles fits it best.</li><li>Plan the opening using mutual purpose, respect and contrasting, then facts and a tentative interpretation.</li><li>Ask someone a narrow feedback question and note which trigger, if any, you felt.</li></ol></div>
<ul class="key"><li>Notice truth, relationship and identity triggers.</li><li>Ask narrow questions; thank, act, close the loop.</li><li>Know whether you are getting appreciation, coaching or evaluation.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which trigger is making Ishaan resist the feedback?',
          buckets: ['Truth trigger', 'Relationship trigger', 'Identity trigger'],
          items: [
            ['"That’s not accurate; my emails are clear."', 0, 'He disputes whether it is true.'],
            ['"Why should I take advice from someone who joined after me?"', 1, 'About who is giving it.'],
            ['"Maybe I’m just not cut out for consulting."', 2, 'It shakes his sense of himself.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In the Thomas-Kilmann model, collaborating means:', o: ['Each side gives up something so you reach a quick, fair middle ground', 'Working together for a solution that fully meets both sides’ needs', 'Giving the other side what they want to keep goodwill', 'Postponing the issue until emotions cool'], a: 1, w: 'High assertiveness and high cooperativeness.' },
      { q: 'In Crucial Conversations, when people feel unsafe they tend to:', o: ['Ask for more data to slow things down', 'Move to silence or verbal aggression', 'Agree quickly to end the conversation', 'Escalate to a manager'], a: 1, w: 'Restore safety before pushing content.' },
      { q: '"I don’t mean your work was poor; I do mean the numbers need checking" is an example of:', o: ['Avoiding', 'Contrasting', 'Competing', 'Accommodating'], a: 1, w: 'It clears up a likely misunderstanding.' },
      { q: 'Rejecting feedback because of who gave it is a:', o: ['Truth trigger', 'Relationship trigger', 'Identity trigger', 'Appreciation–coaching mix-up'], a: 1, w: 'Separate the message from the messenger.' },
    ],
  },
  {
    id: 's5',
    title: 'Negotiation, including your salary',
    summary: 'Interests and BATNA, tactical empathy and calibrated questions, anchoring, and negotiating a job offer in India.',
    lessons: [
      {
        id: 's5l1',
        title: 'Interests, options and your BATNA',
        mins: 4,
        html: `
<p><i>Getting to Yes</i> by Roger Fisher and William Ury of the Harvard Negotiation Project (1981) set out "principled negotiation". Its core ideas still anchor most negotiation training.</p>
<ol>
<li><b>Separate the people from the problem.</b> Be soft on the person, firm on the issue.</li>
<li><b>Focus on interests, not positions.</b> A position is what someone says they want ("₹18 lakh"); an interest is why ("I need to cover a home loan EMI and feel fairly valued").</li>
<li><b>Invent options for mutual gain</b> before deciding: a joining bonus, a review in six months, a learning budget.</li>
<li><b>Use objective criteria:</b> market salary data, internal bands, published rates.</li>
</ol>
<h3>BATNA: your walk-away power</h3>
<p>Your <b>BATNA</b> is your Best Alternative To a Negotiated Agreement: what you will do if this deal fails. A strong BATNA (another offer, a good current job) gives you confidence to ask; a weak one means you should strengthen it before negotiating hard.</p>
<p>Also estimate the other side's BATNA: how easily can they find someone else? And set your <b>walk-away point</b> before you start, so you don't accept something worse than your alternative in the moment.</p>
<ul class="key"><li>Separate people from the problem; focus on interests, not positions.</li><li>Create options, then use objective criteria.</li><li>Know your BATNA and walk-away point; improve your BATNA first.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Position or interest?',
          buckets: ['Position', 'Interest'],
          items: [
            ['"I want ₹18 lakh fixed."', 0, 'A stated demand.'],
            ['"I need enough to cover my education loan and rent in Gurugram."', 1, 'The reason behind the demand.'],
            ['"We can’t go above ₹15 lakh."', 0, 'A stated limit.'],
            ['"We need to stay within the band for this level so the team sees it as fair."', 1, 'The concern behind the limit.'],
          ],
        },
      },
      {
        id: 's5l2',
        title: 'Tactical empathy and calibrated questions',
        mins: 4,
        html: `
<p>Chris Voss's <i>Never Split the Difference</i> (2016), drawing on his FBI hostage-negotiation career, adds practical tools for the conversation itself:</p>
<table class="tbl"><thead><tr><th>Tool</th><th>What it is</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Mirroring</b></td><td>Repeat the last few key words as a question</td><td>"The budget is fixed?"</td></tr>
<tr><td><b>Labelling</b></td><td>Name their emotion or position</td><td>"It seems like you're under pressure to keep costs flat this year."</td></tr>
<tr><td><b>Calibrated questions</b></td><td>Open "how" and "what" questions that make them solve your problem</td><td>"How am I supposed to accept that when it's below the market rate for this role?" "What would it take to get there?"</td></tr>
<tr><td><b>Accusation audit</b></td><td>Name the negatives they may be thinking, first</td><td>"You may think I'm asking for a lot for someone with two years' experience."</td></tr></tbody></table>
<h3>Anchoring</h3>
<p>The first number mentioned tends to pull the final outcome towards it, a well-researched effect called <b>anchoring</b>. If you have good data, an ambitious but justifiable first figure can help. If you lack information, let them go first, or anchor on a range backed by market data.</p>
<div class="note"><b>Silence is a tool</b>After you state a number or ask a calibrated question, stop talking. The urge to fill silence often leads people to negotiate against themselves.</div>
<ul class="key"><li>Mirror, label, ask calibrated "how" and "what" questions.</li><li>Anchors pull outcomes; anchor with data, or let them go first if you lack it.</li><li>After asking, stay silent.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which tool is Ishaan using?',
          buckets: ['Mirroring', 'Labelling', 'Calibrated question'],
          items: [
            ['"The band is fixed?"', 0, 'Repeats their key words as a question.'],
            ['"It sounds like you want to keep things fair across the team."', 1, 'Names their concern.'],
            ['"What would need to be true for this offer to reach ₹14 lakh fixed?"', 2, 'Open, makes them think about how.'],
            ['"How can we make this work for both of us?"', 2, 'A collaborative "how" question.'],
          ],
        },
      },
      {
        id: 's5l3',
        title: 'Negotiating a job offer in India',
        mins: 6,
        html: `
<h3>Understand the offer</h3>
<p>Indian offers are often quoted as <b>CTC</b> (cost to company), which can include much more than take-home pay:</p>
<table class="tbl"><thead><tr><th>Component</th><th>Note</th></tr></thead><tbody>
<tr><td>Fixed pay</td><td>Basic, HRA and allowances: the part you reliably receive. Monthly take-home is lower: your own PF contribution (12% of PF wages, broadly basic plus DA; many employers cap it at the statutory wage ceiling, ₹25,000 a month since September 2026, so ₹3,000), professional tax (only in states that levy it, such as Maharashtra and Karnataka; not Delhi or Haryana) and income tax deducted at source (TDS)</td></tr>
<tr><td>Variable pay / bonus</td><td>Depends on performance; ask how much was actually paid out last year</td></tr>
<tr><td>Employer PF and gratuity</td><td>Real benefits, but not monthly cash. Gratuity generally needs five years' continuous service (not on death or disablement, and one year for fixed-term employees under the labour codes in force since 21 November 2025). The codes also count allowances above half of total pay as wages for benefits such as gratuity, which can change how CTC is split: ask for the full break-up</td></tr>
<tr><td>Joining bonus</td><td>One-time; often has a clawback if you leave within a year</td></tr>
<tr><td>Stock options (ESOPs)</td><td>Check vesting schedule and how much they might realistically be worth</td></tr>
<tr><td>Notice period</td><td>Not pay, but part of the deal: Indian notice periods commonly run 30 to 90 days. Agree a realistic joining date, and ask whether the new employer will buy out part of your notice</td></tr></tbody></table>
<p>Compare offers on fixed pay and realistic total, not headline CTC.</p>
<h3>A respectful negotiation, step by step</h3>
<ol>
<li><b>Research the range</b> for the role, level and city from several sources: salary platforms, recruiters, people in similar roles.</li>
<li><b>Express enthusiasm first:</b> "I'm excited about this role and want to make it work."</li>
<li><b>Ask with data:</b> "Based on the role's scope and market data for similar positions in Gurugram, I was expecting fixed pay around ₹14 lakh. Is there flexibility?" If asked about your current pay, answer truthfully (many employers check payslips), then steer back to the value of the new role.</li>
<li><b>Trade across terms</b> if fixed pay is capped: joining bonus, notice-period buyout, an early review, learning budget, remote days.</li>
<li><b>Get it in writing</b> before you resign from your current job.</li>
</ol>
<div class="case"><b>Ishaan</b>Ishaan receives an offer of ₹15 lakh CTC, ₹12 lakh fixed. With market data, he asks for ₹14 lakh fixed. The company offers ₹13.2 lakh fixed, a ₹75,000 joining bonus and a formal review at six months. They agree a joining date that fits his 60-day notice period. He accepts in writing, then resigns.</div>
<div class="apply"><b>Try it at work</b><ol><li>For your current or next role, research the market range from at least three sources.</li><li>Write your BATNA and walk-away point.</li><li>Draft your ask using enthusiasm, data, and two alternative terms you could trade.</li></ol><em>Not job-hunting? Use the same steps for a vendor quote or a deadline you need to renegotiate.</em></div>
<ul class="key"><li>Compare fixed pay and realistic totals, not headline CTC.</li><li>Research, show enthusiasm, ask with data, trade across terms.</li><li>Get the final offer in writing before resigning.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Evaluate the offer.',
          questions: [
            { q: 'Offer A: ₹18 lakh CTC with ₹12 lakh fixed. Offer B: ₹16 lakh CTC with ₹14.5 lakh fixed. Which is likely to pay more reliably each month?', o: ['Offer A, because CTC is higher', 'Offer B, because fixed pay is higher', 'They are identical', 'Cannot compare offers'], a: 1, w: 'Fixed pay is what you reliably receive. Check what the variable component really pays out.' },
            { q: 'The recruiter says the fixed pay band is maxed. What is Ishaan’s best next move?', o: ['Accept immediately', 'Explore other terms: joining bonus, notice buyout, early review, learning budget', 'Threaten to walk away without an alternative', 'Stop responding'], a: 1, w: 'Trading across terms creates value when one item is fixed.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'BATNA stands for:', o: ['Best Available Terms in a New Agreement', 'Best Alternative To a Negotiated Agreement', 'Bargaining Approach To Negotiating Anchors', 'Baseline Agreement That Neither Abandons'], a: 1, w: 'Your walk-away option.' },
      { q: 'Focusing on interests rather than positions means:', o: ['Splitting the difference between both sides’ opening demands', 'Exploring why each side wants what it asks for', 'Leaving numbers until all other terms are agreed', 'Asking for more than you need so you have room to move'], a: 1, w: 'Interests open up more options.' },
      { q: '"What would it take to reach ₹16 lakh?" is a:', o: ['Mirror', 'Calibrated question', 'Statement of position', 'Veiled threat'], a: 1, w: 'Open "what" questions invite problem-solving.' },
      { q: 'When comparing Indian job offers, focus first on:', o: ['Headline CTC, since it includes every benefit', 'Fixed pay and the realistic value of variable and other components', 'Job title and level, since pay follows later', 'The joining bonus, since it is paid upfront in cash'], a: 1, w: 'CTC can include items that are not monthly cash.' },
    ],
  },
  {
    id: 's6',
    title: 'Time, priorities and your professional brand',
    summary: 'Prioritising a crowded week, protecting focus, saying no well, and becoming visible for the right reasons.',
    lessons: [
      {
        id: 's6l1',
        title: 'Prioritising a crowded week',
        mins: 4,
        html: `
<p>When everything feels urgent, the important work slips. The <strong>Eisenhower matrix</strong>, named after a 1954 remark by US President Dwight Eisenhower (who credited it to an unnamed college president) and popularised as the "time management matrix" in Stephen Covey's <i>The 7 Habits of Highly Effective People</i> (1989), separates urgency from importance. The action labels below are a common modern simplification:</p>
<table class="tbl"><thead><tr><th></th><th>Urgent</th><th>Not urgent</th></tr></thead><tbody>
<tr><td><b>Important</b></td><td><b>Do now:</b> client deadline today, a real crisis</td><td><b>Schedule:</b> skill-building, planning, relationships. Where careers are made</td></tr>
<tr><td><b>Not important</b></td><td><b>Delegate, batch or minimise:</b> many interruptions, some meetings</td><td><b>Drop:</b> busywork, endless scrolling</td></tr></tbody></table>
<h3>A weekly routine</h3>
<ol>
<li>Every Monday (or Friday afternoon), list your top three outcomes for the week.</li>
<li>Block time in your calendar for them first.</li>
<li>Fit everything else around those blocks.</li>
<li>Each day, check: "What is the one thing that matters most today?"</li>
</ol>
<h3>Clarify priorities with your manager</h3>
<p>When asked to take on something new and you're already full, ask: "Happy to. Which of these should I move to make room?" It turns an impossible list into a shared decision.</p>
<ul class="key"><li>Separate urgent from important; protect important, non-urgent work.</li><li>Pick three weekly outcomes and block time for them first.</li><li>When overloaded, ask your manager what to move.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Where does each item belong in the Eisenhower matrix?',
          buckets: ['Do now', 'Schedule', 'Delegate or minimise', 'Drop'],
          items: [
            ['The client presentation due at 5 pm today', 0, 'Important and urgent.'],
            ['A course to build the modelling skills your next role needs', 1, 'Important, not urgent: schedule it.'],
            ['A colleague’s request, due today, to format a routine internal report someone else could do', 2, 'Urgent to someone, not important for you.'],
            ['Re-reading old group chat threads', 3, 'Neither important nor urgent.'],
          ],
        },
      },
      {
        id: 's6l2',
        title: 'Protect focus and say no well',
        mins: 4,
        html: `
<h3>Deep work</h3>
<p>Cal Newport's <i>Deep Work</i> (2016) argues that the ability to focus without distraction on demanding tasks is increasingly rare and valuable. Constant switching between messages and real work leaves your attention split; research on "attention residue" by Sophie Leroy suggests part of your mind stays on the previous task after you switch.</p>
<ul>
<li>Block 60 to 90 minutes for your hardest work, ideally when your energy is highest.</li>
<li>Turn off notifications and close chat during those blocks; tell your team when you will reply.</li>
<li>Batch email and messages at set times instead of checking constantly.</li>
</ul>
<h3>Saying no without damaging relationships</h3>
<table class="tbl"><thead><tr><th>Approach</th><th>Example</th></tr></thead><tbody>
<tr><td>No, with a reason and an alternative</td><td>"I can't take this on this week because of the client deadline. I could help on Monday."</td></tr>
<tr><td>Yes, if something moves</td><td>"Yes, if we push the market scan to next week. Does that work?"</td></tr>
<tr><td>Point to a better route</td><td>"Priya built the model for this last quarter; she'd be faster than me."</td></tr>
<tr><td>A partial yes</td><td>"I can review the summary slide, but not the full deck."</td></tr></tbody></table>
<ul class="key"><li>Protect focus blocks for your hardest work.</li><li>Batch messages; notifications off when focusing.</li><li>Say no with a reason and an alternative, or yes with a trade-off.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Say no well.',
          questions: [
            { q: 'A senior colleague asks Ishaan to help with a pitch deck the day before his own client deadline. Best reply?', o: ['"No."', '"I’d like to help, but I’m on the client deadline until tomorrow evening. I could review the deck on Thursday morning, or Priya may be free today."', 'Say yes and miss his own deadline', 'Ignore the message'], a: 1, w: 'A reason, an alternative and a pointer to someone else keeps the relationship strong.' },
            { q: 'Which habit best protects deep work?', o: ['Replying to every message within a minute', 'Blocking 90 minutes with notifications off, and telling the team when you’ll reply', 'Working with five tabs of chat open', 'Multitasking during meetings'], a: 1, w: 'Protected blocks and clear expectations allow focus.' },
          ],
        },
      },
      {
        id: 's6l3',
        title: 'Visibility and your professional brand',
        mins: 5,
        html: `
<p>Promotions depend on the people deciding knowing what you have done and what you are capable of. Good work that nobody sees rarely counts.</p>
<h3>Visibility inside the company</h3>
<ul>
<li><b>Send short wins updates:</b> a monthly note to your manager: three results, one lesson, one thing you need.</li>
<li><b>Share credit generously:</b> naming others in your updates makes you a person people want to work with.</li>
<li><b>Volunteer for visible, valuable work:</b> client presentations, internal knowledge sessions, cross-team projects.</li>
<li><b>Build relationships beyond your team:</b> one coffee or call a week with someone in another function.</li>
</ul>
<h3>Your public professional brand</h3>
<ul>
<li><b>LinkedIn profile:</b> a clear headline (what you do and for whom), an "About" section with two or three concrete achievements, and up-to-date experience.</li>
<li><b>Share what you learn:</b> a short post on a project lesson (without confidential details) does more than reshares.</li>
<li><b>Be consistent:</b> the person in your posts should match the person colleagues work with.</li>
</ul>
<div class="case"><b>Ishaan, a year later</b>Ishaan's emails open with the ask, he speaks early in client meetings, he has handled tough feedback well, and his monthly wins notes made his work visible. When another firm approached him, he negotiated a fair offer, accepted it in writing, served his notice professionally and left on good terms. He starts there as a consultant, with the same habits.</div>
<div class="apply"><b>Try it at work</b><ol><li>On Monday, write your top three outcomes for the week and block time for them.</li><li>Protect one 90-minute deep-work block with notifications off.</li><li>Send your manager a short monthly wins note, and update your LinkedIn headline to say what you do and for whom.</li></ol></div>
<ul class="key"><li>Make your work visible with short, regular updates and shared credit.</li><li>Seek visible, valuable work and relationships across teams.</li><li>Keep a clear, consistent LinkedIn presence.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Build visibility well.',
          questions: [
            { q: 'Which monthly update to Ishaan’s manager is most effective?', o: ['A long list of every task done', '"Three results this month: … One lesson: … One thing I need: …" naming colleagues who helped', 'Nothing; good work speaks for itself', 'Copying the whole team on every small success'], a: 1, w: 'Short, concrete and generous with credit.' },
            { q: 'Which LinkedIn headline is strongest?', o: ['"Analyst | Hard worker | Team player"', '"Analyst helping retail and FMCG clients find growth in their sales data"', '"Open to opportunities"', '"Student of life"'], a: 1, w: 'It says what you do and for whom.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In the Eisenhower matrix, important but not urgent work should be:', o: ['Done only once urgent tasks are cleared', 'Scheduled and protected', 'Delegated to someone with more time', 'Dropped unless your manager asks for it'], a: 1, w: 'Careers are built here.' },
      { q: 'What is attention residue?', o: ['Mental tiredness that builds up steadily over a long day of back-to-back meetings', 'Part of your attention staying on the previous task after you switch', 'Unread messages and alerts that pile up while you are in a long focus block', 'Background noise that breaks concentration'], a: 1, w: 'Switching has a hidden cost.' },
      { q: 'Your manager adds a task when you are already full. A good response is:', o: ['Accept it and work late all week to fit everything in', '"Happy to. Which of my current tasks should I move to make room?"', '"I\'m already full, so I can\'t take this on."', 'Accept it, then quietly let a lower-priority deadline slip without telling anyone'], a: 1, w: 'Make the trade-off a shared decision.' },
      { q: 'Which habit builds healthy visibility?', o: ['Copying senior leaders on every small win', 'Short regular updates with results and credit to others', 'Speaking in every meeting, whatever the topic, so you are seen', 'Waiting for the annual review to list your achievements'], a: 1, w: 'Visible, generous and concrete.' },
    ],
  },
];
