import type { Module } from '../types';

// AI for Professionals, modules 7 and 8: using AI safely, spotting hype and measuring value.
export const PART3: Module[] = [
  {
    id: 'a7',
    title: 'Using AI safely',
    summary: 'Confidential and personal data, India’s data protection law, bias, copyright and deepfakes, and your company’s AI policy.',
    lessons: [
      {
        id: 'a7l1',
        title: 'What never goes into a chatbot',
        mins: 5,
        html: `
<p>The fastest way to turn a productivity win into a career problem is to paste the wrong thing into an AI tool. The rules are simple once you know where your text goes.</p>
<h3>Where your prompt goes</h3>
<table class="tbl"><thead><tr><th>Tool</th><th>What usually happens to your data</th></tr></thead><tbody>
<tr><td><b>Free or personal consumer accounts</b></td><td>Conversations may be stored and, depending on the provider and your settings, used to improve the model. Your employer has no contract and no control</td></tr>
<tr><td><b>Company-approved business or enterprise plans</b></td><td>A contract typically says your data is not used for training and sets security and retention rules. Your company can manage and audit use</td></tr>
<tr><td><b>Models hosted by your own company</b></td><td>Data stays on infrastructure your company controls</td></tr></tbody></table>
<p>Settings and terms change, so the real rule is: <strong>use the tools your company has approved, for the data it has approved them for</strong>.</p>
<h3>The red list</h3>
<p>Never paste these into an unapproved tool:</p>
<ul>
<li>Customers' personal data: names with phone numbers, addresses, Aadhaar or PAN numbers, health or financial details.</li>
<li>Employee data: salaries, appraisals, medical leave reasons.</li>
<li>Passwords, API keys, access tokens.</li>
<li>Unreleased financials, deals, legal matters, board papers.</li>
<li>Source code or designs your company has not cleared for AI use.</li>
</ul>
<p>In 2023, engineers at a major electronics company pasted confidential source code into a public chatbot while asking for help; the company then restricted staff use of such tools. It is one of the most cited examples of how this goes wrong.</p>
<div class="note"><b>Anonymise when you can</b>Often you do not need the real details. "Customer A, 54, claim for knee surgery, delayed 18 days" gets you the same draft as the real name and policy number, and you add the specifics yourself afterwards.</div>
<ul class="key"><li>Consumer accounts and company plans treat your data very differently.</li><li>Use approved tools for approved data. When in doubt, leave it out.</li><li>Anonymise: the AI rarely needs real names or numbers to help.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Using a free personal chatbot account, is this safe to paste?',
          buckets: ['Fine to paste', 'Do not paste'],
          items: [
            ['A rough draft of a public blog post about health insurance tips', 0, 'Already meant for the public, with no personal data.'],
            ['A spreadsheet of 200 customers with names, phone numbers and claim amounts', 1, 'Personal data of customers. Never into an unapproved tool.'],
            ['"Customer A, 54, knee surgery claim, delayed 18 days, angry": asking for a reply draft', 0, 'Anonymised. The specifics get added later.'],
            ['Your team’s appraisal ratings, to help write feedback', 1, 'Confidential employee data.'],
            ['An API key that keeps giving an error', 1, 'Secrets never go into a chat. Rotate any key that leaks.'],
            ['A generic question about how to structure a project plan', 0, 'No confidential content at all.'],
          ],
        },
      },
      {
        id: 'a7l2',
        title: 'The rules in India: data protection, deepfakes and governance',
        mins: 5,
        html: `
<p>You do not need to be a lawyer, but you do need to know which rules your AI use touches. Here is the picture in India, as of late 2026.</p>
<h3>The Digital Personal Data Protection Act, 2023 (DPDP Act)</h3>
<p>India's main privacy law covers digital personal data: any information about an identifiable person. Its rules were notified in November 2025 and apply in phases. The core duties for organisations, such as clear notices, security safeguards, breach reporting and data-retention limits, take full effect 18 months after notification, on 13 May 2027. MeitY floated shortening some deadlines in early 2026, but no change had been notified by December 2026, so check before relying on these dates. Penalties can reach ₹250 crore for failing to take reasonable security safeguards. Key ideas for AI use:</p>
<ul>
<li><b>Purpose:</b> personal data collected for one purpose (settling a claim) should not be reused for unrelated purposes without a valid basis.</li>
<li><b>Consent and notice:</b> people should know what their data is used for.</li>
<li><b>Security:</b> the organisation must protect the data, which includes not leaking it into third-party tools.</li>
<li><b>Accountability:</b> your company, as the "data fiduciary", is responsible for what its vendors and tools do with the data.</li>
</ul>
<h3>Deepfakes and AI-generated content</h3>
<p>Amendments to India's IT Rules, notified on 10 February 2026 and in force from 20 February, define "synthetically generated information" (AI-made or AI-altered audio, images and video that look real) and require platforms and AI tools that create or share it to label it prominently. Platforms must also take down unlawful content within three hours of a lawful order, down from 36. If your team makes AI images or voice-overs for marketing, expect platforms to require labels.</p>
<h3>India's AI Governance Guidelines</h3>
<p>In November 2025 the Ministry of Electronics and IT published the India AI Governance Guidelines. They are principle-based guidance, with "do no harm" at the core, rather than a separate AI law. Existing laws, from IT and data protection to consumer and criminal law, still apply to AI, and sector regulators such as the RBI, SEBI and IRDAI set rules for their industries.</p>
<div class="note"><b>Abroad too</b>If your company serves customers in the European Union, the EU AI Act applies in phases. Bans on practices such as social scoring already apply. A 2026 amendment pushed the stricter duties for "high-risk" uses, such as hiring and credit decisions, to December 2027. Your legal team will know which rules bite.</div>
<ul class="key"><li>The DPDP Act governs personal data, including when you use it with AI.</li><li>AI-made realistic media must be labelled on platforms under the 2026 IT Rules amendments.</li><li>India uses guidelines plus existing laws and sector regulators, not one AI law.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Apply the rules.',
          questions: [
            { q: 'Kavya’s team wants to feed customers’ claim histories, collected to settle claims, into an AI tool to target them with sales offers. What is the main concern under the DPDP Act?', o: ['None, the company already has the data', 'Using personal data for a new, unrelated purpose without a valid basis such as consent', 'The file size', 'Sales teams cannot use AI'], a: 1, w: 'Purpose matters: data collected for one reason should not be reused for an unrelated one without a valid basis.' },
            { q: 'Which statement about AI rules in India is accurate?', o: ['India has one comprehensive AI law that replaces all others', 'India relies on principle-based guidelines plus existing laws and sector regulators', 'There are no rules that apply to AI in India', 'Only the EU AI Act applies to Indian companies'], a: 1, w: 'The 2025 guidelines are principle-based; existing laws and regulators like the RBI and IRDAI still apply.' },
          ],
        },
      },
      {
        id: 'a7l3',
        title: 'Bias, copyright and your company’s AI policy',
        mins: 5,
        html: `
<h3>Bias</h3>
<p>AI learns from data, and data reflects the past, including its unfairness. The best-known case: Amazon built an experimental hiring model that learned from ten years of mostly male CVs and began marking down CVs that mentioned "women's"; the company scrapped it, as Reuters reported in 2018. Generative models can also stereotype: ask for "a picture of a doctor" or "a CEO" and see who appears.</p>
<p>Be most careful wherever AI touches decisions about people: hiring, lending, claims, pricing, performance. Ask how the tool was tested for fairness across groups, and keep a person accountable for the decision.</p>
<h3>Copyright and ownership</h3>
<ul>
<li><b>Training data:</b> whether training AI on copyrighted material is legal is being fought in courts around the world. In India, the news agency ANI filed a case against OpenAI in the Delhi High Court in late 2024.</li>
<li><b>Your outputs:</b> AI can reproduce text, images or code close to existing works. Do not publish AI output that copies a recognisable work, logo or character.</li>
<li><b>Who owns AI output:</b> the law is unsettled in many countries. For important work, a meaningful human contribution protects you and your company.</li>
</ul>
<h3>Your company's AI policy</h3>
<p>Many companies now have an AI policy. If yours does not, these are the questions it should answer, and the ones to ask your manager:</p>
<ol>
<li>Which AI tools are approved, and on which plan?</li>
<li>Which types of data may go into each tool?</li>
<li>Which uses need a human review, and which are not allowed at all?</li>
<li>When must we tell customers or readers that AI was used?</li>
<li>Who do I ask when I am unsure, and how do I report a problem?</li>
</ol>
<div class="case"><b>Kavya</b>Kavya writes a one-page AI rulebook for her team: approved tools, a red list of data, "a person reviews anything that mentions money, a deadline or a regulation", and a shared frontier log. Her head of compliance adopts it for two other teams.</div>
<div class="apply"><b>Try it at work</b><ol><li>Find your company's AI policy. If there isn't one, list the five questions from this lesson and ask your manager.</li><li>Check which AI tools you use on personal accounts for work. Move confidential work to approved tools only.</li><li>Rewrite one prompt you used recently so it contains no personal or confidential data.</li></ol></div>
<ul class="key"><li>AI can repeat past bias. Take extra care with decisions about people.</li><li>Copyright law on AI is unsettled; do not publish copies of others' work.</li><li>Know your company's policy, or help write one.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'What should Kavya do?',
          questions: [
            { q: 'A vendor offers a tool that ranks job applicants for Kavya’s open roles. What should she ask first?', o: ['How fast it ranks them', 'How it was tested for accuracy and fairness across groups, and who makes the final decision', 'Whether it has a mobile app', 'How many companies use it'], a: 1, w: 'Hiring is a high-risk use. Evidence of fair, accurate testing and human accountability come first.' },
            { q: 'Marketing wants an AI-generated, realistic video of a "happy customer" for Instagram.', o: ['Post it without mentioning AI', 'Check the company policy and platform rules, and label it as AI-generated', 'Use a real customer’s face without asking', 'AI video is banned in India'], a: 1, w: 'Realistic synthetic media must be labelled under the 2026 IT Rules amendments, and real people need consent.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'You want AI help drafting a reply about a specific customer’s claim, using a personal chatbot account. The safest approach is:', o: ['Paste the full record; the chat is private to your account', 'Anonymise the details, then add the specifics yourself', 'Paste it, then delete the chat from your history afterwards', 'Log in with a colleague’s company account to use the business plan'], a: 1, w: 'The AI rarely needs real personal data to produce a useful draft.' },
      { q: 'Under India’s DPDP Act, who is responsible when personal data leaks through a tool the company uses?', o: ['Only the AI vendor, because the leak happened in its tool', 'The company that holds the data (the data fiduciary)', 'Only the employee who pasted the data into the tool', 'The customer, because they accepted the privacy notice'], a: 1, w: 'The organisation that decides how data is used stays accountable, including for its vendors.' },
      { q: 'What do the February 2026 amendments to India’s IT Rules focus on?', o: ['Banning AI image and video tools in India', 'Labelling AI-made media and faster takedowns', 'Taxing AI companies that operate in India', 'Licensing companies that build AI models'], a: 1, w: 'They define synthetic media and require platforms to label it and act on unlawful content.' },
      { q: 'Where should you be most careful about AI bias?', o: ['Translating product brochures into regional languages', 'Decisions about people, such as hiring and lending', 'Summarising your own meeting notes into action items', 'Generating chart colours and fonts for a presentation'], a: 1, w: 'Bias does the most harm when it shapes decisions about people’s lives.' },
    ],
  },
  {
    id: 'a8',
    title: 'Spotting AI hype and measuring value',
    summary: 'What AI can and cannot do, judging AI products and vendor claims, and working out whether an AI tool pays for itself.',
    lessons: [
      {
        id: 'a8l1',
        title: 'What AI can and cannot do (today)',
        mins: 4,
        html: `
<p>Two mistakes are equally expensive: believing AI can do everything, and assuming it can do nothing useful. The honest middle is where good decisions get made.</p>
<table class="tbl"><thead><tr><th>Strong today</th><th>Weak or unreliable today</th></tr></thead><tbody>
<tr><td>Drafting, rewriting and summarising text</td><td>Guaranteeing facts are correct without a source</td></tr>
<tr><td>Translating and explaining in plain language</td><td>Exact arithmetic across many steps, unless it uses a calculator or code tool</td></tr>
<tr><td>Extracting fields from documents and messages</td><td>Knowing about recent events without search</td></tr>
<tr><td>Writing and explaining code</td><td>Predicting what a specific person will do (who will quit, who will commit fraud)</td></tr>
<tr><td>Brainstorming options and arguing the other side</td><td>Taking accountability or understanding your organisation's unwritten politics</td></tr>
<tr><td>Searching and comparing many documents quickly</td><td>Long, multi-step tasks with no human checks</td></tr></tbody></table>
<h3>Why the hype happens</h3>
<p>In <i>AI Snake Oil</i>, Narayanan and Kapoor point to a few recurring causes: impressive demos that hide failure rates, benchmark scores that do not match real work, products that call ordinary software "AI" to sell it, and predictive tools sold for decisions about people with little evidence they work. Their point is not that AI is fake. It is that each claim needs evidence.</p>
<div class="note"><b>Mollick's fourth rule</b>Ethan Mollick advises assuming that today's AI is the worst you will ever use. Both lessons hold at once: be sceptical of claims now, and retest regularly because the abilities really do improve.</div>
<ul class="key"><li>AI is strong at language, extraction, code and brainstorming.</li><li>It is weak at guaranteed facts, predicting people and unchecked long tasks.</li><li>Ask for evidence for every claim, and retest as models improve.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Should you rely on AI for this today, with normal checks?',
          buckets: ['Strong today', 'Weak today: needs a source, a tool or a person'],
          items: [
            ['Pulling the policy number, date and complaint type out of 500 emails', 0, 'Extraction from text is a strength. Spot-check a sample.'],
            ['Deciding which team member is likely to resign next quarter', 1, 'Predicting individual behaviour is weak and risky.'],
            ['Explaining a technical document in plain language for a new joiner', 0, 'Explaining and simplifying is a core strength.'],
            ['Totalling a 2,000-row spreadsheet in its head', 1, 'Long arithmetic needs a spreadsheet or a code tool.'],
            ['Brainstorming objections a customer might raise to a price rise', 0, 'Generating options and counter-arguments works well.'],
          ],
        },
      },
      {
        id: 'a8l2',
        title: 'Judging AI products and vendor claims',
        mins: 5,
        html: `
<p>Your company will be pitched AI products every month. You do not need to be technical to ask the questions that separate real value from a good demo.</p>
<h3>Ten questions for any AI vendor</h3>
<ol>
<li><b>What exactly does the AI do</b>, and what is ordinary software?</li>
<li><b>Which model is underneath</b>, and can it change without notice?</li>
<li><b>How accurate is it on data like ours</b>, not on a public benchmark or a hand-picked demo?</li>
<li><b>What happens when it is wrong</b>, and how would we know?</li>
<li><b>Where does our data go</b>, is it used for training, and where is it stored?</li>
<li><b>Can we see a pilot</b> on our own cases, with our team scoring the results?</li>
<li><b>Who has used it at our scale</b>, and can we speak to them?</li>
<li><b>How is it priced</b>: per seat, per use, per token? What will it cost at full volume?</li>
<li><b>What actions can it take on its own</b>, and which need our approval?</li>
<li><b>How do we leave</b>: can we export our data and settings?</li>
</ol>
<h3>Red flags</h3>
<ul>
<li>"Our AI is 99% accurate" with no detail on what was measured, on what data.</li>
<li>Claims to predict individual behaviour (attrition, honesty, performance) from thin signals.</li>
<li>No pilot allowed, or the pilot uses only the vendor's data.</li>
<li>Vague answers about data use and storage.</li>
<li>"Fully autonomous" for a high-stakes process, with no human checkpoint.</li>
</ul>
<div class="case"><b>Kavya</b>Two vendors pitch complaint-reply tools. One shows a polished demo. The other offers a two-week pilot on 300 of Kavya's real complaints, scored by her team. The pilot reveals that the polished tool's drafts needed heavy edits on regional-language complaints. She picks the second vendor.</div>
<ul class="key"><li>Ask what it does, how accurate it is on your data, and where the data goes.</li><li>Insist on a pilot with your own cases, scored by your team.</li><li>Unexplained accuracy claims and "fully autonomous" for high stakes are red flags.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Red flag or reasonable claim?',
          buckets: ['Reasonable', 'Red flag'],
          items: [
            ['"Run a free two-week pilot on your own data. Your team scores the results."', 0, 'Testing on your own cases is exactly what you want.'],
            ['"Our AI predicts which employees will resign with 97% accuracy."', 1, 'Predicting individuals, with a bare accuracy number and no detail.'],
            ['"Drafts need human approval before sending; here are our error rates by category."', 0, 'Human checkpoints and honest error data.'],
            ['"It is fully autonomous, so no one needs to review claim decisions."', 1, 'High-stakes decisions with no human in the loop.'],
            ['"We can’t tell you where your data is stored, but it’s secure."', 1, 'Vague answers on data are a deal-breaker.'],
            ['"Pricing is per user per month; this is the cost at your full team size."', 0, 'Clear, scaled pricing.'],
          ],
        },
      },
      {
        id: 'a8l3',
        title: 'Does it pay for itself? Measuring AI’s return',
        mins: 5,
        html: `
<p>"It feels faster" will not get budget approved. A simple, honest return-on-investment (ROI) estimate will, and it also tells you when a tool is not worth it.</p>
<h3>The simple ROI model</h3>
<ol>
<li><b>Time saved:</b> minutes saved per task × tasks per week × people × about 4.3 weeks a month.</li>
<li><b>Minus checking time:</b> time spent reviewing and fixing AI output. Be honest; this is where most estimates are inflated.</li>
<li><b>Value of the time:</b> net hours × cost per hour (salary plus benefits and overheads, divided by working hours).</li>
<li><b>Cost:</b> licences, plus setup and training spread over the months you will use it.</li>
<li><b>Return:</b> (value − cost) ÷ cost.</li>
</ol>
<h3>Measure, don't assume</h3>
<ul>
<li><b>Record a baseline first:</b> how long the task takes now, and its error or rework rate.</li>
<li><b>Pilot with a small group</b> for two to four weeks.</li>
<li><b>Track quality as well as speed:</b> customer complaints, rework, error rates. Faster but worse is not a win.</li>
<li><b>Count what time saved is used for.</b> Saved hours only become value if they go into more cases handled, faster responses or higher-value work.</li>
</ul>
<div class="note"><b>Non-money value counts too</b>Faster replies, fewer weekend backlogs and less tedious work for your team are real benefits. Name them, and measure them where you can (response time, overtime hours, team survey), but keep the money case honest.</div>
<div class="apply"><b>Try it at work</b><ol><li>Record a baseline for the task you chose in Module 6: time per task and rework rate.</li><li>After two weeks with AI, measure again, including checking time.</li><li>Put your real numbers into the ROI calculator and write a one-paragraph recommendation for your manager.</li></ol></div>
<ul class="key"><li>ROI = (value of net time saved − cost) ÷ cost.</li><li>Subtract checking time. Set a baseline before you start.</li><li>Track quality and what saved time is used for, not just speed.</li></ul>`,
        exercise: {
          type: 'calc',
          id: 'roi',
          prompt: 'Kavya’s numbers for AI-drafted complaint replies are filled in. Fold any setup or training cost into the monthly tool cost per person. Change them to match a task in your own job, and watch which numbers decide whether it pays off.',
        },
      },
    ],
    checkpoint: [
      { q: 'Which is AI most reliable at today?', o: ['Predicting which employee will resign next quarter', 'Summarising a long document you supply', 'Confirming a figure is correct without a source', 'Totalling a 2,000-row table in its head'], a: 1, w: 'Summarising supplied text is a core strength. The others are weak spots.' },
      { q: 'A vendor says "our AI is 98% accurate". The best response is:', o: ['Sign quickly, since 98% is above most benchmarks', 'Ask what was measured and pilot it on your own cases', 'Ask them to guarantee 99% accuracy in the contract', 'Compare it with the accuracy other vendors quote'], a: 1, w: 'An accuracy number means nothing without the test behind it.' },
      { q: 'When estimating time saved by an AI tool, what is most often left out?', o: ['The licence cost per user per month', 'Time spent checking and fixing AI output', 'How many people on the team will use it', 'The number of working weeks in a month'], a: 1, w: 'Checking time is real work and must be subtracted.' },
      { q: 'Why record a baseline before a pilot?', o: ['Vendors require one before they agree to a pilot', 'So you can compare time and quality before and after', 'The DPDP Act requires a baseline before any AI tool is used', 'It fixes the price the vendor can charge after the pilot'], a: 1, w: 'Without a baseline, any improvement is a guess.' },
    ],
  },
];
