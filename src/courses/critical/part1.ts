import type { Module } from '../types';

// Critical Thinking with AI: Check, Decide, Explain. Modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 'c1',
    title: 'Spot a weak claim',
    summary: 'Claims versus evidence, the questions that test any claim, and the common reasoning errors that make weak arguments sound strong.',
    lessons: [
      {
        id: 'c1l1',
        title: 'Claims, evidence and reasons',
        mins: 5,
        html: `
<p>Every day at work you receive claims: "This vendor is the industry leader", "Customers want a dark mode", "The new process cut errors by 30%". Some come from colleagues, some from reports, and more and more from AI tools. Critical thinking is the habit of asking what a claim rests on before you act on it.</p>
<h3>Three parts of an argument</h3>
<ul>
<li><b>Claim:</b> what someone wants you to believe or do.</li>
<li><b>Evidence:</b> the facts, data or observations offered in support.</li>
<li><b>Reasoning:</b> why the evidence supports the claim.</li>
</ul>
<p>Weak arguments usually fail at one of these: the claim is vague, the evidence is missing or thin, or the evidence is real but doesn't actually support the claim.</p>
<h3>Five questions for any claim</h3>
<ol>
<li>What exactly is being claimed? (Make it specific.)</li>
<li>What is the evidence, and where did it come from?</li>
<li>How would we know if this were wrong?</li>
<li>What else could explain the same evidence?</li>
<li>Who benefits if I believe it?</li>
</ol>
<div class="case"><b>Running case: Meera</b>Throughout this course you will follow Meera, a senior analyst at a Pune insurance company (a made-up company, built from real situations). Her team has started using AI assistants for research, summaries and first drafts. Her manager has asked her to recommend whether the company should buy an AI-based fraud-detection tool. She will meet vendor claims, statistics, news articles and AI answers along the way.</div>
<h3>Worked example: a vendor claim, taken apart</h3>
<div class="case"><b>Meera</b>The vendor's slide says: "Our tool cuts fraud losses by 40%." <b>Claim:</b> losses fall by 40% (but from what, over what period, at which insurer?). <b>Evidence:</b> a chart from "a leading insurer", with no name and no numbers on the axis. <b>Reasoning:</b> the slide assumes the fall was caused by the tool, and says nothing about other changes that year. Her notes: "Ask for the insurer's name, the loss figures before and after, the period, and what else changed." Nothing here is proved wrong. It simply is not yet evidence.</div>
<p>Notice that the claim, evidence and reasoning can each fail separately. Fixing the evidence does not fix a gap in the reasoning.</p>
<ul class="key"><li>Separate the claim, the evidence and the reasoning.</li><li>Ask: what exactly, what evidence, how could it be wrong, what else explains it, who benefits?</li><li>Apply the same test to people, reports and AI.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'From the vendor’s pitch, is this a claim or evidence?',
          buckets: ['Claim', 'Evidence'],
          items: [
            ['"Our tool is the most trusted fraud solution in India."', 0, 'An assertion with nothing behind it yet.'],
            ['"In a 12-month audit at a named insurer, flagged claims rose from 1.1% to 1.6% of volume, with 40% confirmed as fraud."', 1, 'Specific, checkable data.'],
            ['"You will save crores."', 0, 'A promise, not evidence.'],
            ['"The attached independent audit report shows 40% of flagged claims were confirmed fraud."', 1, 'Data you can read and check.'],
          ],
        },
      },
      {
        id: 'c1l2',
        title: 'Reasoning errors that sound convincing',
        mins: 5,
        html: `
<p>Some arguments are persuasive because of how they are framed, not because they are true. Learn to name the common patterns.</p>
<table class="tbl"><thead><tr><th>Error</th><th>What it looks like at work</th></tr></thead><tbody>
<tr><td><b>Appeal to popularity</b></td><td>"Everyone is moving to this tool, so we should too."</td></tr>
<tr><td><b>Appeal to authority</b> (misplaced)</td><td>"A famous CEO said AI will replace analysts, so it must be true." Authority outside their expertise, or without evidence.</td></tr>
<tr><td><b>False dilemma</b></td><td>"Either we buy this tool or we accept fraud losses." There are usually more options.</td></tr>
<tr><td><b>Hasty generalisation</b></td><td>"Two customers complained, so customers hate the new app."</td></tr>
<tr><td><b>Post hoc</b> (after, therefore because of)</td><td>"We launched the campaign and sales rose, so the campaign worked." Something else may explain it.</td></tr>
<tr><td><b>Straw man</b></td><td>"Meera wants to slow down innovation." Misrepresenting a view to attack it.</td></tr>
<tr><td><b>Sunk cost</b></td><td>"We've already spent ₹50 lakh, so we must continue." Past spending doesn't make future spending wise.</td></tr></tbody></table>
<h3>Name it gently</h3>
<p>Calling out a fallacy by name in a meeting can sound combative. Ask a question instead: "Are there other options besides buying or doing nothing?" or "What else changed in the month sales rose?"</p>
<h3>Worked example: several errors in one pitch</h3>
<div class="case"><b>Meera</b>In a meeting a manager says: "Three competitors already use this tool, a famous consultant recommends it, and if we do nothing we will keep losing money, so we have to sign this quarter." Meera hears a popularity appeal, an authority appeal and a false dilemma. She does not name them. She asks: "Which of those competitors have measured results, and is there an option between signing now and doing nothing, like a small trial?" The questions are easy to answer and expose the gaps without starting an argument.</div>
<p>A claim can contain a fallacy and still be true. The error is in the support offered, so the fix is better support, not an automatic rejection.</p>
<ul class="key"><li>Popularity, misplaced authority, false dilemmas, hasty generalisations, post hoc, straw men and sunk costs make weak arguments sound strong.</li><li>Spot them; respond with a question rather than a label.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Name the reasoning error.',
          buckets: ['False dilemma', 'Post hoc', 'Sunk cost', 'Hasty generalisation'],
          items: [
            ['"We’ve put a year into this pilot; stopping now would waste it."', 2, 'Past investment is not a reason to continue.'],
            ['"Claims fell after we hired the new manager, so she reduced fraud."', 1, 'Sequence is not proof of cause.'],
            ['"Either we automate all claims or we fall behind competitors."', 0, 'Ignores partial or phased options.'],
            ['"Three agents found the tool confusing, so it won’t work for anyone."', 3, 'Too small a sample for a broad conclusion.'],
          ],
        },
      },
      {
        id: 'c1l3',
        title: 'Make claims testable',
        mins: 5,
        html: `
<p>Vague claims can never be wrong, which is exactly why they are useless for decisions. Turn them into something you could check.</p>
<table class="tbl"><thead><tr><th>Vague</th><th>Testable</th></tr></thead><tbody>
<tr><td>"The tool improves fraud detection."</td><td>"The tool will raise confirmed fraud found per 1,000 claims from 4 to at least 6 within six months, without increasing false alarms by more than 20%."</td></tr>
<tr><td>"Customers prefer WhatsApp."</td><td>"At least 60% of customers surveyed choose WhatsApp over email for claim updates."</td></tr>
<tr><td>"AI saves us time."</td><td>"Drafting a claim summary falls from 20 to 8 minutes on average, with no rise in errors found in review."</td></tr></tbody></table>
<h3>Ask "what would change my mind?"</h3>
<p>Before you collect evidence, write what result would make you reject the idea. This protects you from deciding first and finding reasons later.</p>
<h3>Three tests of a good testable claim</h3>
<ul><li><b>A number or clear yes/no:</b> "improves" becomes "from 4 to at least 6 per 1,000".</li><li><b>A time frame:</b> by when will you check?</li><li><b>A guardrail:</b> what must not get worse while you chase the target, such as false alarms, complaints or errors?</li></ul>
<div class="case"><b>Meera</b>Her manager says the AI tool will "make investigators faster". Meera rewrites it: "Average time to close a flagged claim falls from 9 days to 6 within three months, with no rise in claims reopened within 30 days." Now the team can measure it, and the guardrail stops speed being bought by sloppy closures.</div>
<div class="apply"><b>Try it at work</b><ol><li>Take one claim you heard at work this week, from a colleague, report, vendor or AI.</li><li>Separate the claim, evidence and reasoning, and run the five questions.</li><li>Rewrite it as a testable claim with a target, time frame and guardrail.</li></ol></div>
<ul class="key"><li>Turn vague claims into specific, measurable ones with a time frame.</li><li>Include a guardrail: what must not get worse.</li><li>Decide in advance what evidence would change your mind.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Make it testable.',
          questions: [
            { q: 'Which is the most testable version of "The new claim form is better"?', o: ['"The new form is much nicer."', '"The new form cuts incomplete submissions from 18% to under 10% in eight weeks."', '"Everyone likes the new form."', '"The new form is modern."'], a: 1, w: 'Specific metric, target and time frame.' },
            { q: 'Before trialling the fraud tool, what should Meera write down first?', o: ['Why the tool is great', 'What result would make her recommend against it', 'The vendor’s slogan', 'Nothing'], a: 1, w: 'Decide what would change your mind before you look.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'The three parts of an argument are:', o: ['Title, body and a clear ending', 'Claim, evidence, reasoning', 'Data, a chart and a summary slide', 'Opinion, fact, feeling'], a: 1, w: 'Check each one.' },
      { q: '"We launched an ad and sales rose, so the ad worked" is an example of:', o: ['A straw man', 'Post hoc reasoning', 'Sunk cost reasoning', 'A false dilemma'], a: 1, w: 'After is not the same as because of.' },
      { q: 'Which claim is testable?', o: ['"AI will make our whole team far more productive."', '"Drafting time falls from 3 to 1.5 hours by March."', '"Customers will love the redesigned claims app."', '"We will be seen as the most innovative insurer."'], a: 1, w: 'Measurable and time-bound.' },
      { q: 'A good way to challenge a false dilemma in a meeting is to ask:', o: ['"Isn’t that a classic logical fallacy, though?"', '"What other options do we have here?"', '"Who came up with these two?"', '"Can we just vote on it now?"'], a: 1, w: 'A question works better than a label.' },
    ],
  },
  {
    id: 'c2',
    title: 'Check sources fast',
    summary: 'The SIFT method, lateral reading, judging source quality and tracing claims back to the original.',
    lessons: [
      {
        id: 'c2l1',
        title: 'SIFT: four moves',
        mins: 5,
        html: `
<p>You don't have time to research every claim deeply. Mike Caulfield, a digital literacy researcher, developed <b>SIFT</b>: four quick moves that let you judge most claims and sources in a few minutes, before deciding whether deeper research is needed.</p>
<ol>
<li><b>Stop.</b> Before you share or act, pause. Do you know this source? Is your reaction strong? Strong emotion is a cue to slow down.</li>
<li><b>Investigate the source.</b> Who is behind it? What is their expertise and their agenda?</li>
<li><b>Find better coverage.</b> Look for other trusted sources on the same claim. If something big is true, several reliable outlets usually report it.</li>
<li><b>Trace claims, quotes and media to the original context.</b> Find the original study, report or full quote. Claims often change as they are passed on.</li>
</ol>
<div class="case"><b>Meera</b>A colleague forwards a viral post: "Study proves AI detects 99% of insurance fraud." Meera stops. The post links to a news article, which links to a vendor press release, which describes a test on a vendor-chosen sample of 500 claims. The "study" is marketing, and the 99% applies to a small, hand-picked set.</div>
<h3>Another quick pass</h3>
<div class="case"><b>Meera</b>A WhatsApp forward says "the regulator has banned insurers from using AI to flag claims, effective next month". She <b>stops</b>: it is alarming and urgent, which are signs to slow down. She <b>investigates</b> the forwarder (a friend who passes on many messages) and finds no official link in the message. She looks for <b>better coverage</b> and finds no news outlet reporting a ban. She tries to <b>trace</b> it on the regulator's own website and finds no such circular. Four minutes, and the message is not credible. If a circular does exist, she would now read the original, not the forward.</div>
<p>SIFT is a time-saver, not a verdict machine. If the claim matters and you still cannot confirm it, say so and keep looking, or leave it out.</p>
<ul class="key"><li>Stop, Investigate the source, Find better coverage, Trace to the original.</li><li>Strong emotion is a signal to slow down.</li><li>Claims shift as they are passed on; go to the source.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which SIFT move is this?',
          buckets: ['Stop', 'Investigate the source', 'Find better coverage', 'Trace to the original'],
          items: [
            ['Meera notices she feels excited by the "99%" headline and pauses before forwarding it', 0, 'Pause before acting.'],
            ['She checks who runs the website that published the claim', 1, 'Who is behind it?'],
            ['She searches for whether reputable news outlets report the same finding', 2, 'Other coverage.'],
            ['She opens the vendor’s original test description to see the sample used', 3, 'Back to the original.'],
          ],
        },
      },
      {
        id: 'c2l2',
        title: 'Read laterally, like a fact-checker',
        mins: 5,
        html: `
<p>Researchers at the Stanford History Education Group (Sam Wineburg and Sarah McGrew; the group is now the independent Digital Inquiry Group) compared how professional fact-checkers, historians and university students judged unfamiliar websites. The fact-checkers were faster and more accurate. Their secret: they spent little time on the site itself. They quickly opened new tabs to see what <i>others</i> said about the source. This is <b>lateral reading</b>.</p>
<h3>Vertical versus lateral</h3>
<table class="tbl"><thead><tr><th>Vertical (weak)</th><th>Lateral (strong)</th></tr></thead><tbody>
<tr><td>Read the "About us" page and judge the design</td><td>Search the organisation's name with words like "funding", "review" or "criticism"</td></tr>
<tr><td>Trust a professional-looking site</td><td>Check who funds it and what independent sources say</td></tr>
<tr><td>Read the whole article first</td><td>Spend a minute checking the source, then decide whether to read</td></tr></tbody></table>
<h3>Click restraint</h3>
<p>Don't click the first search result. Scan the results page first and choose the most credible source: an official body, a reputable publication, or the original research.</p>
<h3>Lateral reading in practice</h3>
<div class="case"><b>Meera</b>A think-tank report called "the independent view" praises an AI fraud tool. Instead of reading it, Meera opens a new tab and searches the think-tank's name with "funding" and "criticism". She finds that its largest donor is a technology vendor, and that a journalist has questioned its "independent" label. She now reads the report as an interested party's view and goes looking for neutral evidence.</div>
<p>Lateral reading does not always work. A brand-new organisation may have little written about it. In that case, widen the search to the people behind it, and treat what you cannot confirm as unconfirmed.</p>
<ul class="key"><li>Fact-checkers leave the page to check the source.</li><li>Search the source’s name with “funding”, “review” or “criticism”.</li><li>Scan results before clicking; pick the most credible.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read laterally.',
          questions: [
            { q: 'Meera finds a polished report by the "Indian Institute for Insurance Innovation" praising a vendor. What should she do first?', o: ['Read the full report carefully', 'Search the institute’s name to see who funds it and what others say about it', 'Trust it because it looks professional', 'Share it with her manager'], a: 1, w: 'Check the source from outside before reading deeply.' },
            { q: 'What is "click restraint"?', o: ['Never clicking links', 'Scanning search results and choosing the most credible source before clicking', 'Clicking only the first result', 'Using only social media'], a: 1, w: 'Choose deliberately.' },
          ],
        },
      },
      {
        id: 'c2l3',
        title: 'Judge source quality',
        mins: 5,
        html: `
<p>Not all sources are equal. For a work decision, rank them by how close they are to the original evidence and how independent they are.</p>
<table class="tbl"><thead><tr><th>Stronger</th><th>Weaker</th></tr></thead><tbody>
<tr><td>Original data or official statistics (for example, regulators, government data)</td><td>Someone's summary of someone's summary</td></tr>
<tr><td>Peer-reviewed research, especially reviews of many studies</td><td>A single small study or press release</td></tr>
<tr><td>Independent evaluations</td><td>Vendor case studies and testimonials</td></tr>
<tr><td>Named authors with relevant expertise</td><td>Anonymous posts</td></tr>
<tr><td>Recent, dated material</td><td>Undated pages on fast-changing topics</td></tr></tbody></table>
<h3>Conflict of interest isn't automatic disqualification</h3>
<p>Vendor data can be accurate. But treat it as a claim to verify, not as independent evidence. Ask for references you choose yourself, not only the ones the vendor offers.</p>
<div class="note"><b>Checking Indian sources</b>For insurance, banking or healthcare claims, regulators such as IRDAI, RBI or the health ministry publish official data and circulars. Going to them directly is often faster than reading secondary reports.</div>
<h3>Ranking four sources on one question</h3>
<p>Meera wants the fraud rate in motor claims. She finds: (1) a regulator's published statistics table, (2) an independent academic study that names its data and method, (3) a consultancy blog quoting "industry estimates" with no method, (4) a vendor brochure with a large percentage and no source. Her ranking: 1, then 2, then 3, then 4. She checks the regulator's table for the definition of "fraud" it uses, because definitions differ and a different definition gives a different number. She uses 3 and 4 only to learn what claims to check, never as evidence.</p>
<div class="apply"><b>Try it at work</b><ol><li>Pick one source you relied on recently.</li><li>Apply SIFT in under five minutes, reading laterally about the source.</li><li>Find the original data or document behind its main claim and note what changed along the way.</li></ol></div>
<ul class="key"><li>Prefer original, independent, expert, recent sources.</li><li>Treat vendor data as claims to verify.</li><li>Go to regulators and official data directly where you can.</li></ul>`,
        exercise: {
          type: 'rank',
          prompt: 'Rank these sources for Meera’s question: how much fraud do Indian insurers detect? Higher score = more reliable.',
          scoreLabel: 'Reliability',
          formula: 'closeness to original evidence and independence',
          items: [
            { label: 'The regulator’s annual report with industry data', meta: 'Official, original', score: 4 },
            { label: 'An independent audit of a pilot at another insurer', meta: 'Independent evaluation', score: 3 },
            { label: 'The vendor’s case study', meta: 'Interested party', score: 2 },
            { label: 'An unsourced social media post', meta: 'Anonymous, no evidence', score: 1 },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'SIFT stands for:', o: ['Search, Investigate, Filter, Trust the best source', 'Stop, Investigate, Find better coverage, Trace', 'Scan, Identify the author, Fact-check, Test it', 'Source, Intent, Facts, Timeliness of the content'], a: 1, w: 'Mike Caulfield’s four moves.' },
      { q: 'Lateral reading means:', o: ['Reading every page of a site before judging it', 'Leaving the site to see what others say about it', 'Reading the site’s About page and references closely', 'Scanning headlines across several sites'], a: 1, w: 'What fact-checkers do.' },
      { q: 'Which source is strongest for industry fraud figures?', o: ['A vendor brochure with charts', 'Official data published by the regulator', 'A widely forwarded WhatsApp message with a chart', 'An undated industry blog post'], a: 1, w: 'Original and independent.' },
      { q: 'A strong emotional reaction to a headline should make you:', o: ['Share it quickly while it is news', 'Slow down and check before acting', 'Stop reading that outlet altogether', 'Trust it more, as it feels true'], a: 1, w: 'Stop is the first move.' },
    ],
  },
  {
    id: 'c3',
    title: 'Numbers that mislead',
    summary: 'Correlation and causation, base rates, relative versus absolute change, small samples and survivorship bias.',
    lessons: [
      {
        id: 'c3l1',
        title: 'Correlation is not causation',
        mins: 4,
        html: `
<p>Two things moving together does not mean one causes the other. There are three common alternatives:</p>
<ul>
<li><b>A third factor (confounder):</b> branches with more staff have more fraud cases. Bigger branches simply handle more claims.</li>
<li><b>Reverse causation:</b> teams that use AI more have higher performance. Maybe high performers adopt new tools first.</li>
<li><b>Coincidence:</b> with enough data, some patterns appear by chance.</li>
</ul>
<h3>How to get closer to cause</h3>
<ul>
<li><b>Controlled tests:</b> give the tool to some teams and not to similar others, chosen randomly where possible, and compare.</li>
<li><b>Compare like with like:</b> rates (fraud per 1,000 claims), not raw counts.</li>
<li><b>Look for a mechanism:</b> is there a sensible reason one would cause the other?</li>
</ul>
<h3>Worked example: did the campaign work?</h3>
<div class="case"><b>Meera</b>A festive-season campaign ran in October, and policy sales rose 25% against September. "The campaign worked!" But sales rise every festive season. Last year's October rose 18% with no campaign. Meera's better comparison: this year's rise against last year's rise, and cities with the campaign against similar cities without it. The rough difference is 7 percentage points, and even that is not proof, because the cities may differ. The strongest answer would be a planned test where cities are picked at random.</div>
<p>Whenever you hear "after we did X, Y went up", ask what else changed at the same time, and what happened where X did not.</p>
<ul class="key"><li>Check for confounders, reverse causation and chance.</li><li>Use rates, not raw counts.</li><li>Controlled comparisons are the strongest evidence of cause.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'What is the most likely alternative explanation?',
          buckets: ['Third factor', 'Reverse causation', 'Coincidence'],
          items: [
            ['Cities with more ice-cream sales have more drowning incidents', 0, 'Hot weather drives both.'],
            ['Newly promoted managers are sent on leadership courses; HR sees that trained staff hold senior roles and concludes training causes promotion', 1, 'Promotion leads to the training, not the other way round.'],
            ['Fraud claims spiked in the month the office changed its logo', 2, 'No plausible mechanism.'],
          ],
        },
      },
      {
        id: 'c3l2',
        title: 'Base rates and false alarms',
        mins: 5,
        html: `
<p>A test that sounds accurate can still be wrong most of the time when the thing it detects is rare. This is the <b>base rate</b> problem, and it matters a lot for fraud, medical tests and security alerts.</p>
<h3>Worked example</h3>
<p>Suppose 1% of claims are fraudulent. The vendor's tool flags 90% of fraudulent claims, and wrongly flags 5% of genuine ones. Out of 10,000 claims:</p>
<table class="tbl"><thead><tr><th></th><th>Number</th><th>Flagged</th></tr></thead><tbody>
<tr><td>Fraudulent (1%)</td><td>100</td><td>90</td></tr>
<tr><td>Genuine (99%)</td><td>9,900</td><td>495 (5%)</td></tr>
<tr><td><b>Total flagged</b></td><td></td><td><b>585</b></td></tr></tbody></table>
<p>Of the 585 flagged claims, only 90 are actually fraud: about <b>15%</b>. Roughly 85% of flags are false alarms, each needing an investigator's time and possibly upsetting an honest customer.</p>
<h3>Ask the right question</h3>
<p>"90% detection" answers: of the fraud, how much does it catch? You also need: of the flags, how many are real? (This is called <b>precision</b>.) And: what does each false alarm cost?</p>
<h3>The same tool, a different base rate</h3>
<p>Keep the tool the same: it flags 90% of fraud and wrongly flags 5% of genuine claims. Change only how common fraud is. Out of 1,000 claims where 10% are fraudulent, that is 100 fraudulent claims and 900 genuine ones. The tool flags 90 of the fraudulent and 45 of the genuine (5% of 900), so 135 flags in all. 90 of those 135, about 67%, are real. At a 1% base rate only about 15% of flags were real. The tool did not change, but the share of flags worth chasing did.</p>
<p>So before you judge a tool, ask where it will be used. A tool that works well on a high-risk group may flood you with false alarms across all claims. These numbers are made up to show the effect. Use your own claim data to find your base rate.</p>
<ul class="key"><li>When something is rare, even accurate tests produce many false alarms.</li><li>Always work it through on 1,000 or 10,000 cases.</li><li>Ask both "how much does it catch?" and "how many flags are real?"</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Work through the base rate.',
          questions: [
            { q: 'In the example above, 2% of claims are fraudulent instead of 1% (tool still catches 90% and wrongly flags 5% of genuine claims). Out of 10,000 claims, how many flags are real fraud?', o: ['90', '180', '490', '9,000'], a: 1, w: '200 fraudulent × 90% = 180 real flags (plus 490 false alarms from 9,800 genuine).' },
            { q: 'Why does a fraud tool that catches 90% of fraud still produce mostly false alarms?', o: ['The tool is broken', 'Fraud is rare, so even a small false-alarm rate on the many genuine claims outnumbers the real cases', 'Investigators are slow', 'Fraudsters are clever'], a: 1, w: 'Base rates drive the result.' },
          ],
        },
      },
      {
        id: 'c3l3',
        title: 'Relative change, small samples and survivors',
        mins: 5,
        html: `
<h3>Relative versus absolute</h3>
<p>"Risk halved!" sounds dramatic. If it fell from 2% to 1%, that is a 50% <b>relative</b> fall but only a 1 percentage point <b>absolute</b> fall. Always ask for both. Marketing usually quotes whichever sounds bigger.</p>
<h3>Small samples</h3>
<p>A pilot in one branch with 40 claims can easily show a big improvement by chance. Small samples swing wildly. Ask for the sample size, and be cautious about conclusions drawn from dozens rather than hundreds or thousands of cases.</p>
<h3>Survivorship bias</h3>
<p>Looking only at the successes hides the failures. "All the companies that adopted this tool grew" ignores the ones that adopted it and failed, or stopped using it. Ask: who isn't in this data, and why?</p>
<h3>Averages can hide the story</h3>
<p>An average claim settlement of 12 days could mean most settle in 5 and a few take 90. Ask for the median and the spread, not just the mean.</p>
<h3>Worked example: a small pilot</h3>
<div class="case"><b>Meera</b>A vendor says its pilot "doubled fraud detection". Meera asks for the numbers: 40 claims were checked. Before, 3 of them were found fraudulent (7.5%); with the tool, 6 of 40 (15%). That is a 100% relative rise but only 3 more claims, or 7.5 percentage points. With so few cases, finding three more could easily be luck or a different mix of claims. She asks for more branches, a longer period and a comparison group before she believes the "doubling".</div>
<div class="apply"><b>Try it at work</b><ol><li>Find one statistic in a recent report or dashboard at work.</li><li>Ask for the sample size, absolute and relative change, and median and spread.</li><li>Write one alternative explanation for any trend it shows.</li></ol></div>
<ul class="key"><li>Ask for absolute and relative change.</li><li>Check sample size before trusting a big effect.</li><li>Ask who is missing from the data.</li><li>Look at median and spread, not only the average.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which trap is this?',
          buckets: ['Relative vs absolute', 'Small sample', 'Survivorship bias', 'Average hides the story'],
          items: [
            ['"The pilot proves the tool works: 3 of 40 claims became 1 of 40" (one small branch, one month)', 1, 'A handful of cases in one branch and one month can swing by chance.'],
            ['"Customer complaints doubled" (from 0.1% to 0.2% of policies)', 0, 'Doubled relative, tiny absolute change.'],
            ['"Every company in our case studies saw growth"', 2, 'Failures aren’t in the case studies.'],
            ['"Average settlement time is fine at 12 days" (but 5% of claims take over 60 days)', 3, 'The tail matters to those customers.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Teams using a tool perform better. Which is NOT a possible alternative explanation?', o: ['Better teams adopt tools first', 'A third factor drives both', 'Chance variation in the data', 'The results were published'], a: 3, w: 'Reverse causation, confounders and chance are the alternatives.' },
      { q: '0.5% of transactions are fraud. A tool catches 100% of fraud and wrongly flags 2% of genuine ones. Of 10,000 transactions, roughly what share of flags are real?', o: ['Roughly 20%', 'About 50%', 'About 98%', 'Exactly 100%'], a: 0, w: '50 real flags; 2% × 9,950 ≈ 199 false. 50 ÷ 249 ≈ 20%.' },
      { q: 'A risk falling from 4% to 2% is:', o: ['A 2% relative fall and a 2% absolute fall', 'A 50% relative and 2-point absolute fall', 'A 4 percentage point absolute fall', 'A 2-point relative and 50% absolute fall'], a: 1, w: 'Give both.' },
      { q: '"All successful startups use this method" may suffer from:', o: ['Survivorship bias', 'Anchoring on a number', 'Automation bias', 'Groupthink in the team'], a: 0, w: 'The failures who used it aren’t counted.' },
    ],
  },
];
