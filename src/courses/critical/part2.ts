import type { Module } from '../types';

// Critical Thinking with AI: Check, Decide, Explain. Modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 'c4',
    title: 'Biases in your own thinking',
    summary: 'Fast and slow thinking, the biases that most affect work decisions, automation bias with AI, and simple debiasing habits.',
    lessons: [
      {
        id: 'c4l1',
        title: 'Fast and slow thinking',
        mins: 5,
        html: `
<p>Psychologist Daniel Kahneman, in <i>Thinking, Fast and Slow</i> (2011), describes two modes of thinking:</p>
<ul>
<li><b>System 1:</b> fast, automatic, effortless. It recognises faces, reads a familiar dashboard, and jumps to conclusions.</li>
<li><b>System 2:</b> slow, deliberate, effortful. It works through the base-rate table or checks an argument step by step.</li>
</ul>
<p>System 1 is right most of the time and makes everyday life possible. But it is prone to predictable errors, especially when a question is unfamiliar, the stakes are high, or you are tired or rushed. Critical thinking is largely knowing when to switch on System 2.</p>
<h3>Signals to slow down</h3>
<ul>
<li>The decision is costly or hard to reverse.</li>
<li>You feel very sure very quickly.</li>
<li>The answer is exactly what you hoped for.</li>
<li>You are under time pressure or emotionally involved.</li>
</ul>
<h3>Worked example: a demo that feels right</h3>
<div class="case"><b>Meera</b>The vendor's live demo catches an obvious fake claim in seconds. Everyone in the room is impressed, and Meera feels a strong pull to say yes. That is the moment to slow down: the demo uses a case chosen to work, she has no idea how often the tool misses fraud, and the feeling is coming from one vivid example. She writes down two questions for the vendor and a list of five of her own real, messy claims to run through the tool before any decision.</div>
<p>A quick System 2 check you can do in two minutes: write down what you would need to see to change your mind, and who could check your reasoning.</p>
<ul class="key"><li>System 1 is fast and intuitive; System 2 is slow and deliberate.</li><li>Intuition is useful but predictably biased.</li><li>Slow down for costly, unfamiliar or emotionally charged decisions.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Trust a quick judgement, or slow down?',
          buckets: ['Quick judgement is fine', 'Slow down'],
          items: [
            ['Choosing which of two meeting rooms to book', 0, 'Low stakes, easily reversed.'],
            ['Recommending a ₹3 crore, three-year fraud-tool contract', 1, 'Costly and hard to reverse.'],
            ['An AI answer that perfectly confirms what you already believed', 1, 'Feeling sure and pleased is a warning sign.'],
            ['Replying "thanks" to a routine update', 0, 'No real decision.'],
          ],
        },
      },
      {
        id: 'c4l2',
        title: 'The biases that matter most at work',
        mins: 5,
        html: `
<table class="tbl"><thead><tr><th>Bias</th><th>What happens</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Confirmation bias</b></td><td>We seek and favour information that supports what we already believe</td><td>Meera likes the vendor, so she reads its successes closely and skims the complaints</td></tr>
<tr><td><b>Anchoring</b></td><td>The first number we hear pulls our estimates towards it</td><td>The vendor opens at ₹5 crore, so ₹3 crore feels cheap</td></tr>
<tr><td><b>Availability</b></td><td>Vivid or recent events feel more common than they are</td><td>One dramatic fraud case in the news makes fraud seem far more frequent</td></tr>
<tr><td><b>Overconfidence</b></td><td>We are more certain of our estimates than accuracy justifies</td><td>"Rollout will take three months", without considering past rollouts that took eight</td></tr>
<tr><td><b>Groupthink</b></td><td>Groups converge and suppress doubts to keep harmony</td><td>Nobody questions the director's favourite option</td></tr>
<tr><td><b>Automation bias</b></td><td>We over-trust answers from automated systems, including AI</td><td>Accepting an AI-generated figure without checking because it "came from the system"</td></tr></tbody></table>
<h3>Automation bias and AI</h3>
<p>Automation bias is well documented in aviation and healthcare: people miss errors when a system usually works. AI assistants are fluent and confident even when wrong, which makes this bias especially dangerous. Fluency is not accuracy.</p>
<h3>Spot the biases</h3>
<div class="case"><b>In a meeting</b>The director says: "I think Vendor B is the one." The first number on the table, a vendor's opening quote of ₹4 crore, is repeated by everyone (<b>anchoring</b>). One analyst recalls a recent news story about a data leak at another insurer and wants to rule out all vendors (<b>availability</b>). Two people have doubts but stay quiet because the director has spoken (<b>groupthink</b>). Meera asks each person to write down a fair price and one concern before anyone speaks again. Three biases are visible in five minutes. One simple process change tackles two of them and brings the third into the open.</div>
<ul class="key"><li>Watch for confirmation, anchoring, availability, overconfidence and groupthink.</li><li>Automation bias makes us over-trust AI and systems.</li><li>A confident, fluent answer is not evidence that it is correct.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Name the bias.',
          buckets: ['Confirmation', 'Anchoring', 'Availability', 'Automation bias'],
          items: [
            ['Meera searches only for "benefits of AI fraud detection"', 0, 'Looking only for support.'],
            ['After a vendor’s ₹5 crore opening, a ₹3.5 crore offer feels like a bargain', 1, 'The first number sets the reference.'],
            ['A recent viral fraud story makes the team overestimate fraud rates', 2, 'Vivid and recent feels common.'],
            ['A colleague pastes an AI-calculated loss figure into a board deck without checking it', 3, 'Over-trusting the system.'],
          ],
        },
      },
      {
        id: 'c4l3',
        title: 'Habits that reduce bias',
        mins: 4,
        html: `
<p>Knowing about biases doesn't stop them; Kahneman admitted that decades of studying them had done little for his own intuition. What helps is building habits and processes that catch them.</p>
<h3>Practical debiasing</h3>
<ul>
<li><b>Consider the opposite:</b> write down the strongest case against your preferred option.</li>
<li><b>Seek disconfirming evidence:</b> search for "problems with", "complaints about" and "failed".</li>
<li><b>Use the outside view:</b> how long did similar projects really take? What happened to others who bought similar tools?</li>
<li><b>Set your own anchor first:</b> estimate the fair price before you see the vendor's number.</li>
<li><b>Collect views independently:</b> ask people to write their view before discussion, so the loudest or most senior voice doesn't anchor everyone.</li>
<li><b>Run a premortem:</b> Gary Klein's technique (Harvard Business Review, 2007). Imagine it is a year later and the decision failed. Each person writes why. This makes it safe to raise doubts.</li>
</ul>
<div class="case"><b>Meera</b>Meera runs a 20-minute premortem with claims, IT and legal. Reasons for imagined failure include: investigators overwhelmed by false alarms, customer complaints from wrongly flagged claims, and data-privacy issues with sending claim data to the vendor's cloud. All three become questions for the trial.</div>
<div class="apply"><b>Try it at work</b><ol><li>For your next significant decision, write the strongest case against your preferred option.</li><li>Look up how similar decisions turned out (the outside view).</li><li>Run a 15-minute premortem with two colleagues.</li></ol></div>
<ul class="key"><li>Build habits: consider the opposite, seek disconfirming evidence, use the outside view.</li><li>Set your own anchor and collect views independently.</li><li>Run a premortem before big decisions.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pick the debiasing habit.',
          questions: [
            { q: 'Meera wants to counter her confirmation bias about the vendor. Best step?', o: ['Read more of the vendor’s case studies', 'Search for complaints and failed implementations, and write the strongest case against', 'Ask the vendor if the tool is good', 'Decide quickly'], a: 1, w: 'Seek out disconfirming evidence.' },
            { q: 'In a premortem, the team:', o: ['Reviews a project after it ends', 'Imagines the decision has failed and lists why', 'Celebrates in advance', 'Writes the contract'], a: 1, w: 'Gary Klein’s technique makes doubts safe to raise.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In Kahneman’s model, System 2 is:', o: ['Fast and automatic', 'Slow and deliberate', 'Driven mainly by emotion', 'Intuitive and effortless'], a: 1, w: 'Switch it on for important decisions.' },
      { q: 'Over-trusting an AI’s answer because it came from a system is:', o: ['Availability bias', 'Automation bias', 'Survivorship bias', 'Anchoring'], a: 1, w: 'Fluency is not accuracy.' },
      { q: 'To avoid being anchored by a vendor’s opening price, you should:', o: ['Accept it as the market rate', 'Write your own fair estimate first', 'Counter at exactly half of it', 'Ignore price and focus only on the features'], a: 1, w: 'Set your own anchor first.' },
      { q: 'Collecting views in writing before discussion helps reduce:', o: ['Groupthink and anchoring on senior voices', 'Meeting costs and meeting time', 'Base-rate neglect in the data', 'Precision of the final vote count in the meeting'], a: 0, w: 'Independent views first.' },
    ],
  },
  {
    id: 'c5',
    title: 'Check AI’s answers',
    summary: 'Why AI gets things wrong, a verification routine, prompting for scrutiny, and deciding how much checking an answer needs.',
    lessons: [
      {
        id: 'c5l1',
        title: 'How AI gets things wrong',
        mins: 5,
        html: `
<p>AI language models generate text by predicting likely next words based on patterns in their training data. That makes them very good at fluent, plausible text, and it also explains their typical errors.</p>
<h3>Common failure modes</h3>
<ul>
<li><b>Fabrication ("hallucination"):</b> invented facts, statistics, quotes, court cases or references that look real.</li>
<li><b>Out-of-date information:</b> models have a training cut-off; rules, prices and people change.</li>
<li><b>Calculation slips:</b> arithmetic and multi-step maths can go wrong unless the tool runs code.</li>
<li><b>Misread context:</b> answering a slightly different question, or missing a detail in a long document.</li>
<li><b>Agreeing too readily:</b> going along with a false premise in your question.</li>
<li><b>Bias from training data:</b> reflecting stereotypes or over-representing some regions, often the US and Europe.</li>
</ul>
<div class="note"><b>Real consequences</b>In 2023 a US federal court in New York fined two lawyers and their firm for filing a brief that cited court cases ChatGPT had invented (Mata v. Avianca). The cases looked convincing, but the lawyers had not verified them, and the judge found they ignored warning signs that the citations were fake.</div>
<h3>Worked example: a confident answer that does not exist</h3>
<div class="case"><b>Meera</b>She asks an assistant which regulator circular covers the use of AI in claims. It replies with a circular number, a date and a one-line summary, all in a confident tone. When Meera searches the regulator's website, nothing matches. The assistant produced something that looks like a typical answer. It had no source to check. She treats the whole answer as unverified and goes to the regulator's site herself.</div>
<p>The risk is highest when you ask for specifics (numbers, citations, names) on a topic the model may not know well. Fluent wording hides the gaps.</p>
<ul class="key"><li>AI predicts plausible text, so errors are fluent and convincing.</li><li>Watch for fabrication, stale facts, maths slips, misread context and false premises.</li><li>You are responsible for anything you pass on.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which failure mode is this?',
          buckets: ['Fabrication', 'Out of date', 'Calculation slip', 'Accepts false premise'],
          items: [
            ['The AI cites a "2022 IRDAI study" with a title that doesn’t exist', 0, 'Invented reference.'],
            ['It states an old regulatory limit that was revised last year', 1, 'Training cut-off.'],
            ['It says 18% of ₹4.5 crore is ₹72 lakh', 2, 'Should be ₹81 lakh.'],
            ['Asked "Why did fraud double last year?", it explains why, though fraud actually fell', 3, 'Went along with the premise.'],
          ],
        },
      },
      {
        id: 'c5l2',
        title: 'A verification routine',
        mins: 5,
        html: `
<p>Not every AI answer needs the same checking. Match the effort to the stakes.</p>
<table class="tbl"><thead><tr><th>Stakes</th><th>Examples</th><th>Check</th></tr></thead><tbody>
<tr><td><b>Low</b></td><td>Brainstorming names, rewording an internal note</td><td>Read it; use your judgement</td></tr>
<tr><td><b>Medium</b></td><td>A summary of a report for your team</td><td>Spot-check key points against the source</td></tr>
<tr><td><b>High</b></td><td>Numbers for leaders, legal or regulatory statements, customer-facing facts, medical or financial advice</td><td>Verify every fact and figure against an original source; recalculate numbers</td></tr></tbody></table>
<h3>The routine for high-stakes answers</h3>
<ol>
<li><b>List the factual claims</b> in the answer: names, numbers, dates, rules, quotes.</li>
<li><b>Verify each against an original source,</b> using SIFT. Open every reference; check it exists and says what is claimed.</li>
<li><b>Recalculate</b> numbers yourself, in a spreadsheet or calculator.</li>
<li><b>Check it answered your actual question,</b> with your context, and that nothing material in the source was left out.</li>
<li><b>Note what you couldn't verify</b> and either remove it or label it.</li>
</ol>
<div class="case"><b>Meera checks an AI summary</b>She asks an assistant to summarise Vendor B's proposal and runs the routine. <b>Wrong:</b> it gives the three-year fee as ₹1.5 crore, but the proposal's ₹60 lakh a year adds up to ₹1.8 crore. <b>Incomplete:</b> it leaves out a one-time integration fee in the annexure. <b>Outdated:</b> it describes data-protection rules that have since been replaced. <b>Unsupported:</b> it says Vendor B "cut false alarms by 40% at a large insurer", but the proposal says no such thing and no source is given. She corrects the first three and deletes the fourth.</div>
<h3>Test it on what you know</h3>
<p>Before trusting a tool on a new task, give it a few questions where you already know the answer. Its accuracy there is a rough guide to how carefully you must check the rest.</p>
<ul class="key"><li>Match checking effort to stakes.</li><li>High stakes: list claims, verify each at the source, recalculate, check fit, label the unverified.</li><li>Test tools on questions you already know.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'How much checking does this AI output need?',
          buckets: ['Low: read and judge', 'Medium: spot-check', 'High: verify everything'],
          items: [
            ['Ten title ideas for an internal newsletter', 0, 'Low stakes.'],
            ['A summary of a 40-page internal training deck for the team to discuss', 1, 'Spot-check key points against the deck.'],
            ['Fraud-loss figures going into a board paper', 2, 'Leaders will act on them.'],
            ['A customer letter explaining why a claim was rejected under a policy clause', 2, 'Customer-facing and regulatory.'],
          ],
        },
      },
      {
        id: 'c5l3',
        title: 'Prompt for scrutiny',
        mins: 5,
        html: `
<p>How you ask affects how reliable the answer is, and you can use AI to help check its own work, as long as you still verify.</p>
<h3>Prompts that improve reliability</h3>
<ul>
<li><b>Give context and sources:</b> paste the actual report and ask it to answer only from that text.</li>
<li><b>Ask it to show its working:</b> "List the figures you used and the calculation."</li>
<li><b>Ask for uncertainty:</b> "Which parts of this are you least sure of?"</li>
<li><b>Ask for the other side:</b> "What are the strongest arguments against this recommendation?"</li>
<li><b>Avoid loaded premises:</b> ask "Did fraud rise or fall last year?" rather than "Why did fraud rise?"</li>
<li><b>Ask for quotes:</b> "Quote the exact sentence from the document that supports each point", then check the quotes exist.</li>
</ul>
<h3>Cross-checking</h3>
<p>Asking a second AI tool, or the same tool in a fresh chat, can surface disagreements worth investigating. Agreement between AI tools is not proof, though: they can share the same mistakes.</p>
<div class="note"><b>Confidentiality</b>Only paste company or customer data into AI tools your organisation has approved for that kind of data.</div>
<h3>A prompt template for scrutiny</h3>
<div class="case"><b>Meera</b>"Here is Vendor B's proposal (pasted below). Answer only from this text. List every cost, with the page or section it came from. Then list claims in the proposal that have no evidence in it. Mark anything you are unsure about. Do not use outside knowledge." She then checks each cost against the proposal herself. The prompt does not make the answer safe, but it makes errors easier to find because every point points back to a place in the document.</div>
<div class="apply"><b>Try it at work</b><ol><li>Take one AI answer you used this week and classify its stakes.</li><li>For a high-stakes answer, list every factual claim and verify each at an original source.</li><li>Give your AI tool three questions you already know the answer to and note its accuracy.</li></ol></div>
<ul class="key"><li>Ground answers in provided sources; ask for working, uncertainty and counterarguments.</li><li>Avoid loaded questions.</li><li>Cross-check, but treat AI agreement as a hint, not proof.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Prompt for scrutiny.',
          questions: [
            { q: 'Which prompt is least likely to produce a misleading answer?', o: ['"Why did our fraud losses double last year?"', '"Using only the attached annual report, did fraud losses rise or fall last year, and by how much? Quote the supporting lines."', '"Tell me about fraud."', '"Confirm that fraud doubled."'], a: 1, w: 'Grounded in a source, neutral and asks for quotes.' },
            { q: 'Two different AI tools give the same statistic. What should Meera conclude?', o: ['It must be true', 'It is a useful hint, but she still needs to verify it at an original source', 'Both tools are wrong', 'Use the average'], a: 1, w: 'AI tools can share the same errors.' },
            { q: 'An AI summary says Vendor B "cut false alarms by 40% at a large insurer". The proposal says nothing about this and no source is given. What should Meera do?', o: ['Keep it, because it sounds specific', 'Ask the AI if it is sure, and keep it if it says yes', 'Remove it, or label it unverified until she finds an original source', 'Soften it to "about 30%" to be safe'], a: 2, w: 'An unsupported claim stays out until a source confirms it. Asking the AI again is not verification.' },
            { q: 'The same summary gets Vendor B’s annual fee right but leaves out a one-time integration fee in an annexure. Which check catches this?', o: ['Recalculating the figures the summary gives', 'Comparing the summary with the whole source, annexures included, for anything material left out', 'Asking a second AI tool for a summary', 'Checking the summary’s spelling and tone'], a: 1, w: 'Recalculating tests only what is there; omissions show up when you compare with the full source.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Why are AI errors hard to spot?', o: ['They only happen with free AI tools', 'Wrong answers read as fluently as right ones', 'They are limited to maths questions', 'The tools flag their own errors'], a: 1, w: 'Fluency hides errors.' },
      { q: 'Which AI output needs the most verification?', o: ['Brainstormed slogans for a campaign', 'Figures going into a board paper', 'A rewording of a casual team note', 'Ideas for a team offsite agenda'], a: 1, w: 'High stakes, high checking.' },
      { q: 'The first step in verifying a high-stakes AI answer is:', o: ['Ask the AI whether it is confident', 'List every factual claim it makes', 'Share it with a colleague for review', 'Reformat it for the audience'], a: 1, w: 'Then check each one.' },
      { q: '"Why did sales fall?" when sales actually rose is a:', o: ['A neutral, open question', 'A loaded premise AI may accept', 'A well-calibrated question', 'A grounded, sourced prompt'], a: 1, w: 'Ask neutrally.' },
    ],
  },
  {
    id: 'c6',
    title: 'Decide and explain',
    summary: 'Weighted decision matrices, expected value, stating confidence honestly, and explaining your reasoning so others can check it.',
    lessons: [
      {
        id: 'c6l1',
        title: 'The weighted decision matrix',
        mins: 5,
        html: `
<p>When options differ on several criteria, a weighted decision matrix makes your reasoning explicit and harder to bias.</p>
<h3>Steps</h3>
<ol>
<li>List the options, including "do nothing" or "improve what we have".</li>
<li>Choose the criteria <b>before</b> scoring, and give each a weight that adds up to 100%.</li>
<li>Score each option on each criterion (for example, 1 to 5, where 5 is always best, so for cost 5 means cheapest), ideally with evidence for each score.</li>
<li>Multiply scores by weights and add them up.</li>
<li>Sense-check: does the result feel wrong? If so, find out why; maybe a criterion is missing.</li>
</ol>
<h3>Meera's matrix</h3>
<table class="tbl"><thead><tr><th>Criterion (weight)</th><th>Vendor A</th><th>Vendor B</th><th>Improve in-house rules</th></tr></thead><tbody>
<tr><td>Real fraud caught (35%)</td><td>4</td><td>3</td><td>2</td></tr>
<tr><td>False-alarm workload (25%)</td><td>2</td><td>4</td><td>3</td></tr>
<tr><td>Cost over 3 years (20%)</td><td>2</td><td>3</td><td>5</td></tr>
<tr><td>Data privacy and compliance (20%)</td><td>3</td><td>4</td><td>5</td></tr>
<tr><td><b>Weighted score</b></td><td><b>2.90</b></td><td><b>3.45</b></td><td><b>3.45</b></td></tr></tbody></table>
<p>Vendor A: 4×0.35 + 2×0.25 + 2×0.20 + 3×0.20 = 1.40 + 0.50 + 0.40 + 0.60 = 2.90. Vendor B and in-house tie at 3.45. A tie is useful information: it tells Meera which assumptions to test next, such as running Vendor B on real claims.</p>
<h3>Test whether the ranking is stable</h3>
<p>Weights are judgement calls, so change them and see what happens. Meera raises "real fraud caught" from 35% to 45% and cuts "false-alarm workload" from 25% to 15%, leaving the others at 20%. Vendor A scores 3.10, Vendor B 3.35 and the in-house option 3.35. The tie at the top survives, and Vendor A is still last. When the ranking holds across a range of reasonable weights, you can trust it more. When it flips with a small change, say so and decide on other grounds.</p>
<p>Also watch for gaming: if someone sets weights after seeing which option they want to win, the matrix only dresses up a decision already made. That is why you fix the criteria and weights before scoring.</p>
<ul class="key"><li>Fix criteria and weights before scoring.</li><li>Include “do nothing” or “improve what we have”.</li><li>Use the result to structure thinking, not to replace judgement.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Weights: impact 50%, cost 30%, speed 20%. Scores (1 to 5): Option P: 5, 2, 3. Option Q: 3, 4, 4. Option R: 2, 4, 5. Option S: 4, 3, 2. Rank by weighted score.',
          scoreLabel: 'Weighted score',
          formula: 'impact × 0.5 + cost × 0.3 + speed × 0.2',
          items: [
            { label: 'Option P', meta: '5, 2, 3', score: 3.7 },
            { label: 'Option Q', meta: '3, 4, 4', score: 3.5 },
            { label: 'Option R', meta: '2, 4, 5', score: 3.2 },
            { label: 'Option S', meta: '4, 3, 2', score: 3.3 },
          ],
        },
      },
      {
        id: 'c6l2',
        title: 'Expected value and honest confidence',
        mins: 4,
        html: `
<h3>Expected value</h3>
<p>When outcomes are uncertain, weigh each by its probability. Expected value = sum of (probability × outcome).</p>
<p>Meera estimates Vendor B will either save ₹1.2 crore a year (60% likely) or ₹20 lakh a year (40% likely, if false alarms swamp investigators). Expected annual saving = 0.6 × 1.2 crore + 0.4 × 0.2 crore = 0.72 + 0.08 = <b>₹80 lakh</b>. If Vendor B's annual cost is ₹60 lakh, the expected net benefit is ₹20 lakh, positive but with a real chance of losing money in a bad year. That argues for a pilot before a long contract.</p>
<p>The estimates are uncertain too, so test what happens if the probabilities change. If the good outcome is only 40% likely, expected saving falls to ₹60 lakh, which merely breaks even.</p>
<h3>Say how confident you are</h3>
<p>Words like "likely" mean very different things to different people. Where it matters, give a rough number or range: "I'm about 70% confident the pilot will meet its target" or "between ₹60 lakh and ₹1 crore a year". Philip Tetlock and Dan Gardner's <i>Superforecasting</i> (2015) describes a large forecasting tournament in which the most accurate forecasters gave precise probabilities and updated them in small steps as new evidence arrived.</p>
<ul class="key"><li>Expected value weighs outcomes by probability.</li><li>Test how the answer changes if your estimates are wrong.</li><li>Give numbers or ranges for confidence, and update them.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Work the numbers.',
          questions: [
            { q: 'A project has a 30% chance of earning ₹50 lakh and a 70% chance of earning ₹10 lakh. What is its expected value?', o: ['₹22 lakh', '₹30 lakh', '₹50 lakh', '₹10 lakh'], a: 0, w: '0.3 × 50 + 0.7 × 10 = 15 + 7 = ₹22 lakh.' },
            { q: 'Which statement communicates confidence most usefully?', o: ['"It will probably work."', '"I’m about 70% confident it meets the target, based on the pilot at the other insurer."', '"Definitely."', '"Who knows?"'], a: 1, w: 'A number plus its basis.' },
          ],
        },
      },
      {
        id: 'c6l3',
        title: 'Explain your reasoning',
        mins: 5,
        html: `
<p>A good decision is only half the job. Others need to understand and trust it, and to be able to spot where you might be wrong.</p>
<h3>A structure for explaining a decision</h3>
<ol>
<li><b>Recommendation:</b> what you propose.</li>
<li><b>Key evidence:</b> the two or three facts that matter most, with sources.</li>
<li><b>Reasoning:</b> how the evidence leads to the recommendation.</li>
<li><b>Options considered:</b> what else you looked at and why it lost.</li>
<li><b>Uncertainty and risks:</b> what you are unsure of and what would change your mind.</li>
<li><b>How AI was used:</b> what it did and how its output was checked.</li>
</ol>
<div class="case"><b>Meera's recommendation</b>"I recommend a 3-month pilot of Vendor B on 20% of motor claims, at ₹15 lakh, rather than a 3-year contract now. Vendor B and improving our own rules scored equally (3.45 of 5); the pilot tells us which is better on our real claims. The main uncertainty is false alarms: with fraud at about 1% of claims, a tool that wrongly flags 5% of genuine claims would see only about 15% of its flags confirmed. We will stop if fewer than 1 in 5 of Vendor B's flags are confirmed fraud. I used an AI assistant to summarise vendor documents; every figure here was checked against the original documents and regulator data."</div>
<h3>Invite challenge</h3>
<p>End by asking what others see that you've missed. Good critical thinkers want their reasoning tested; it is the fastest way to find errors before they become expensive.</p>
<div class="apply"><b>Try it at work</b><ol><li>Pick a decision with at least three options, including improving what you have.</li><li>Build a weighted matrix, setting criteria and weights before scoring.</li><li>Write a six-part explanation and ask one colleague to challenge it.</li></ol></div>
<ul class="key"><li>Recommendation, evidence, reasoning, options, uncertainty, AI use.</li><li>State what would change your mind.</li><li>Invite challenge.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which part of Meera’s explanation is this?',
          buckets: ['Recommendation', 'Evidence', 'Uncertainty', 'How AI was used'],
          items: [
            ['"A 3-month pilot of Vendor B on 20% of motor claims"', 0, 'What she proposes.'],
            ['"Regulator data and our own records show fraud at about 1% of claims"', 1, 'A sourced fact.'],
            ['"The main uncertainty is false alarms: a 5% error rate would leave only about 15% of flags confirmed"', 2, 'What could go wrong or is not yet known.'],
            ['"AI summarised vendor documents; every figure was checked against originals"', 3, 'Transparent AI use.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In a weighted decision matrix, criteria and weights should be set:', o: ['After scoring, to fit the results', 'Before any option has been scored', 'By the vendor, who knows the tool best', 'Whenever the totals look wrong'], a: 1, w: 'Otherwise you can tune them to a favourite.' },
      { q: 'Weights 60% and 40%; an option scores 4 and 2. Its weighted score is:', o: ['3.0', '3.2', '2.8', '6'], a: 1, w: '4 × 0.6 + 2 × 0.4 = 2.4 + 0.8 = 3.2.' },
      { q: 'A 50% chance of ₹40 lakh and a 50% chance of a ₹10 lakh loss has an expected value of:', o: ['₹15 lakh', '₹25 lakh', '₹30 lakh', '₹50 lakh'], a: 0, w: '0.5 × 40 + 0.5 × (−10) = 20 − 5 = ₹15 lakh.' },
      { q: 'A good decision explanation includes:', o: ['Only the recommendation, kept brief', 'Recommendation, evidence, options, risks, AI use', 'The data tables and charts, without comment', 'The final AI output, attached in full'], a: 1, w: 'So others can check it.' },
    ],
  },
];
