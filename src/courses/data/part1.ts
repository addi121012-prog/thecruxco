import type { Module } from '../types';

// Data Storytelling with Excel, SQL and AI, modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 'd1',
    title: 'Start with the decision',
    summary: 'Why analysis fails before it starts, turning a vague request into a sharp question, and defining metrics everyone agrees on.',
    lessons: [
      {
        id: 'd1l1',
        title: 'Analysis exists to change a decision',
        mins: 4,
        html: `
<p>Most analysis is never used. Not because the numbers are wrong, but because nobody was clear on what decision they were meant to inform. A 30-slide deck of charts that ends with "interesting trends" changes nothing.</p>
<p>Data storytelling turns numbers into a decision. Its three parts are simple to name and hard to do: <strong>the right question, the right evidence, and a clear message</strong> for a specific audience.</p>
<h3>Exploratory versus explanatory</h3>
<p>Cole Nussbaumer Knaflic, who built the data visualisation course used across Google, draws a line in <i>Storytelling with Data</i> (2015) that changes how most analysts work:</p>
<table class="tbl"><thead><tr><th></th><th>Exploratory analysis</th><th>Explanatory analysis</th></tr></thead><tbody>
<tr><td><b>Purpose</b></td><td>You looking for what is interesting</td><td>You showing others what matters</td></tr>
<tr><td><b>Audience</b></td><td>You</td><td>A decision-maker</td></tr>
<tr><td><b>How many charts</b></td><td>Dozens, fast and rough</td><td>A few, each with one point</td></tr>
<tr><td><b>Mistake</b></td><td>None; explore freely</td><td>Showing everything you explored ("I did all this work")</td></tr></tbody></table>
<p>Knaflic compares it to opening 100 oysters to find a couple of pearls. Your audience wants the pearls, not the shells.</p>
<div class="case"><b>Running case: Sana</b>Throughout this course you will follow Sana, a business analyst at a Jaipur skincare brand that sells online and through a few stores (a made-up company, built from real situations). Her head of growth asks, "Can you look into our sales numbers?" By the end of the course, Sana will turn that vague ask into a one-page recommendation that leadership acts on.</div>
<ul class="key"><li>Analysis matters only if it informs a decision.</li><li>Explore privately; explain only what matters.</li><li>Show the pearls, not the oysters.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Is Sana exploring or explaining?',
          buckets: ['Exploratory', 'Explanatory'],
          items: [
            ['Making 20 quick pivot tables to see which product categories moved', 0, 'Looking for what is interesting.'],
            ['A single chart for the CEO showing returns doubled for one product line', 1, 'Showing a decision-maker the one thing that matters.'],
            ['Checking whether sales dropped on specific weekdays', 0, 'Still searching.'],
            ['A one-page summary recommending a pause on the new face serum ad campaign', 1, 'A message with a recommendation for an audience.'],
          ],
        },
      },
      {
        id: 'd1l2',
        title: 'From vague request to sharp question',
        mins: 4,
        html: `
<p>"Look into our sales" is not a question. Before you open a spreadsheet, spend ten minutes with the person who asked. It will save you days.</p>
<h3>Five questions to ask the requester</h3>
<ol>
<li><b>What decision are you trying to make?</b> ("Whether to increase ad spend on Instagram next quarter.")</li>
<li><b>What would change your mind?</b> ("If Instagram customers return products far more often.")</li>
<li><b>Who else will see this?</b> The CFO needs different detail from a marketing lead.</li>
<li><b>By when,</b> and how precise does it need to be? A rough answer by Friday often beats a perfect one next month.</li>
<li><b>What do you already believe?</b> Knowing their hunch helps you test it fairly rather than confirm it.</li>
</ol>
<h3>A sharp analysis question has…</h3>
<table class="tbl"><thead><tr><th>Element</th><th>Vague</th><th>Sharp</th></tr></thead><tbody>
<tr><td>A decision</td><td>Look into sales</td><td>Should we move budget from Instagram to Google ads?</td></tr>
<tr><td>A metric</td><td>Performance</td><td>Profit per order after returns</td></tr>
<tr><td>A comparison</td><td>How are we doing?</td><td>Instagram vs Google customers</td></tr>
<tr><td>A time frame</td><td>Recently</td><td>April to September this year</td></tr></tbody></table>
<div class="case"><b>Sana</b>After a 15-minute chat, "look into sales" becomes: "For orders from April to September, is profit per order after returns higher for customers from Instagram ads or Google ads, and should we shift part of next quarter's ₹20 lakh Instagram budget to Google?" Sana now knows exactly what data she needs.</div>
<ul class="key"><li>Ask what decision the analysis serves before you start.</li><li>A sharp question has a decision, a metric, a comparison and a time frame.</li><li>Find out what would change their mind.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which is the sharper question?',
          questions: [
            { q: 'The operations head asks Sana to "check delivery performance".', o: ['"How are deliveries going?"', '"For orders in Q2, what share arrived later than promised, by courier partner, and should we drop the worst one?"', '"Are customers happy?"', '"Make a dashboard of everything about delivery."'], a: 1, w: 'It names a metric, a comparison, a time frame and the decision.' },
            { q: 'What is the most useful question to ask before starting?', o: ['"Which chart colours do you like?"', '"What decision will this help you make, and what result would change your mind?"', '"Do you want it in Excel?"', '"How many slides?"'], a: 1, w: 'The decision shapes every later choice: data, metric and chart.' },
          ],
        },
      },
      {
        id: 'd1l3',
        title: 'Define the metric before you measure it',
        mins: 4,
        html: `
<p>Two teams report "revenue" in the same meeting and the numbers differ by 30%. Nobody is lying. One counted orders placed, the other orders delivered and not returned. Arguments about numbers are usually arguments about definitions.</p>
<h3>Write a metric definition</h3>
<table class="tbl"><thead><tr><th>Part</th><th>Example: "Return rate"</th></tr></thead><tbody>
<tr><td><b>Formula</b></td><td>Orders returned ÷ orders delivered</td></tr>
<tr><td><b>Included</b></td><td>Online and store orders, all products</td></tr>
<tr><td><b>Excluded</b></td><td>Orders cancelled before dispatch; free samples</td></tr>
<tr><td><b>Time rule</b></td><td>A return counts in the month of the original order</td></tr>
<tr><td><b>Source</b></td><td>Order system, table <code>orders</code>, field <code>status</code></td></tr></tbody></table>
<h3>Traps</h3>
<ul>
<li><b>Counts that hide rates:</b> "Returns went up 40%" sounds bad, but if orders doubled, the return <em>rate</em> actually fell.</li>
<li><b>Averages of averages:</b> averaging each store's average order value gives every store equal weight, however many orders it had. Compute from the totals instead.</li>
<li><b>Moving definitions:</b> if the definition changes mid-year, say so on every chart that spans the change.</li>
</ul>
<div class="note"><b>Keep a metrics glossary</b>A shared one-page list of the team's key metrics and their definitions prevents most "your number is wrong" arguments before they start.</div>
<div class="apply"><b>Try it at work</b><ol><li>Take the last data request you received. Write the five questions from lesson 2 and answer them, or ask the requester.</li><li>Rewrite the request as a sharp question with a decision, metric, comparison and time frame.</li><li>Write a full definition for the main metric involved.</li></ol><em>No requests at work? Use a public dataset, such as data.gov.in, and invent a decision a manager might face.</em></div>
<ul class="key"><li>Most number fights are definition fights.</li><li>Define formula, inclusions, exclusions, timing and source.</li><li>Prefer rates to raw counts, and compute rates from totals.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Spot the problem.',
          questions: [
            { q: 'Returns rose from 400 to 520 (+30%) while orders rose from 4,000 to 6,500. What happened to the return rate?', o: ['It rose 30%', 'It fell, from 10% to 8%', 'It stayed the same', 'Cannot tell'], a: 1, w: '400 ÷ 4,000 = 10%; 520 ÷ 6,500 = 8%. The count rose, the rate fell.' },
            { q: 'Store A: 100 orders, average ₹1,000. Store B: 900 orders, average ₹500. What is the true average order value across both?', o: ['₹750', '₹550', '₹1,000', '₹500'], a: 1, w: 'Total revenue ₹5,50,000 ÷ 1,000 orders = ₹550. Averaging the two averages (₹750) ignores that B has nine times more orders.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What is explanatory analysis?', o: ['Making many quick charts to find what is interesting', 'Showing a specific audience the few findings that matter for a decision', 'Sharing every chart you made so the audience sees the full picture', 'Testing whether a result could be due to chance'], a: 1, w: 'Explain only what matters; keep the exploration to yourself.' },
      { q: 'Which question is the most useful starting point?', o: ['"Can you build a dashboard of all our sales, returns and ad metrics by channel?"', '"Should we shift next quarter’s ad budget from Instagram to Google, based on profit per order after returns from April to September?"', '"How have Instagram and Google ads performed recently, and what trends do you see?"', '"Can you pull revenue by channel, product, city and month for the last two years, and add returns, discounts and ad spend for each of them?"'], a: 1, w: 'A decision, a metric, a comparison and a time frame.' },
      { q: 'Two teams’ revenue figures differ by 30%. The most likely cause is:', o: ['One team used an out-of-date export', 'They define revenue differently', 'One team made a formula error', 'Currency or rounding differences'], a: 1, w: 'Write down and agree the definition.' },
      { q: 'Why compute an overall average from totals rather than averaging averages?', o: ['Averaging averages is pulled more strongly by outliers in small groups', 'Averaging averages ignores group sizes', 'Totals give a more conservative, lower figure', 'Averaging averages only works with whole numbers'], a: 1, w: 'Each group should count in proportion to its size.' },
    ],
  },
  {
    id: 'd2',
    title: 'Cleaning data in Excel',
    summary: 'What tidy data looks like, the usual mess and how to fix it with Excel functions, and checks that catch errors before your boss does.',
    lessons: [
      {
        id: 'd2l1',
        title: 'Tidy data: one row, one record',
        mins: 5,
        html: `
<p>Most of an analyst's time goes on getting data into shape. The good news: there is one target shape that makes everything afterwards easy. Statistician Hadley Wickham called it <strong>tidy data</strong>. His 2014 paper set out the first two rules below (its third is that each type of thing, such as orders or customers, gets its own table); his later book <i>R for Data Science</i> adds the cell rule:</p>
<ol>
<li>Each <b>variable</b> is a column.</li>
<li>Each <b>observation</b> (record) is a row.</li>
<li>Each <b>value</b> is a single cell.</li>
</ol>
<h3>Messy versus tidy</h3>
<p>Messy: one row per product with a column for each month (Jan, Feb, Mar…). Tidy: one row per product per month, with columns <code>product</code>, <code>month</code>, <code>units</code>. The tidy version can be filtered, pivoted and charted any way you like. The messy one fights you at every step.</p>
<h3>Rules for a sheet you can analyse</h3>
<ul>
<li><b>One header row</b>, no merged cells, no blank rows in the middle.</li>
<li><b>One kind of thing per column</b>: no "₹1,200 (approx)" mixing numbers and notes.</li>
<li><b>Dates as real dates</b>, not text like "12th Oct".</li>
<li><b>Raw data on its own sheet</b>; calculations and charts on others. Never overwrite the raw data.</li>
<li><b>Format as a Table</b> (Ctrl+T in Excel). Formulas and pivots then grow automatically as rows are added.</li>
</ul>
<div class="note"><b>Why this matters for AI too</b>AI tools and pivot tables both read tidy data correctly and messy data badly. Ten minutes of tidying makes every later step faster and safer.</div>
<ul class="key"><li>Tidy: variables in columns, records in rows, one value per cell.</li><li>One header row, no merged cells, real dates, raw data kept separate.</li><li>Use Excel Tables so everything updates as data grows.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Tidy or messy?',
          buckets: ['Tidy', 'Messy'],
          items: [
            ['Columns: order_id, date, product, channel, amount; one row per order', 0, 'Each variable is a column and each order a row.'],
            ['A header split across two merged rows: "Sales" over "Online | Store"', 1, 'Merged, two-level headers break filters and pivots.'],
            ['An "amount" column with entries like "₹1,200 approx"', 1, 'Numbers mixed with notes cannot be summed.'],
            ['Dates stored as real Excel dates in one column', 0, 'Real dates can be grouped and filtered.'],
            ['One column per month: Jan, Feb, Mar…', 1, 'Month is a variable and should be one column with values.'],
          ],
        },
      },
      {
        id: 'd2l2',
        title: 'The usual mess and how to fix it',
        mins: 5,
        html: `
<table class="tbl"><thead><tr><th>Problem</th><th>Example</th><th>Fix in Excel</th></tr></thead><tbody>
<tr><td><b>Extra spaces</b></td><td>"Jaipur " and "Jaipur" counted as two cities</td><td><code>=TRIM(A2)</code> (web exports may hold non-breaking spaces TRIM misses: <code>=TRIM(SUBSTITUTE(A2,CHAR(160)," "))</code>)</td></tr>
<tr><td><b>Inconsistent text</b></td><td>"jaipur", "JAIPUR", "Jaipur"</td><td><code>=PROPER(TRIM(A2))</code>, then check with a pivot of unique values</td></tr>
<tr><td><b>Duplicates</b></td><td>The same order exported twice</td><td>Data → Remove Duplicates on the ID column (on a copy), or <code>=COUNTIF(A:A,A2)&gt;1</code> to flag them first</td></tr>
<tr><td><b>Numbers stored as text</b></td><td>Totals that ignore some rows</td><td><code>=VALUE(A2)</code> or Data → Text to Columns</td></tr>
<tr><td><b>Text dates</b></td><td>"12/10/2026": 12 October or December 10?</td><td>Agree the source format first. For text in dd/mm/yyyy form with two-digit day and month: <code>=DATE(RIGHT(A2,4), MID(A2,4,2), LEFT(A2,2))</code>. It fails on "5/9/2026" and is wrong if Excel has already turned the cell into a date, so check with <code>=ISTEXT(A2)</code> first</td></tr>
<tr><td><b>Blanks</b></td><td>Missing channel for some orders</td><td>Decide: fill from another source, label "Unknown", or exclude, and say which</td></tr></tbody></table>
<h3>Joining two tables: XLOOKUP</h3>
<p>To bring the product category from a product list into your orders sheet:</p>
<p><code>=XLOOKUP([@product_id], Products[product_id], Products[category], "Not found")</code></p>
<p>XLOOKUP (in Microsoft 365 and Excel 2021 or later; not in Excel 2016 or 2019, where you use INDEX/MATCH or VLOOKUP) improves on VLOOKUP: it matches exactly by default, can return a column to the left, and its fourth argument shows "Not found" instead of #N/A. Always count your "Not found" results: they show you which records failed to match.</p>
<h3>Power Query for repeat jobs</h3>
<p>If you clean the same export every week, record the steps once in Power Query (Data → Get Data). Next week, click Refresh and every step repeats. It saves hours and removes copy-paste errors.</p>
<div class="case"><b>Sana</b>Sana's order export has "Instagram", "instagram ads" and "IG" for the same channel. A small mapping table plus XLOOKUP turns them all into "Instagram". Before cleaning, Instagram looked like a third of its real size.</div>
<ul class="key"><li>TRIM, PROPER, VALUE and Remove Duplicates fix most mess.</li><li>XLOOKUP joins tables; count the "Not found" rows.</li><li>Use Power Query for cleaning you repeat every week.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which fix?',
          questions: [
            { q: 'A pivot table shows "Pune", "Pune " and "pune" as three separate cities. Best fix?', o: ['Delete two of the rows', 'Create a cleaned column with =PROPER(TRIM(A2)) and pivot on that', 'Change the chart colours', 'Ignore it'], a: 1, w: 'TRIM removes spaces and PROPER fixes capitals, so all three become "Pune".' },
            { q: 'SUM of an "amount" column gives a total that is clearly too low. A likely cause?', o: ['Excel cannot add large numbers', 'Some amounts are stored as text, so SUM skips them', 'The column is too wide', 'The file is too big'], a: 1, w: 'Numbers stored as text are silently ignored. Convert them with VALUE or Text to Columns.' },
          ],
        },
      },
      {
        id: 'd2l3',
        title: 'Checks before you trust the numbers',
        mins: 4,
        html: `
<p>Senior analysts are not the ones who never make mistakes. They are the ones who catch them before anyone else sees them. Run these checks every time.</p>
<h3>The five-minute sanity check</h3>
<ol>
<li><b>Row count:</b> does the number of rows match the source system's count for the same period?</li>
<li><b>Totals:</b> does total revenue roughly match the finance report? A 2% gap may be definitions; a 40% gap is an error.</li>
<li><b>Ranges:</b> sort each numeric column. Negative quantities? A ₹99,00,000 lipstick? Dates in 1900 or 2099?</li>
<li><b>Blanks:</b> count blanks in each key column with <code>=COUNTBLANK()</code>.</li>
<li><b>Duplicates:</b> are IDs that should be unique actually unique?</li>
</ol>
<h3>Leave a trail</h3>
<p>Keep a short "notes" tab: where the data came from, the date of the export, and every cleaning decision ("removed 37 test orders with email @ourcompany.com"; "labelled 112 orders with no channel as Unknown"). When someone asks "why is this different from last month's report?", you can answer in a minute.</p>
<div class="note"><b>Outliers are not always errors</b>One enormous order may be a real bulk purchase from a store partner. Check it before deleting it, and if you exclude it, say so: it can change the story.</div>
<div class="apply"><b>Try it at work</b><ol><li>Open a real export you use. Format it as an Excel Table and fix the headers so there is one row of them.</li><li>Run the five-minute sanity check and note everything you find.</li><li>Start a notes tab with the source, export date and each cleaning decision.</li></ol></div>
<ul class="key"><li>Check row counts, totals, ranges, blanks and duplicates every time.</li><li>Record the source and every cleaning decision in a notes tab.</li><li>Investigate outliers before removing them.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Error to fix, or real data to investigate first?',
          buckets: ['Clearly an error', 'Investigate before deciding'],
          items: [
            ['An order dated 1 January 1900', 0, 'A classic sign of an empty or broken date field.'],
            ['One order of 600 units when most orders are 1 to 3 units', 1, 'Could be a real bulk order from a store partner.'],
            ['A product with quantity of −4 and no matching return record', 0, 'Negative quantities without a return are a data error.'],
            ['Sales on one Sunday were five times the usual', 1, 'Could be a sale event or influencer post. Check first.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In tidy data:', o: ['Each month or period gets its own column', 'Each variable is a column and each record is a row', 'Each record is a column and each variable a row', 'Related values share one cell, separated by commas'], a: 1, w: 'This shape works with pivots, charts, SQL and AI tools.' },
      { q: 'Which function removes extra spaces from text?', o: ['VALUE', 'TRIM', 'XLOOKUP', 'COUNTIF'], a: 1, w: 'TRIM removes leading, trailing and repeated spaces.' },
      { q: 'After an XLOOKUP join, you should:', o: ['Delete rows showing "Not found" so totals stay clean', 'Count the "Not found" results to see what failed to match', 'Switch to VLOOKUP, which matches more rows', 'Replace "Not found" with the most common category'], a: 1, w: 'Unmatched rows are a sign of a data problem to investigate.' },
      { q: 'Your total revenue is 40% higher than the finance report for the same month. Most likely:', o: ['A difference in revenue definitions', 'There is an error, such as duplicates or a wrong filter', 'Normal timing differences between when orders and payments are recorded', 'Finance excludes some channels'], a: 1, w: 'Small gaps may be definitions; big gaps are usually errors.' },
    ],
  },
  {
    id: 'd3',
    title: 'Summarising numbers honestly',
    summary: 'Pivot tables, averages versus medians, spread and outliers, and growth rates people often get wrong.',
    lessons: [
      {
        id: 'd3l1',
        title: 'Pivot tables in five minutes',
        mins: 4,
        html: `
<p>A pivot table is the fastest way to summarise thousands of rows. Insert → PivotTable, then drag fields into four boxes:</p>
<table class="tbl"><thead><tr><th>Box</th><th>What it does</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Rows</b></td><td>The groups you want down the side</td><td>Channel</td></tr>
<tr><td><b>Columns</b></td><td>Groups across the top</td><td>Month</td></tr>
<tr><td><b>Values</b></td><td>What to calculate</td><td>Sum of revenue, count of order_id</td></tr>
<tr><td><b>Filters</b></td><td>Limit what is included</td><td>Only delivered orders</td></tr></tbody></table>
<h3>Tips that save embarrassment</h3>
<ul>
<li><b>Count orders, don't sum IDs:</b> set order_id to "Count", not "Sum". Summing ID numbers is meaningless.</li>
<li><b>Show values as % of total</b> (right-click → Show Values As) to see each group's share.</li>
<li><b>Group dates</b> by month or quarter: right-click a date → Group.</li>
<li><b>Refresh</b> after the data changes. Pivots do not update on their own.</li>
<li><b>Calculate rates from totals:</b> add revenue and order counts, then divide, rather than averaging a per-order rate.</li>
</ul>
<div class="case"><b>Sana</b>A pivot with channel in Rows and month in Columns shows Instagram revenue growing fastest. Adding "returns" as a second value shows Instagram also has the most returns. Both facts belong in the story.</div>
<ul class="key"><li>Rows, columns, values, filters.</li><li>Count IDs; use % of total; group dates; refresh.</li><li>Build rates from totals in the pivot.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Set up the pivot.',
          questions: [
            { q: 'Sana wants the number of orders per channel. What goes in Values?', o: ['Sum of order_id', 'Count of order_id', 'Average of order_id', 'Max of order_id'], a: 1, w: 'Counting IDs gives the number of orders. Summing them is meaningless.' },
            { q: 'She wants to see each channel’s share of total revenue.', o: ['Divide by hand for each row', 'Show Values As → % of Grand Total', 'Sort descending', 'Add a filter'], a: 1, w: 'Pivot tables calculate shares for you.' },
          ],
        },
      },
      {
        id: 'd3l2',
        title: 'Averages lie: medians, spread and outliers',
        mins: 4,
        html: `
<p>"Average order value is ₹1,450." Sounds clear. But if most orders are around ₹600 and a few store partners order ₹50,000 at a time, the average describes nobody.</p>
<h3>Mean versus median</h3>
<table class="tbl"><thead><tr><th></th><th>Mean (average)</th><th>Median</th></tr></thead><tbody>
<tr><td><b>What it is</b></td><td>Sum ÷ count</td><td>The middle value when sorted</td></tr>
<tr><td><b>Excel</b></td><td><code>=AVERAGE()</code></td><td><code>=MEDIAN()</code></td></tr>
<tr><td><b>Outliers</b></td><td>Pulled strongly by extreme values</td><td>Barely moved</td></tr>
<tr><td><b>Use for</b></td><td>Totals planning (mean × count = total)</td><td>"What does a typical customer do?"</td></tr></tbody></table>
<p>When mean and median are far apart, the data is skewed. Report both, or show the distribution.</p>
<h3>Show the spread</h3>
<ul>
<li><b>Range and percentiles:</b> "Half of orders are between ₹450 and ₹900" says more than any single average.</li>
<li><b>A histogram</b> (Insert → Statistic Chart → Histogram, Excel 2016 or later) shows the shape at a glance.</li>
<li><b>Segments:</b> separate retail customers from bulk buyers. Two clear groups beat one muddy average.</li>
</ul>
<h3>Anscombe's quartet</h3>
<p>In 1973 statistician Francis Anscombe built four small datasets with nearly the same mean, variance and correlation. Plotted, they look completely different: one a straight line, one a curve, one with a single outlier. The lesson: always look at your data, not just its summary numbers.</p>
<ul class="key"><li>The median shows the typical case; the mean is pulled by outliers.</li><li>Report spread and segments, not one number.</li><li>Always plot the data before trusting summaries.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Mean or median?',
          questions: [
            { q: 'Order values (₹): 500, 550, 600, 650, 700, 52,000. Which best describes a typical order?', o: ['The mean, about ₹9,170', 'The median, ₹625', 'The largest value', 'The smallest value'], a: 1, w: 'The single ₹52,000 order drags the mean far above what most customers spend.' },
            { q: 'Finance needs next month’s total revenue forecast from expected order count. Which figure do they need?', o: ['Median order value', 'Mean order value, because mean × count gives the total', 'Mode', 'Maximum'], a: 1, w: 'Only the mean multiplies back to the total.' },
          ],
        },
      },
      {
        id: 'd3l3',
        title: 'Growth rates, percentage points and CAGR',
        mins: 4,
        html: `
<p>Growth numbers are where honest analysts most often mislead by accident.</p>
<h3>Percentage change</h3>
<p>(new − old) ÷ old. Revenue from ₹42 lakh to ₹61 lakh is +45%. Always state the base: "+45% vs the same quarter last year".</p>
<h3>Percentage points versus per cent</h3>
<p>If the return rate goes from 8% to 10%, that is <b>+2 percentage points</b>, but <b>+25%</b> in relative terms. Both are true; mixing them up is a classic error in reports and headlines. Say which you mean.</p>
<h3>CAGR: average yearly growth</h3>
<p>Compound annual growth rate smooths growth over several years:</p>
<p><code>CAGR = (end ÷ start)^(1 ÷ years) − 1</code></p>
<p>₹42 lakh to ₹61 lakh over 2 years is a 45% total rise but about 20.5% a year, not 22.5% (45 ÷ 2), because growth compounds.</p>
<h3>Small bases</h3>
<p>A new product growing from 10 to 40 orders is "+300%". True, and nearly meaningless next to a core product adding 2,000 orders at +15%. Show the absolute numbers alongside percentages.</p>
<div class="apply"><b>Try it at work</b><ol><li>Build a pivot of your main metric by one category and by month.</li><li>For one numeric column, compare MEAN and MEDIAN. If they differ a lot, find out why.</li><li>Find one growth figure in a recent report and check whether it should be stated in per cent or percentage points.</li></ol></div>
<ul class="key"><li>State the base for every percentage change.</li><li>Percentage points ≠ per cent.</li><li>Use CAGR for multi-year growth; show absolute numbers for small bases.</li></ul>`,
        exercise: {
          type: 'calc',
          id: 'growth',
          prompt: 'Sana’s revenue and return-rate figures are filled in. Change them and see how total change, yearly growth, percentage points and per cent can tell different stories.',
        },
      },
    ],
    checkpoint: [
      { q: 'In a pivot table, the number of orders comes from:', o: ['Sum of order_id', 'Count of order_id', 'Average of order_id', 'Max of order_id'], a: 1, w: 'Count the IDs.' },
      { q: 'A few huge orders make the mean far higher than the median. To describe a typical customer, use:', o: ['The mean', 'The median', 'The maximum', 'The total'], a: 1, w: 'The median is not pulled by outliers.' },
      { q: 'Conversion rises from 2% to 3%. That is:', o: ['+1% and +50 percentage points', '+1 percentage point and +50%', '+1 percentage point and +1% relative', '+50 percentage points'], a: 1, w: '3 − 2 = 1 point; 1 ÷ 2 = 50% relative.' },
      { q: 'What does Anscombe’s quartet show?', o: ['Small datasets give unreliable correlations, so always collect more data before reporting one', 'Datasets with the same summary statistics can look completely different, so plot your data', 'Outliers should be removed before calculating any statistics', 'The median is a better summary than the mean for skewed data'], a: 1, w: 'Always look at the data, not just the summaries.' },
    ],
  },
];
