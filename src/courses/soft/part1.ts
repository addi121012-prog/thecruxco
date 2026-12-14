import type { Module } from '../types';

// Soft Skills for Career Growth: Communication, Influence and Negotiation. Modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 's1',
    title: 'Clear communication at work',
    summary: 'Bottom line up front, emails and messages that get answered, and speaking clearly in meetings.',
    lessons: [
      {
        id: 's1l1',
        title: 'Bottom line up front',
        mins: 5,
        html: `
<p>Busy people read the first two lines of your message and decide whether to keep going. If the point is in paragraph four, it is lost. The fix is a habit US military writing guidance calls <strong>BLUF</strong>: bottom line up front. A one-line greeting is fine, and some readers expect it; just don't let context bury the ask.</p>
<h3>Before and after</h3>
<table class="tbl"><thead><tr><th>Buried</th><th>Bottom line up front</th></tr></thead><tbody>
<tr><td>"Hi, hope you're well. As you know, we've been working on the Q3 report, and there were some issues with the data from the north region, which we discussed last week, and then the client also asked…"</td><td>"Can we move the Q3 report deadline from Friday to Tuesday? The north region data arrived two days late. Everything else is on track."</td></tr></tbody></table>
<h3>A structure for any work message</h3>
<ol>
<li><b>The ask or the answer,</b> in the first line.</li>
<li><b>Why,</b> in one or two lines.</li>
<li><b>Details,</b> only what the reader needs to act.</li>
<li><b>Next step:</b> who does what by when.</li>
</ol>
<h3>Subject lines that work</h3>
<p>Make the subject line do work: "Decision needed by Thu: move Q3 report to Tue?" beats "Q3 report". Many readers decide from the subject line alone whether to open now or later.</p>
<div class="case"><b>Running case: Ishaan</b>Throughout this course you will follow Ishaan, two years into his first job as an analyst at a consulting firm in Gurugram (a made-up firm, built from real situations). His work is good, but his manager says he is "not visible enough" and his long emails go unanswered. He wants to be promoted within a year.</div>
<ul class="key"><li>Put the ask or answer in the first line.</li><li>Then why, details, and the next step.</li><li>Use subject lines that state the action needed.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which opening line is better?',
          questions: [
            { q: 'Ishaan needs approval to spend ₹15,000 on a data subscription.', o: ['"Hi, I wanted to share some thoughts about our data sources and some challenges we’ve been facing…"', '"Could you approve ₹15,000 for a one-month data subscription by Wednesday? It saves about 12 hours of manual collection on the retail project."', '"Quick question."', '"As discussed earlier, please see below."'], a: 1, w: 'The ask, the amount, the deadline and the reason, in two lines.' },
            { q: 'Which subject line is most useful?', o: ['"Update"', '"FYI"', '"Approval needed by Wed: ₹15,000 data subscription"', '"Hi"'], a: 2, w: 'It tells the reader what is needed and by when.' },
          ],
        },
      },
      {
        id: 's1l2',
        title: 'Writing that gets read',
        mins: 4,
        html: `
<h3>Shorter sentences, plainer words</h3>
<table class="tbl"><thead><tr><th>Instead of</th><th>Write</th></tr></thead><tbody>
<tr><td>"Kindly do the needful at the earliest"</td><td>"Please send the signed contract by 5 pm Thursday"</td></tr>
<tr><td>"We need to circle back and align on the deliverables going forward"</td><td>"Let's agree what we will deliver next week"</td></tr>
<tr><td>"Please find attached herewith"</td><td>"I've attached"</td></tr>
<tr><td>"Due to the fact that"</td><td>"Because"</td></tr></tbody></table>
<h3>Make it easy to scan</h3>
<ul>
<li>One idea per paragraph, two or three sentences each.</li>
<li>Bullets for lists of three or more parallel items.</li>
<li>Bold the one thing the reader must not miss: a deadline or a decision.</li>
</ul>
<h3>Chat versus email</h3>
<ul>
<li><b>Chat</b> (Teams, Slack, WhatsApp): quick questions and coordination. Write the full question in one message, not "Hi" and then waiting.</li>
<li><b>Email:</b> decisions, records, external people and anything someone may need to find later.</li>
<li><b>A call:</b> anything emotional, complex or going back and forth for more than three messages.</li>
</ul>
<h3>Tone</h3>
<p>Written messages lose tone of voice, so they often read colder than you meant. A friendly opening line costs nothing, and re-reading a tense message before you send it saves a lot.</p>
<ul class="key"><li>Short sentences and plain words beat formal phrases.</li><li>Make messages scannable; bold only what matters most.</li><li>Pick the channel to fit the message; move tense threads to a call.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which channel fits best?',
          buckets: ['Chat message', 'Email', 'Call or meeting'],
          items: [
            ['"Is the client meeting at 3 or 3:30?"', 0, 'A quick coordination question.'],
            ['Confirming the agreed scope and fee with a client', 1, 'A record external people may need later.'],
            ['A colleague is upset that you changed their slides without asking', 2, 'Emotional: talk, don’t type.'],
            ['A decision that has gone back and forth in 12 messages', 2, 'Resolve it live, then confirm in writing.'],
          ],
        },
      },
      {
        id: 's1l3',
        title: 'Speaking up in meetings',
        mins: 5,
        html: `
<p>In many workplaces, people form opinions of you in meetings. Good work that nobody hears about is often credited to someone else, or to no one.</p>
<h3>Prepare one contribution</h3>
<p>Before an important meeting, read the agenda and prepare one useful point: a data point, a risk, a question that moves the decision forward. One clear contribution beats five vague ones.</p>
<h3>Say it clearly: point, reason, example</h3>
<ol>
<li><b>Point:</b> "I think we should launch in Pune before Bengaluru."</li>
<li><b>Reason:</b> "Our pilot data shows Pune customers renew 15% more often."</li>
<li><b>Example or next step:</b> "We could run a four-week Pune launch and decide on Bengaluru after."</li>
</ol>
<h3>Practical habits</h3>
<ul>
<li><b>Speak early.</b> The longer you wait, the harder it gets, and the more likely someone else makes your point.</li>
<li><b>Cut fillers:</b> "basically", "like", "actually", "so yeah". Pause instead; it sounds more confident.</li>
<li><b>Build on others:</b> "Adding to Priya's point…" is collaborative and keeps you in the conversation.</li>
<li><b>If you're interrupted,</b> calmly: "I'd like to finish my point, then I'd love to hear yours."</li>
</ul>
<p><b>Read the room.</b> Meeting norms differ by company, team and culture. Where hierarchy is strong, juniors may be expected to speak after seniors; adapt the timing, not the habit: share your point with your manager beforehand, or ask, "May I add one point?"</p>
<div class="case"><b>Ishaan</b>Ishaan prepares one point per client meeting and says it within the first 15 minutes, using point, reason, next step. Within a month, his manager starts asking, "Ishaan, what do you think?"</div>
<div class="apply"><b>Try it at work</b><ol><li>Rewrite your next three work emails so the ask or answer is in the first line, with a subject line that states the action.</li><li>Before your next important meeting, prepare one point using point, reason, next step.</li><li>Say it within the first 15 minutes.</li></ol></div>
<ul class="key"><li>Prepare one strong contribution.</li><li>Point, reason, example or next step.</li><li>Speak early, cut fillers, build on others.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Better contribution?',
          questions: [
            { q: 'Which is the clearest way to contribute in a client meeting?', o: ['"So, basically, I was kind of thinking maybe we could, like, look at Pune?"', '"I recommend we launch in Pune first. Our pilot shows 15% higher renewals there. A four-week launch would let us decide on Bengaluru with real data."', '"I agree with everyone."', '"I have a lot of thoughts; let me share all of them."'], a: 1, w: 'Point, reason and next step, with no fillers.' },
            { q: 'A senior colleague interrupts Ishaan mid-point. Best response?', o: ['Stay silent for the rest of the meeting', '"I’d like to finish this point quickly, then I’d love to hear your view."', 'Interrupt back loudly', 'Complain about it afterwards'], a: 1, w: 'Calm, polite and firm.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What does BLUF mean?', o: ['Brief lines up front', 'Bottom line up front', 'Background leads, update follows', 'Be lean, use facts'], a: 1, w: 'Lead with the ask or answer.' },
      { q: 'Which is the clearest request?', o: ['"Kindly do the needful at the earliest, as discussed."', '"Please send the signed contract by 5 pm Thursday."', '"Please revert on the contract at your earliest convenience."', '"Contract: as per below, please action."'], a: 1, w: 'Specific action and deadline.' },
      { q: 'A tense disagreement has gone back and forth over 10 chat messages. Best move?', o: ['Write one detailed message answering every point', 'Move to a quick call, then confirm the outcome in writing', 'Stop replying and let the thread cool down', 'Add your manager to the chat to settle it'], a: 1, w: 'Talk through complexity and emotion.' },
      { q: 'A simple structure for speaking up in meetings is:', o: ['Background, data, then the point at the end', 'Point, reason, example or next step', 'Context, options, then a question to the room', 'Apology, point, then a check for objections'], a: 1, w: 'Clear and easy to follow.' },
    ],
  },
  {
    id: 's2',
    title: 'Listening and emotional intelligence',
    summary: 'Active listening, the components of emotional intelligence, and responding instead of reacting.',
    lessons: [
      {
        id: 's2l1',
        title: 'Active listening',
        mins: 4,
        html: `
<p>Most of us listen while preparing our reply. Active listening means listening to understand first, and showing the other person that you did.</p>
<h3>Four techniques</h3>
<table class="tbl"><thead><tr><th>Technique</th><th>What you do</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Attend</b></td><td>Full attention: phone away, face them (eye-contact norms vary), no interrupting</td><td>Closing your laptop when a colleague starts talking</td></tr>
<tr><td><b>Paraphrase</b></td><td>Repeat the meaning in your own words</td><td>"So the main issue is the client keeps changing the brief?"</td></tr>
<tr><td><b>Ask open questions</b></td><td>Invite more, rather than yes/no</td><td>"What happened next?" "What worries you most about it?"</td></tr>
<tr><td><b>Label the feeling</b></td><td>Name the emotion you notice, tentatively</td><td>"It sounds like that was really frustrating."</td></tr></tbody></table>
<h3>Why it works</h3>
<p>People who feel heard calm down, share more information and become more open to your view. Former FBI hostage negotiator Chris Voss, in <i>Never Split the Difference</i> (2016), calls this "tactical empathy": understanding the other side's feelings and perspective, and saying so, as a tool for any difficult conversation.</p>
<div class="note"><b>Understanding is not agreeing</b>You can show you understand someone's frustration without agreeing that they are right. "I can see why that felt unfair" keeps the conversation open while you still disagree on the facts.</div>
<ul class="key"><li>Attend, paraphrase, ask open questions, label feelings.</li><li>Feeling heard makes people calmer and more open.</li><li>Understanding is not the same as agreeing.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which active-listening technique is this?',
          buckets: ['Paraphrase', 'Open question', 'Label the feeling'],
          items: [
            ['"So you’re saying the timeline was set before you were consulted?"', 0, 'Restates their meaning.'],
            ['"What would a fair outcome look like for you?"', 1, 'Invites a full answer.'],
            ['"It sounds like you felt blindsided in that meeting."', 2, 'Names the emotion tentatively.'],
            ['"How did the client react when you told them?"', 1, 'Opens the conversation further.'],
          ],
        },
      },
      {
        id: 's2l2',
        title: 'Emotional intelligence at work',
        mins: 4,
        html: `
<p>Psychologists Peter Salovey and John Mayer set out the idea of emotional intelligence in 1990; Daniel Goleman's bestseller <i>Emotional Intelligence</i> (1995) brought it to a wide audience, and in a 1998 <i>Harvard Business Review</i> article on leadership he described five components that matter at work:</p>
<table class="tbl"><thead><tr><th>Component</th><th>What it looks like</th></tr></thead><tbody>
<tr><td><b>Self-awareness</b></td><td>Knowing your emotions, strengths and triggers ("I get defensive when my numbers are questioned")</td></tr>
<tr><td><b>Self-regulation</b></td><td>Managing your reactions: pausing before replying to an annoying email</td></tr>
<tr><td><b>Motivation</b></td><td>Drive that comes from the work itself, not just rewards</td></tr>
<tr><td><b>Empathy</b></td><td>Understanding others' feelings and perspectives</td></tr>
<tr><td><b>Social skill</b></td><td>Building relationships, persuading, managing conflict</td></tr></tbody></table>
<h3>Can it be learned?</h3>
<p>To a degree. A 2019 meta-analysis of training studies (Mattingly and Kraiger) found moderate improvements, though many studies rely on self-reports. Researchers continue to debate how emotional intelligence should be defined and measured, and claims that it matters "more than IQ" are often overstated. But the practical skills, noticing your reactions, managing them, and reading others, help at work.</p>
<h3>A simple self-awareness practice</h3>
<p>At the end of each day for two weeks, note one moment you felt a strong reaction, what triggered it, and how you responded. Patterns appear quickly, and patterns can be changed.</p>
<ul class="key"><li>Self-awareness, self-regulation, motivation, empathy, social skill.</li><li>The skills can be practised; be wary of overstated claims.</li><li>Track your triggers to change your patterns.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which emotional intelligence component is shown?',
          buckets: ['Self-awareness', 'Self-regulation', 'Empathy', 'Social skill'],
          items: [
            ['Ishaan notices he gets irritated when interrupted, and why', 0, 'Knowing his own triggers.'],
            ['He waits an hour before replying to a sharp email', 1, 'Managing his reaction.'],
            ['He realises a quiet colleague may be overwhelmed by a new project', 2, 'Reading someone else’s feelings.'],
            ['He brings two arguing teammates together to find a shared plan', 3, 'Managing relationships and conflict.'],
          ],
        },
      },
      {
        id: 's2l3',
        title: 'Respond, don’t react',
        mins: 4,
        html: `
<p>Under stress, the brain's fast threat response can take over: we snap, defend or shut down. The skill is creating a small gap between the trigger and your response.</p>
<h3>A four-step pause</h3>
<ol>
<li><b>Notice:</b> "I'm getting angry."</li>
<li><b>Name it:</b> in a 2007 brain-imaging study led by Matthew Lieberman, putting a feeling into words ("affect labelling") reduced activity in the amygdala, a region linked to threat responses.</li>
<li><b>Breathe:</b> a few slow breaths before speaking or typing.</li>
<li><b>Choose:</b> "What outcome do I want from this conversation?" Then respond towards that outcome.</li>
</ol>
<h3>Useful phrases</h3>
<ul>
<li>"Let me think about that and get back to you this afternoon."</li>
<li>"Can you help me understand what led to this?"</li>
<li>"I want to get this right. Can we go through it step by step?"</li>
</ul>
<div class="case"><b>Ishaan</b>A partner criticises Ishaan's analysis in front of a client. His instinct is to defend every number. Instead he says, "Good challenge; let me check those figures and send an update by 4 pm." He finds one real error, fixes it, and the partner notes how professionally he handled it.</div>
<div class="apply"><b>Try it at work</b><ol><li>In your next three one-to-one conversations, paraphrase at least once and label one feeling.</li><li>For two weeks, note one daily moment you reacted strongly: trigger, feeling, response.</li><li>Pick one holding phrase you will use next time you feel triggered.</li></ol></div>
<ul class="key"><li>Notice, name, breathe, choose.</li><li>Buy time with a calm holding phrase.</li><li>Respond towards the outcome you want.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'How should Ishaan respond?',
          questions: [
            { q: 'A colleague sends a sharp message in the team group: "Who messed up the client numbers again?" Ishaan made the error. Best response?', o: ['Reply angrily that others make mistakes too', 'Pause, then reply calmly: "That was me. I’ve found the error and will send corrected numbers by 3 pm."', 'Ignore it', 'Leave the group'], a: 1, w: 'Owning it calmly with a fix ends the drama and builds trust.' },
            { q: 'In a heated meeting Ishaan feels his face getting hot. What is the best first step?', o: ['Speak immediately to defend himself', 'Notice and name the feeling to himself, take a breath, then decide what outcome he wants', 'Walk out', 'Raise his voice'], a: 1, w: 'The pause turns a reaction into a choice.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which is paraphrasing?', o: ['"It sounds like that was really frustrating."', '"So the main problem is the deadline was set without you?"', '"What happened after the deadline was set, and who decided it in the end?"', '"I hear you, but the deadline was fixed before either of us joined."'], a: 1, w: 'Restating their meaning shows you understood.' },
      { q: 'Showing you understand someone’s frustration means:', o: ['You accept that their account of the facts is correct and yours is not', 'You acknowledge their feelings, while you may still disagree on facts', 'You agree to give them what they asked for, so the tension ends quickly', 'You put your own view aside for now'], a: 1, w: 'Understanding is not agreement.' },
      { q: 'Pausing before replying to an irritating email shows:', o: ['Empathy towards the sender', 'Self-regulation', 'Motivation', 'Social skill'], a: 1, w: 'Managing your reaction.' },
      { q: 'A helpful phrase to buy time when you feel triggered is:', o: ['"Fine, let\'s just do it your way then."', '"Let me think about that and get back to you this afternoon."', '"Honestly, that is not what we agreed."', '"Calm down, this is not a big deal."'], a: 1, w: 'Calm, professional, and it creates space to respond well.' },
    ],
  },
  {
    id: 's3',
    title: 'Influence without authority',
    summary: 'Cialdini’s principles of persuasion used ethically, the "currencies" of influence, and building credibility over time.',
    lessons: [
      {
        id: 's3l1',
        title: 'The principles of persuasion',
        mins: 4,
        html: `
<p>Psychologist Robert Cialdini's <i>Influence</i> (first published in 1984; a seventh principle, unity, which he introduced in 2016, was added in the 2021 edition) describes principles that shape how people say yes. Used honestly, they help good ideas win. Used to deceive, they backfire and damage trust.</p>
<table class="tbl"><thead><tr><th>Principle</th><th>Idea</th><th>Ethical workplace use</th></tr></thead><tbody>
<tr><td><b>Reciprocity</b></td><td>People return favours</td><td>Help colleagues generously before you need something</td></tr>
<tr><td><b>Commitment and consistency</b></td><td>People act in line with what they said before</td><td>Get agreement on a small first step</td></tr>
<tr><td><b>Social proof</b></td><td>People follow what similar others do</td><td>"Two other teams have already adopted this template"</td></tr>
<tr><td><b>Authority</b></td><td>People trust credible experts</td><td>Cite the data and credible sources; show your relevant experience</td></tr>
<tr><td><b>Liking</b></td><td>People say yes to those they like and relate to</td><td>Find genuine common ground; be warm and helpful</td></tr>
<tr><td><b>Scarcity</b></td><td>People value what is rare or might be lost</td><td>Point out real deadlines and what is lost by waiting, honestly</td></tr>
<tr><td><b>Unity</b></td><td>People favour those they see as "one of us"</td><td>Frame shared goals: "We both want this client to renew"</td></tr></tbody></table>
<div class="note"><b>The line</b>Influence is ethical when it is true and in the other person's interest too. Fake deadlines, invented social proof or flattery are manipulation, and people remember.</div>
<ul class="key"><li>Seven principles: reciprocity, commitment, social proof, authority, liking, scarcity, unity.</li><li>Use them honestly, to help good ideas win.</li><li>Fake urgency or invented proof destroys trust.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which principle is Ishaan using?',
          buckets: ['Reciprocity', 'Social proof', 'Commitment', 'Unity'],
          items: [
            ['He helped the design team with their data last month; now he asks for a quick slide', 0, 'Returning a favour.'],
            ['"Three other project teams already use this tracker"', 1, 'What similar others do.'],
            ['He asks the manager to agree first to a two-week trial, not a full rollout', 2, 'A small first commitment.'],
            ['"We’re all trying to win this account, so let’s align on one story"', 3, 'Shared identity and goal.'],
          ],
        },
      },
      {
        id: 's3l2',
        title: 'Currencies: what others value',
        mins: 4,
        html: `
<p>Allan Cohen and David Bradford's <i>Influence Without Authority</i> (first published in 1990) frames workplace influence as exchange. You get cooperation by offering things the other person values, their "currencies". The authors group them as inspiration-, task-, position-, relationship- and personal-related; the table shows common examples.</p>
<h3>Common currencies</h3>
<table class="tbl"><thead><tr><th>Currency</th><th>Example</th></tr></thead><tbody>
<tr><td>Task help</td><td>Doing part of the analysis for them, sharing a useful template</td></tr>
<tr><td>Information</td><td>Early insight into a client's plans</td></tr>
<tr><td>Recognition</td><td>Crediting them in front of their manager</td></tr>
<tr><td>Visibility</td><td>A chance to present to senior leaders</td></tr>
<tr><td>Learning</td><td>Exposure to a new skill or industry</td></tr>
<tr><td>Personal support</td><td>Listening, backing them in a tough moment</td></tr></tbody></table>
<h3>How to use it</h3>
<ol>
<li>Think about the other person's world: pressures, goals, what their boss judges them on.</li>
<li>Find what they value that you can offer.</li>
<li>Make your ask in terms of their goals, not just yours.</li>
</ol>
<div class="case"><b>Ishaan</b>Ishaan needs the data engineering team to prioritise his request. Instead of pushing, he learns their lead is judged on reducing ad hoc requests. Ishaan offers to turn his request into a reusable dashboard other analysts can use. The lead agrees, and credits Ishaan in her update.</div>
<ul class="key"><li>Influence is exchange: offer what others value.</li><li>Learn their pressures and how they are judged.</li><li>Frame your ask around their goals.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Find the currency.',
          questions: [
            { q: 'A senior colleague in another team is judged on being seen by leadership. Ishaan needs her input on a deck. Which offer fits her currency?', o: ['Free lunch', 'Inviting her to present her section to the client leadership', 'Doing nothing', 'Copying her manager on a complaint'], a: 1, w: 'Visibility is what she values.' },
            { q: 'What is the first step in using currencies?', o: ['Make a list of what you need', 'Understand the other person’s goals and pressures', 'Escalate to their manager', 'Send a formal request'], a: 1, w: 'You cannot offer the right currency without knowing their world.' },
          ],
        },
      },
      {
        id: 's3l3',
        title: 'Credibility: the base of all influence',
        mins: 4,
        html: `
<p>Over time, persuasion tactics matter far less than whether people trust you. Credibility builds slowly and can be lost in a day.</p>
<h3>What builds it</h3>
<ul>
<li><b>Reliability:</b> do what you said, when you said. Small promises kept matter most.</li>
<li><b>Competence:</b> be genuinely good at your core work, and be honest about what you don't know.</li>
<li><b>Candour:</b> flag problems early, including your own mistakes.</li>
<li><b>Generosity:</b> help others succeed and share credit.</li>
</ul>
<h3>A persuasive pitch, step by step</h3>
<ol>
<li>Start from their goal: "You want renewals above 90%."</li>
<li>State your proposal clearly.</li>
<li>Give the evidence: data, a pilot result, an example.</li>
<li>Address the obvious objection before they raise it.</li>
<li>Ask for a small, specific next step.</li>
</ol>
<div class="apply"><b>Try it at work</b><ol><li>Pick one thing you need from someone outside your team. Write down their goals, pressures and the currencies they value.</li><li>Structure your request with the five-step pitch.</li><li>List three small promises you will keep this week to build reliability.</li></ol></div>
<ul class="key"><li>Reliability, competence, candour and generosity build credibility.</li><li>Pitch from their goal, with evidence, objections handled, and a small next step.</li><li>Over time, credibility outweighs any tactic.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Order Ishaan’s pitch steps as they should be delivered. Higher score = earlier.',
          scoreLabel: 'Order (higher comes first)',
          formula: 'the pitch structure in this lesson',
          items: [
            { label: 'Start from the manager’s goal: renewals above 90%', meta: 'Their goal', score: 5 },
            { label: 'Propose a monthly client health check', meta: 'Clear proposal', score: 4 },
            { label: 'Show the pilot: two at-risk clients saved', meta: 'Evidence', score: 3 },
            { label: '"It takes 2 hours a month, which I can cover"', meta: 'Objection handled', score: 2 },
            { label: 'Ask to trial it with five clients next month', meta: 'Small next step', score: 1 },
          ],
        },
      },
    ],
    checkpoint: [
      { q: '"Three other teams already use this template" uses which principle?', o: ['Commitment and consistency', 'Social proof', 'Reciprocity', 'Authority of experts'], a: 1, w: 'People follow what similar others do.' },
      { q: 'Which use of scarcity is ethical?', o: ['Inventing a deadline so that a slow decision-maker finally speeds up', 'Pointing out a real deadline and what is lost by waiting', 'Stressing the worst-case risks, even unlikely ones, so they act sooner', 'Saying places are limited when they are not'], a: 1, w: 'True and in their interest.' },
      { q: 'In Cohen and Bradford’s model, "currencies" are:', o: ['Favours you must repay in full before you can ask for anything new at all', 'Things others value that you can offer in exchange for cooperation', 'The formal authority and budget that come with your job title and level', 'Budget you can move to other teams'], a: 1, w: 'Influence as exchange.' },
      { q: 'What is the foundation of lasting influence?', o: ['Mastering persuasion techniques like social proof', 'Credibility built through reliability, competence and candour', 'A senior job title and access to leadership', 'Being the most vocal person in meetings'], a: 1, w: 'Trust outweighs technique.' },
    ],
  },
];
