import type { Module } from '../types';

// Data Storytelling with Excel, SQL and AI, modules 7 and 8.
export const PART3: Module[] = [
  {
    id: 'd7',
    title: 'The so-what: from findings to a recommendation',
    summary: 'Structure your message top-down, separate correlation from causation, and present a recommendation leaders can act on.',
    lessons: [
      {
        id: 'd7l1',
        title: 'Lead with the answer: the pyramid',
        mins: 4,
        html: `
<p>Analysts tend to tell the story in the order they did the work: "First I pulled the data, then I cleaned it, then I noticed…". Leaders want it the other way round: the answer first, then the reasons, then the detail if they ask.</p>
<h3>The Pyramid Principle</h3>
<p>Barbara Minto developed this structure as a consultant at McKinsey and set it out in <i>The Pyramid Principle</i>:</p>
<ol>
<li><b>The answer</b> at the top: your main recommendation in one or two sentences.</li>
<li><b>Two to four supporting points</b> that each back the answer.</li>
<li><b>Evidence</b> under each point: the charts and numbers.</li>
</ol>
<h3>Situation, complication, resolution</h3>
<p>To open, Minto suggests a short frame: a situation the audience already agrees with, the complication that changes it, and the question this raises, which your answer resolves. Many people shorten it to situation, complication, resolution (SCR):</p>
<table class="tbl"><thead><tr><th>Part</th><th>Sana's version</th></tr></thead><tbody>
<tr><td><b>Situation</b></td><td>Instagram is our biggest ad channel: ₹20 lakh a quarter.</td></tr>
<tr><td><b>Complication</b></td><td>Its customers return 14% of orders, nearly double Google's 8%, so its profit per order is lower.</td></tr>
<tr><td><b>Resolution</b></td><td>Move ₹5 lakh from Instagram to Google next quarter as a test, and fix the serum product page driving most Instagram returns.</td></tr></tbody></table>
<div class="note"><b>The elevator test</b>If you had 30 seconds with the CEO in a lift, what would you say? That sentence is the top of your pyramid. If you cannot write it, you are not ready to make slides.</div>
<ul class="key"><li>Answer first, then two to four reasons, then evidence.</li><li>Open with situation, complication, resolution.</li><li>If you cannot say it in 30 seconds, you are not ready.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which opening is better for the leadership team?',
          questions: [
            { q: 'Sana has five minutes in the leadership meeting.', o: ['"I pulled six months of data from three systems and cleaned 12,000 rows…"', '"I recommend moving ₹5 lakh of Instagram budget to Google next quarter as a test. Here’s why: Instagram customers return nearly twice as often…"', '"Let me show you 14 charts."', '"The data is complex and there are many ways to read it."'], a: 1, w: 'Answer first, then the reasons. The method can come if they ask.' },
            { q: 'Which is a "complication" in SCR?', o: ['"We sell skincare online and in stores."', '"Our fastest-growing channel has the highest return rate, which is eating its profit."', '"We should test a budget shift."', '"Here is the appendix."'], a: 1, w: 'The complication is the tension that makes a decision necessary.' },
          ],
        },
      },
      {
        id: 'd7l2',
        title: 'Correlation, causation and Simpson’s paradox',
        mins: 5,
        html: `
<p>The fastest way to lose credibility is to claim something caused a result when the data only shows the two moved together.</p>
<h3>Correlation is not causation</h3>
<p>Ice cream sales and drowning deaths both rise in summer. Ice cream does not cause drowning; hot weather drives both. In business data, look for the hidden third factor:</p>
<ul>
<li>"Customers who use our app spend more." Or do big spenders simply download the app?</li>
<li>"Stores with more staff sell more." Or do busier stores get more staff?</li>
</ul>
<p>To show cause, you need a fair comparison, ideally an experiment: change one thing for a random group and compare with a group where you did not (an A/B test).</p>
<h3>Simpson's paradox</h3>
<p>A trend can reverse when you split data into groups. In a famous 1973 example from the University of California, Berkeley, overall graduate admissions seemed to favour men (about 44% of male applicants admitted against 35% of female). Analysed department by department (Bickel and colleagues, <i>Science</i>, 1975), there was no pattern of bias against women; if anything, a small one in their favour. Women had applied more often to the most competitive departments, which dragged their overall rate down.</p>
<p>In business: a discount might seem to lower conversion overall, while raising it in every single customer segment, because the discount was mostly shown to low-intent visitors.</p>
<h3>Language that stays honest</h3>
<table class="tbl"><thead><tr><th>Overclaims</th><th>Honest</th></tr></thead><tbody>
<tr><td>"The new page caused a 12% rise in sales"</td><td>"Sales rose 12% after the new page launched; the A/B test is needed to confirm the cause"</td></tr>
<tr><td>"App users are more loyal because of the app"</td><td>"App users buy more often; we don't yet know whether the app causes it"</td></tr></tbody></table>
<ul class="key"><li>Two things moving together does not prove one causes the other.</li><li>Check for hidden factors; use experiments to show cause.</li><li>Split by segment: totals can reverse (Simpson’s paradox).</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Can Sana claim cause, or only correlation?',
          buckets: ['Cause supported', 'Only correlation'],
          items: [
            ['Customers who received the loyalty email bought more (the email went to people who had already bought twice)', 1, 'They were already more loyal: a hidden factor.'],
            ['A randomly chosen half of visitors saw the new checkout; their conversion was higher, and the test ran long enough', 0, 'A randomised A/B test supports a causal claim.'],
            ['Stores that play music sell more (busier city-centre stores are the ones playing music)', 1, 'Location could explain both.'],
            ['Cities with more delivery partners have faster delivery', 1, 'Partners may go where demand is high; the direction is unclear.'],
          ],
        },
      },
      {
        id: 'd7l3',
        title: 'The one-page recommendation',
        mins: 5,
        html: `
<p>The final product of most analysis should fit on one page, with an appendix for anyone who wants detail.</p>
<h3>A one-page structure</h3>
<ol>
<li><b>Headline:</b> the recommendation in one sentence.</li>
<li><b>Why:</b> two to four bullet points, each with a number.</li>
<li><b>One or two charts</b> with takeaway titles.</li>
<li><b>What we are not sure about:</b> the limits of the data, honestly.</li>
<li><b>Next step and decision needed:</b> who decides what, by when.</li>
</ol>
<h3>Caveats build trust</h3>
<p>Stating limits does not weaken your case; it shows you have checked. "This covers April to September only and excludes store orders" lets leaders judge the risk. Hiding it, and having the CFO discover it, destroys trust in every analysis you do later.</p>
<h3>Present for your audience</h3>
<table class="tbl"><thead><tr><th>Audience</th><th>Wants</th></tr></thead><tbody>
<tr><td>CEO / founder</td><td>The decision, the money involved, the risk</td></tr>
<tr><td>Finance</td><td>How the numbers reconcile with their reports</td></tr>
<tr><td>Marketing or operations team</td><td>What exactly to change and how to measure it</td></tr></tbody></table>
<div class="case"><b>Sana's page</b><b>Headline:</b> Shift ₹5 lakh from Instagram to Google ads next quarter as a test.<br>Why: Instagram return rate 14% vs Google 8%; profit per order ₹210 vs ₹340; 60% of Instagram returns are one serum.<br>Not sure: only six months of data; store orders excluded.<br>Decision needed: head of growth, by 25 October.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write the 30-second elevator version of your current analysis.</li><li>Lay it out as a pyramid: answer, two to four reasons, the evidence for each.</li><li>Draft the one-page recommendation, including a "what we are not sure about" line and the decision needed.</li></ol></div>
<ul class="key"><li>One page: headline, reasons with numbers, a chart, caveats, decision needed.</li><li>Caveats build trust.</li><li>Shape the detail to the audience.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Improve the page.',
          questions: [
            { q: 'Sana’s data excludes store orders, which are 15% of revenue. What should she do?', o: ['Leave it out so the recommendation looks stronger', 'State it clearly in a short "what we are not sure about" line', 'Make up an estimate for stores', 'Delay the analysis by three months'], a: 1, w: 'Stating limits lets leaders judge risk and protects your credibility.' },
            { q: 'Which ending is most useful?', o: ['"Let me know your thoughts."', '"Decision needed: approve the ₹5 lakh test by 25 October; we will report results in 6 weeks."', '"Thank you."', '"Questions?"'], a: 1, w: 'A specific decision, owner, date and follow-up turns analysis into action.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In the Pyramid Principle, what comes first?', o: ['The situation and background', 'The answer or recommendation', 'The key evidence and charts', 'The method and data sources'], a: 1, w: 'Lead with the answer.' },
      { q: 'App users spend more than other customers. What can you conclude?', o: ['The app causes higher spending, if the gap is large', 'They are correlated; big spenders may simply be more likely to install the app', 'Promoting the app to all customers will raise their spending by roughly the gap we see today', 'Nothing useful, as correlation is meaningless'], a: 1, w: 'You need a fair comparison or experiment to show cause.' },
      { q: 'Simpson’s paradox is when:', o: ['A trend in combined data reverses within each subgroup', 'A small group shows a huge percentage change from a tiny base', 'A joined table repeats rows and inflates totals without any error message', 'Two unrelated measures move together by chance'], a: 0, w: 'Always check segments before concluding.' },
      { q: 'Why include caveats in a recommendation?', o: ['To protect yourself if the decision goes wrong and someone asks questions later', 'So decision-makers can judge the risk, and to protect your credibility', 'Because leaders expect a balanced view with pros and cons for every option', 'To show how much work went into the analysis'], a: 1, w: 'Honest limits build trust.' },
    ],
  },
  {
    id: 'd8',
    title: 'Using AI to analyse faster, and checking it',
    summary: 'Let AI write formulas, SQL and first drafts of analysis, then verify everything it tells you before it reaches a slide.',
    lessons: [
      {
        id: 'd8l1',
        title: 'Where AI speeds up analysis',
        mins: 4,
        html: `
<p>AI assistants such as ChatGPT, Gemini, Claude and Copilot in Excel can cut hours from routine analysis. Used well, they handle the slow parts while you keep the judgement.</p>
<table class="tbl"><thead><tr><th>Task</th><th>How AI helps</th><th>Your job</th></tr></thead><tbody>
<tr><td>Formulas</td><td>"Write an Excel formula that flags duplicate order IDs in column A"</td><td>Test it on rows you can check by hand</td></tr>
<tr><td>SQL</td><td>Drafts a query from a plain-English description of your tables</td><td>Read it line by line; check totals against a known figure</td></tr>
<tr><td>Cleaning ideas</td><td>Suggests how to standardise messy text and dates</td><td>Decide what to keep, change or exclude</td></tr>
<tr><td>First-pass analysis</td><td>AI tools with code execution (data analysis features) can load a file, run summaries and draw charts</td><td>Check each number against the data yourself</td></tr>
<tr><td>Writing</td><td>Turns your findings into a first draft of the one-pager</td><td>Make sure every claim is true and supported</td></tr></tbody></table>
<h3>Prompting for analysis</h3>
<ul>
<li>Describe your tables precisely: names, columns and what one row means.</li>
<li>State the question and the metric definition from Module 1.</li>
<li>Ask it to explain each step and list its assumptions.</li>
<li>Ask for the formula or code, not just the answer, so you can check and reuse it.</li>
</ul>
<ul class="key"><li>AI is fast at formulas, SQL, cleaning ideas, first-pass analysis and drafts.</li><li>Describe tables and definitions precisely.</li><li>Ask for the method and assumptions, not just the answer.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which prompt is better?',
          questions: [
            { q: 'Sana wants SQL from an AI assistant.', o: ['"Write SQL for sales."', '"Table orders: one row per order, columns order_id, order_date, channel, amount, status. Write SQL for delivered-order revenue and order count by channel for April to September 2026, and explain each line."', '"Give me the answer."', '"Be a SQL expert."'], a: 1, w: 'Table structure, filters, metric and a request to explain the steps.' },
            { q: 'Why ask the AI for the formula or code rather than only the result?', o: ['It is shorter', 'So you can check the method and rerun it on new data', 'AI cannot give results', 'It looks more technical'], a: 1, w: 'A visible method is checkable and reusable.' },
          ],
        },
      },
      {
        id: 'd8l2',
        title: 'Verify before you present',
        mins: 4,
        html: `
<p>AI can produce a confident, well-formatted, completely wrong number. In analysis, that is worse than no answer, because it ends up on a slide in front of leadership.</p>
<h3>How AI analysis goes wrong</h3>
<ul>
<li><b>Invented numbers:</b> a chat model without code execution may "estimate" totals instead of calculating them.</li>
<li><b>Wrong assumptions:</b> treating cancelled orders as sales, or summing IDs.</li>
<li><b>Plausible SQL with fan-out:</b> runs without error and doubles revenue (Module 4).</li>
<li><b>Overconfident causal stories:</b> "this caused that" from correlated data.</li>
</ul>
<h3>A verification routine</h3>
<ol>
<li><b>Reconcile one total</b> with a trusted source (finance report, system dashboard).</li>
<li><b>Hand-check a sample:</b> pick three rows and work them out yourself.</li>
<li><b>Re-run it yourself:</b> paste the AI's formula or SQL into your own tool and confirm the result.</li>
<li><b>Question every causal claim</b> using Module 7.</li>
</ol>
<h3>Data privacy</h3>
<p>Customer names, phone numbers and similar details are personal data under India's Digital Personal Data Protection Act, 2023, whose duties for companies are being phased in under the DPDP Rules notified on 14 November 2025, with most obligations applying after an 18-month transition. Upload it only to tools your company has approved for that data. Often you can share just the column names and a few made-up sample rows, and get the formula or SQL you need without exposing real customers.</p>
<div class="note"><b>You own the number</b>If it is on your slide, you are accountable for it, however it was produced.</div>
<ul class="key"><li>AI can invent or miscalculate numbers confidently.</li><li>Reconcile a total, hand-check samples, re-run the method yourself.</li><li>Share only what approved tools are cleared to hold; use sample rows when you can.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Safe to present, or check first?',
          buckets: ['Fine to use after a normal read', 'Verify before presenting'],
          items: [
            ['An AI-suggested chart title rewording your own verified finding', 0, 'The facts are yours and already checked.'],
            ['"Total Q2 revenue was ₹3.4 crore," from a chat with no code run on the data', 1, 'The model may have estimated, not calculated.'],
            ['SQL from AI that joins orders to order items and sums the amount', 1, 'Check for fan-out against a known total.'],
            ['An AI conclusion that the new packaging "caused" fewer returns', 1, 'A causal claim needs a fair comparison.'],
          ],
        },
      },
      {
        id: 'd8l3',
        title: 'Putting it together',
        mins: 4,
        html: `
<p>Here is the whole workflow from this course, in the order you will use it on your next piece of analysis.</p>
<table class="tbl"><thead><tr><th>Step</th><th>What you do</th><th>Module</th></tr></thead><tbody>
<tr><td>1. Question</td><td>Agree the decision, metric, comparison and time frame</td><td>1</td></tr>
<tr><td>2. Data</td><td>Pull with SQL or export; make it tidy; run the sanity checks</td><td>2, 4</td></tr>
<tr><td>3. Explore</td><td>Pivots, medians, segments, distributions; many rough charts for yourself</td><td>3</td></tr>
<tr><td>4. Find the story</td><td>Answer first, two to four reasons, honest caveats; check for causation traps</td><td>7</td></tr>
<tr><td>5. Show it</td><td>One message per chart; right chart type; declutter; highlight; takeaway title</td><td>5, 6</td></tr>
<tr><td>6. Speed up with AI</td><td>Formulas, SQL, drafts, with verification at every step</td><td>8</td></tr>
<tr><td>7. Close</td><td>A one-page recommendation and a clear decision request</td><td>7</td></tr></tbody></table>
<div class="case"><b>Sana, six weeks later</b>The ₹5 lakh test ran. Google customers returned 7.5% of orders against Instagram's 13%, and profit per order held. Leadership moves the budget permanently and fixes the serum page. Her boss's next request arrives with the decision already stated, before Sana even asks.</div>
<div class="apply"><b>Try it at work</b><ol><li>Ask an approved AI tool to write one formula or query you need this week, giving it the table structure but no real customer data.</li><li>Verify the result: reconcile a total and hand-check three rows.</li><li>Run the whole seven-step workflow on one real question and send the one-pager.</li></ol></div>
<ul class="key"><li>Question → data → explore → story → show → close.</li><li>AI speeds every step; verification protects every step.</li><li>Good analysis ends in a decision, not a dashboard.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Put the analysis steps in order: rank by step number, first step at the top. Scores show the reverse order (higher = earlier).',
          scoreLabel: 'Order (higher comes first)',
          formula: 'the workflow in this lesson',
          items: [
            { label: 'Agree the decision and metric with the requester', meta: 'Question', score: 5 },
            { label: 'Pull, tidy and sanity-check the data', meta: 'Data', score: 4 },
            { label: 'Explore with pivots and rough charts', meta: 'Explore', score: 3 },
            { label: 'Write the answer-first story with caveats', meta: 'Story', score: 2 },
            { label: 'Polish charts with takeaway titles and present the one-pager', meta: 'Show and close', score: 1 },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What is the best way to get useful SQL from an AI assistant?', o: ['Paste the full export so it can see the real values, column types and any messy entries', 'Describe the tables, columns, filters and metric, and ask it to explain each step', 'Ask it to act as a senior SQL expert first', 'Ask for the shortest query that gives the answer'], a: 1, w: 'Precise context gives correct, checkable SQL.' },
      { q: 'An AI chat gives you a revenue total without running any code on your data. You should:', o: ['Use it if it is close to what you expected', 'Treat it as unverified until you calculate it yourself', 'Ask the AI to confirm the figure before using it', 'Present it with a note that AI produced it'], a: 1, w: 'Only your own calculation against the data settles it.' },
      { q: 'Before uploading a customer file to any AI tool, you should check:', o: ['That the tool promises to delete your uploads once the chat ends and says it will not train on them', 'That the tool is approved for that kind of data, or share only column names and sample rows', 'That names are removed but phone numbers kept', 'That the file is under the tool’s size limit'], a: 1, w: 'Customer data is personal data under the DPDP Act.' },
      { q: 'Which step comes first in the analysis workflow?', o: ['Pulling, tidying and sanity-checking the data', 'Agreeing the decision and the metric', 'Exploring with pivots and rough charts', 'Writing SQL to get the data'], a: 1, w: 'Everything else depends on the question.' },
    ],
  },
];
