import type { Module } from '../types';

// Data Storytelling with Excel, SQL and AI, modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 'd4',
    title: 'SQL for analysts',
    summary: 'Reading data straight from the database: SELECT, WHERE, GROUP BY, JOIN, and the mistakes that quietly double your numbers.',
    lessons: [
      {
        id: 'd4l1',
        title: 'SELECT, WHERE and ORDER BY',
        mins: 4,
        html: `
<p>SQL (Structured Query Language) lets you ask a database for exactly the rows and columns you need, instead of waiting for someone to send an export. A few keywords cover most analyst work.</p>
<p>Imagine a table called <code>orders</code> with columns <code>order_id</code>, <code>order_date</code>, <code>channel</code>, <code>city</code>, <code>amount</code> and <code>status</code>.</p>
<pre><code>SELECT order_id, order_date, channel, amount
FROM orders
WHERE status = 'delivered'
  AND order_date &gt;= '2026-04-01'
  AND order_date &lt;  '2026-10-01'
ORDER BY amount DESC
LIMIT 10;</code></pre>
<table class="tbl"><thead><tr><th>Part</th><th>What it does</th></tr></thead><tbody>
<tr><td><code>SELECT</code></td><td>Which columns to return</td></tr>
<tr><td><code>FROM</code></td><td>Which table</td></tr>
<tr><td><code>WHERE</code></td><td>Which rows to keep (conditions joined with AND / OR)</td></tr>
<tr><td><code>ORDER BY … DESC</code></td><td>Sort, largest first</td></tr>
<tr><td><code>LIMIT 10</code></td><td>Only the first 10 rows (examples here run as written in SQLite, MySQL and PostgreSQL; SQL Server uses <code>SELECT TOP 10</code> and Oracle <code>FETCH FIRST 10 ROWS ONLY</code>)</td></tr></tbody></table>
<h3>Habits that prevent mistakes</h3>
<ul>
<li>Use a date range with <code>&gt;=</code> start and <code>&lt;</code> the day after the end. It avoids missing orders placed late on the last day.</li>
<li>Text values go in single quotes: <code>'delivered'</code>. In PostgreSQL and SQLite, <code>=</code> is case-sensitive, so 'Instagram' misses 'instagram'; MySQL and SQL Server usually ignore case. Clean the values or compare <code>LOWER(channel) = 'instagram'</code>.</li>
<li>Run with <code>LIMIT</code> first to check the output looks right before pulling everything.</li>
</ul>
<ul class="key"><li>SELECT columns FROM a table WHERE rows match, ORDER BY to sort.</li><li>Filter dates with ≥ start and &lt; the day after the end.</li><li>Test with LIMIT before running the full query.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read the SQL.',
          questions: [
            { q: 'Which query returns delivered Instagram orders?', o: ["SELECT * FROM orders WHERE channel = 'Instagram' OR status = 'delivered'", "SELECT * FROM orders WHERE channel = 'Instagram' AND status = 'delivered'", "SELECT channel FROM orders", "SELECT * FROM orders ORDER BY channel"], a: 1, w: 'AND requires both conditions. OR would return every Instagram order plus every delivered order.' },
            { q: 'You want all of September 2026. Which WHERE clause is safest?', o: ["order_date = '2026-09'", "order_date >= '2026-09-01' AND order_date < '2026-10-01'", "order_date <= '2026-09-30'", "order_date LIKE 'September'"], a: 1, w: 'It includes every moment of 30 September and nothing from October.' },
          ],
        },
      },
      {
        id: 'd4l2',
        title: 'GROUP BY: summaries in the database',
        mins: 4,
        html: `
<p>GROUP BY does in SQL what a pivot table does in Excel: it groups rows and calculates per group.</p>
<pre><code>SELECT channel,
       COUNT(*)            AS orders,
       SUM(amount)         AS revenue,
       ROUND(AVG(amount))  AS avg_order_value
FROM orders
WHERE status = 'delivered'
GROUP BY channel
HAVING COUNT(*) &gt;= 100
ORDER BY revenue DESC;</code></pre>
<table class="tbl"><thead><tr><th>Function</th><th>Returns</th></tr></thead><tbody>
<tr><td><code>COUNT(*)</code></td><td>Number of rows in the group</td></tr>
<tr><td><code>COUNT(DISTINCT customer_id)</code></td><td>Number of unique customers</td></tr>
<tr><td><code>SUM()</code>, <code>AVG()</code>, <code>MIN()</code>, <code>MAX()</code></td><td>The usual summaries</td></tr></tbody></table>
<h3>WHERE versus HAVING</h3>
<ul>
<li><code>WHERE</code> filters <b>rows before</b> grouping: "only delivered orders".</li>
<li><code>HAVING</code> filters <b>groups after</b> grouping: "only channels with at least 100 orders".</li>
</ul>
<h3>Rule for SELECT with GROUP BY</h3>
<p>Every column in SELECT must either be in the GROUP BY or be inside a summary function like SUM or COUNT. Otherwise the database does not know which value to show for the group. PostgreSQL and SQL Server reject such a query; SQLite (and MySQL with some settings) quietly pick one row's value, so the rule is yours to enforce.</p>
<p><b>Dialect note:</b> in SQL Server, write <code>ROUND(AVG(amount), 0)</code> (ROUND needs two arguments), and if <code>amount</code> is a whole-number column, AVG returns a whole number, so use <code>AVG(amount * 1.0)</code>.</p>
<div class="note"><b>Watch NULLs</b>Blank values in SQL are <code>NULL</code>. <code>COUNT(*)</code> counts every row, but <code>COUNT(channel)</code> skips rows where channel is NULL, and <code>AVG</code> ignores NULLs. Check how many NULLs a column has before trusting an average.</div>
<ul class="key"><li>GROUP BY = a pivot table in SQL.</li><li>WHERE filters rows; HAVING filters groups.</li><li>Every selected column is grouped or summarised; watch NULLs.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'WHERE or HAVING?',
          buckets: ['WHERE (filter rows)', 'HAVING (filter groups)'],
          items: [
            ['Only orders from Jaipur', 0, 'A condition on individual rows.'],
            ['Only cities with more than 500 orders', 1, 'A condition on a group total.'],
            ['Only orders after 1 April', 0, 'A row-level date filter.'],
            ['Only products whose total revenue exceeds ₹5 lakh', 1, 'Filters on a summary of each group.'],
          ],
        },
      },
      {
        id: 'd4l3',
        title: 'JOINs and the double-counting trap',
        mins: 5,
        html: `
<p>Real questions need more than one table: orders in one, customers in another, products in a third. JOIN connects them on a shared key.</p>
<pre><code>SELECT c.city, SUM(o.amount) AS revenue
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.status = 'delivered'
GROUP BY c.city;</code></pre>
<table class="tbl"><thead><tr><th>Join</th><th>Keeps</th></tr></thead><tbody>
<tr><td><code>INNER JOIN</code> (or just <code>JOIN</code>)</td><td>Only rows with a match in both tables</td></tr>
<tr><td><code>LEFT JOIN</code></td><td>All rows from the left table, with blanks (NULL) where there is no match</td></tr></tbody></table>
<p>Two LEFT JOIN traps: to count orders per customer, use <code>COUNT(o.order_id)</code>, not <code>COUNT(*)</code>, which gives 1 to customers with no orders. And put conditions on the right table in the <code>ON</code> clause (<code>ON o.customer_id = c.customer_id AND o.status = 'delivered'</code>); in <code>WHERE</code> they silently drop the unmatched customers.</p>
<h3>The trap: fan-out</h3>
<p>If you join orders to a table with <b>several rows per order</b>, such as one row per product in the order, each order's amount is repeated for every product line. Summing <code>amount</code> then double- or triple-counts revenue. The query runs without error and the number is simply wrong.</p>
<h3>How to catch it</h3>
<ol>
<li>Before joining, check whether the key is unique in each table: compare <code>COUNT(*)</code> with <code>COUNT(DISTINCT key)</code>.</li>
<li>After joining, compare the total with the same total from the original table. If it grew, you have fan-out.</li>
<li>Fix it by summarising the many-row table first (GROUP BY order_id), then joining.</li>
</ol>
<div class="case"><b>Sana</b>Sana joins orders to order_items to get product categories, and revenue jumps from ₹1.8 crore to ₹4.1 crore. She compares with the orders table alone, spots the fan-out, and sums item-level prices instead. Her final number matches finance within 1%.</div>
<div class="apply"><b>Try it at work</b><ol><li>If you have database access, write a query with WHERE, GROUP BY and ORDER BY on a real table, starting with LIMIT 10.</li><li>Check one key column for uniqueness with COUNT(*) vs COUNT(DISTINCT …).</li><li>Reconcile one SQL total with a report you trust.</li></ol><em>No database access? Install the free DB Browser for SQLite, import a CSV and practise there.</em></div>
<ul class="key"><li>JOIN connects tables on a shared key; LEFT JOIN keeps unmatched rows.</li><li>Joining to a many-rows-per-key table repeats values: fan-out.</li><li>Check key uniqueness and compare totals before and after joining.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Diagnose the query.',
          questions: [
            { q: 'Revenue from orders alone is ₹50 lakh. After joining orders to order_items (one row per product in each order) and summing orders.amount, it shows ₹1.3 crore. Why?', o: ['The join added new orders', 'Each order’s amount repeats once per item line, so it is counted several times', 'SQL rounding', 'Some orders were cancelled'], a: 1, w: 'Classic fan-out. Sum item-level values, or aggregate items per order before joining.' },
            { q: 'You want every customer, including those who never ordered, with their order count. Which join?', o: ['INNER JOIN orders', 'customers LEFT JOIN orders', 'No join needed', 'orders LEFT JOIN customers'], a: 1, w: 'LEFT JOIN from customers keeps customers with no matching orders.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which clause filters groups after aggregation?', o: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], a: 1, w: 'HAVING works on group results like SUM or COUNT.' },
      { q: 'How do you count unique customers?', o: ['COUNT(*)', 'COUNT(DISTINCT customer_id)', 'SUM(customer_id)', 'AVG(customer_id)'], a: 1, w: 'DISTINCT counts each customer once.' },
      { q: 'A JOIN makes total revenue jump unexpectedly. The most likely cause is:', o: ['Using LEFT JOIN instead of INNER JOIN, which keeps extra unmatched rows', 'Fan-out from joining to a table with several rows per key', 'NULL amounts being counted as zero', 'A missing WHERE clause on status'], a: 1, w: 'Check key uniqueness and compare totals before and after.' },
      { q: 'AVG(amount) on a column with many NULLs:', o: ['Treats NULLs as zero, which pulls the average down', 'Ignores NULLs, so check how many there are', 'Fails with an error until the NULLs are removed', 'Counts NULLs twice'], a: 1, w: 'NULLs are skipped, which can quietly bias the result.' },
    ],
  },
  {
    id: 'd5',
    title: 'Choosing the right chart',
    summary: 'Match the chart to the comparison you want to show, and avoid the charts that mislead.',
    lessons: [
      {
        id: 'd5l1',
        title: 'Start from the comparison, not the chart menu',
        mins: 4,
        html: `
<p>Every good chart answers one comparison. Decide the comparison first, and the chart type nearly chooses itself.</p>
<table class="tbl"><thead><tr><th>You want to show…</th><th>Use</th><th>Example</th></tr></thead><tbody>
<tr><td>Change over time</td><td><b>Line chart</b></td><td>Monthly revenue over two years</td></tr>
<tr><td>Comparing categories</td><td><b>Bar chart</b> (horizontal if labels are long)</td><td>Revenue by product category</td></tr>
<tr><td>Ranking</td><td><b>Sorted bar chart</b></td><td>Top 10 cities by orders</td></tr>
<tr><td>Parts of a whole</td><td><b>Stacked bar</b> or a simple bar of shares</td><td>Share of revenue by channel</td></tr>
<tr><td>Relationship between two numbers</td><td><b>Scatter plot</b></td><td>Ad spend vs orders by campaign</td></tr>
<tr><td>Distribution</td><td><b>Histogram</b></td><td>Spread of order values</td></tr>
<tr><td>One or two key numbers</td><td><b>Just the number</b>, big, with context</td><td>"Return rate: 10% (up from 8%)"</td></tr></tbody></table>
<h3>Why bars and lines win so often</h3>
<p>Research on how people read charts, starting with William Cleveland and Robert McGill's 1984 study, found people judge position along a common scale and length most accurately, and judge angles and areas much less accurately. That is why a bar chart is usually easier to read correctly than a pie chart.</p>
<div class="note"><b>Tables are fine</b>When people need to look up exact values, a clean, well-formatted table beats a chart. Charts are for patterns; tables are for precise numbers.</div>
<ul class="key"><li>Decide the comparison first: time, category, ranking, part-to-whole, relationship, distribution.</li><li>Lines for time, bars for categories, scatter for relationships.</li><li>Use a table when exact values matter.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which chart fits best?',
          buckets: ['Line chart', 'Bar chart', 'Scatter plot', 'Histogram'],
          items: [
            ['Daily website visits over the last 12 months', 0, 'Change over time.'],
            ['Revenue for each of eight product categories', 1, 'Comparing categories.'],
            ['Each campaign’s spend against the orders it brought', 2, 'Relationship between two measures.'],
            ['How order values are spread from ₹100 to ₹5,000', 3, 'A distribution.'],
            ['Number of complaints by courier partner, highest first', 1, 'A sorted bar shows a ranking.'],
          ],
        },
      },
      {
        id: 'd5l2',
        title: 'Charts that mislead (even by accident)',
        mins: 4,
        html: `
<table class="tbl"><thead><tr><th>Problem</th><th>Why it misleads</th><th>Fix</th></tr></thead><tbody>
<tr><td><b>Bar axis not starting at zero</b></td><td>A 5% difference looks like 300%, because bar length is what people compare</td><td>Start bar charts at zero. Line charts may zoom in, if labelled clearly</td></tr>
<tr><td><b>3D effects</b></td><td>Perspective distorts the sizes</td><td>Always flat</td></tr>
<tr><td><b>Pie with many slices</b></td><td>Angles are hard to compare; similar slices look equal</td><td>A sorted bar chart</td></tr>
<tr><td><b>Two y-axes</b></td><td>You can make any two lines appear to move together by rescaling</td><td>Two charts side by side, or index both to 100</td></tr>
<tr><td><b>Cherry-picked time range</b></td><td>Starting just after a dip makes growth look bigger</td><td>Show a fair, consistent window and say why</td></tr>
<tr><td><b>Cumulative totals</b></td><td>A running total always goes up, hiding a slowdown</td><td>Show the monthly figures</td></tr></tbody></table>
<div class="case"><b>Sana</b>A marketing deck shows Instagram revenue "soaring" with a bar chart whose y-axis starts at ₹38 lakh. Drawn from zero, the bars show what the numbers say: a modest 9% rise. Sana redraws it honestly before it goes to the board. Her credibility rises; nobody wants to be caught exaggerating in front of the CFO.</div>
<ul class="key"><li>Bars start at zero; never use 3D.</li><li>Avoid pies with many slices and dual axes.</li><li>Choose fair time ranges and avoid cumulative charts that hide slowdowns.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Spot the problem.',
          questions: [
            { q: 'A bar chart compares two months: ₹40 lakh and ₹42 lakh. The second bar looks three times taller. The likely cause?', o: ['A data error', 'The y-axis starts near ₹39 lakh instead of zero', 'The colours are wrong', 'It is a 2D chart'], a: 1, w: 'Truncated axes exaggerate differences in bar charts.' },
            { q: 'A chart shows cumulative sign-ups rising steadily all year. What might it hide?', o: ['Nothing; cumulative charts are neutral', 'That monthly sign-ups have actually been falling', 'Seasonality in revenue', 'The company name'], a: 1, w: 'A running total keeps rising even while each month gets worse.' },
          ],
        },
      },
      {
        id: 'd5l3',
        title: 'Make one chart do one job',
        mins: 4,
        html: `
<p>The most common chart problem is not the wrong type. It is a chart trying to show five things at once: eight coloured lines, two axes and a legend nobody reads.</p>
<h3>One chart, one message</h3>
<ul>
<li>Write the message first, in a sentence: "Instagram drives the most orders, but also the most returns."</li>
<li>Ask: what is the simplest chart that makes this sentence obvious?</li>
<li>If you have two messages, make two charts.</li>
</ul>
<h3>Small multiples</h3>
<p>When you need to compare the same pattern across many groups, such as monthly sales for each of six cities, Edward Tufte recommends <strong>small multiples</strong>: a grid of small charts with the same scales, one per city. The eye compares them easily, and nothing overlaps.</p>
<h3>Highlight, don't rainbow</h3>
<p>Instead of eight colours, grey out everything and colour only the line or bar that matters. The reader sees the point in a second.</p>
<div class="apply"><b>Try it at work</b><ol><li>Pick three charts from a recent deck at work. For each, write the comparison it shows and whether the chart type fits.</li><li>Find one chart with a truncated bar axis, a pie with many slices or a dual axis, and redraw it.</li><li>Split one overloaded chart into two single-message charts.</li></ol></div>
<ul class="key"><li>Write the message, then choose the simplest chart for it.</li><li>Two messages, two charts.</li><li>Use small multiples and a single highlight colour, not a rainbow.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Simplify it.',
          questions: [
            { q: 'Sana’s chart shows monthly revenue for 9 product categories as 9 coloured lines. Her message is: "Sunscreen grew fastest." Best redesign?', o: ['Keep all 9 colours and add a bigger legend', 'Grey out 8 lines and colour only sunscreen, with a title stating the message', 'Turn it into a 3D chart', 'Switch to a pie chart'], a: 1, w: 'One highlight makes the message instant.' },
            { q: 'Leadership wants to compare monthly patterns across 6 cities. What works best?', o: ['One chart with 6 lines and 2 axes', 'Six small charts with the same scale (small multiples)', 'A pie chart per month', 'A table of 72 numbers in red and green'], a: 1, w: 'Same-scale small multiples are easy to compare and never overlap.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which chart best shows change over time?', o: ['Stacked bar chart', 'Line chart', 'Scatter plot', 'Histogram'], a: 1, w: 'Lines show trends over time.' },
      { q: 'Why are bar charts usually easier to read than pie charts?', o: ['Bars can show more categories without labels overlapping or crowding', 'People judge lengths along a common scale more accurately than angles', 'Pie charts cannot show negative values, totals or more than one data series', 'Bars use less ink, so the data-ink ratio is higher'], a: 1, w: 'Cleveland and McGill’s research on graphical perception.' },
      { q: 'A bar chart’s y-axis should:', o: ['Start just below the smallest value', 'Start at zero', 'Start at the average value', 'Match the scale of the previous chart'], a: 1, w: 'Bar length must be proportional to the value.' },
      { q: 'You have two separate messages for leadership. You should:', o: ['Put both in one chart with a clear legend', 'Make two simple charts, one per message', 'Use a dual-axis chart to show both together', 'Lead with the more important and drop the other'], a: 1, w: 'One chart, one job.' },
    ],
  },
  {
    id: 'd6',
    title: 'Designing for clarity',
    summary: 'Remove clutter, use colour on purpose, and write chart titles that state the takeaway.',
    lessons: [
      {
        id: 'd6l1',
        title: 'Declutter: every pixel earns its place',
        mins: 4,
        html: `
<p>Edward Tufte's <i>The Visual Display of Quantitative Information</i> (1983) introduced the idea of the <strong>data-ink ratio</strong>: most of the ink in a chart should show data. Everything else is a candidate for removal.</p>
<h3>Remove or lighten</h3>
<ul>
<li>Heavy gridlines (lighten or remove)</li>
<li>Borders and background shading</li>
<li>3D effects and shadows</li>
<li>Legends, when you can label lines directly</li>
<li>Decimal places nobody needs (₹42.37 lakh → ₹42 lakh)</li>
<li>Rotated axis labels (switch to a horizontal bar chart instead)</li>
</ul>
<h3>Add only what helps</h3>
<ul>
<li>Direct labels at the end of lines, or on bars</li>
<li>A clear, active title (next lesson)</li>
<li>A short note for anything unusual: "Diwali sale" next to a spike</li>
<li>Units in the axis title (₹ lakh, %, orders)</li>
</ul>
<p>Knaflic's book shows the same chart before and after decluttering: the data is unchanged, but the "after" version is far quicker to understand.</p>
<ul class="key"><li>Most ink should show data.</li><li>Remove borders, heavy gridlines, 3D and unneeded decimals.</li><li>Label directly and annotate the unusual.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Remove it or keep it?',
          buckets: ['Remove or lighten', 'Keep or add'],
          items: [
            ['Dark gridlines every ₹1 lakh', 0, 'Lighten or remove; they compete with the data.'],
            ['A note "Diwali sale" next to October’s spike', 1, 'Explains what the reader would otherwise wonder about.'],
            ['A 3D shadow on every bar', 0, 'Distorts sizes and adds nothing.'],
            ['Labels at the end of each line instead of a legend', 1, 'Saves the reader looking back and forth.'],
            ['Revenue shown to two decimal places of a lakh', 0, 'False precision slows reading.'],
          ],
        },
      },
      {
        id: 'd6l2',
        title: 'Colour and attention',
        mins: 4,
        html: `
<p>Our eyes notice some things before we consciously read anything: a different colour, a bigger size, a bold weight. These are called <strong>pre-attentive attributes</strong>. Use them to point to the one thing that matters.</p>
<h3>Rules for colour</h3>
<ol>
<li><b>Start grey,</b> then add one strong colour for the message.</li>
<li><b>Use colour consistently:</b> if Instagram is purple on slide 2, it stays purple on slide 9.</li>
<li><b>Mind meaning:</b> red often signals "bad" and green "good". Do not colour a good result red.</li>
<li><b>Colour-blind safe:</b> around 1 in 12 men has some colour vision deficiency, most often red-green. Avoid red-green as the only difference; add labels, or use blue and orange.</li>
<li><b>Few colours:</b> more than four or five and nothing stands out.</li>
</ol>
<h3>Order helps too</h3>
<p>Sort bars from largest to smallest unless there is a natural order (months, age bands). Sorting does half the reader's work for them.</p>
<div class="case"><b>Sana</b>Sana's chart of return rates by channel shows six grey bars and one orange bar for Instagram at 14%, sorted highest first. The head of growth points at the orange bar before Sana says a word.</div>
<ul class="key"><li>Grey first, then one colour for the message.</li><li>Consistent, meaningful, colour-blind-safe colours.</li><li>Sort bars unless there is a natural order.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Better design?',
          questions: [
            { q: 'Sana wants leadership to notice that one city’s sales fell. Best approach?', o: ['A different bright colour for each of 12 cities', 'All cities in grey, the falling city in one strong colour, with a label', 'Red and green bars only', 'Make the chart bigger'], a: 1, w: 'One highlight against grey draws the eye instantly.' },
            { q: 'Which colour pair is safest for readers with colour vision deficiency?', o: ['Red vs green', 'Blue vs orange, with labels', 'Light green vs dark green with no labels', 'Pink vs red'], a: 1, w: 'Blue and orange stay distinct for most colour vision deficiencies.' },
          ],
        },
      },
      {
        id: 'd6l3',
        title: 'Titles that tell the story',
        mins: 4,
        html: `
<p>Most chart titles describe the chart: "Revenue by channel, Q2". The reader still has to work out what it means. A better title states the takeaway, so the chart becomes the evidence.</p>
<table class="tbl"><thead><tr><th>Descriptive title</th><th>Takeaway title</th></tr></thead><tbody>
<tr><td>Revenue by channel, Q2</td><td>Instagram brought 41% of Q2 revenue, more than any other channel</td></tr>
<tr><td>Return rate by month</td><td>Returns have risen every month since the new serum launched</td></tr>
<tr><td>Delivery time by courier</td><td>Courier B is late on 1 in 4 orders, three times more often than the others</td></tr></tbody></table>
<h3>Rules for takeaway titles</h3>
<ul>
<li>A full sentence, usually under 15 words.</li>
<li>Includes the key number.</li>
<li>Says what the reader should notice, not how you made the chart.</li>
<li>Must be true and supported by the chart. If the chart does not clearly show it, fix the chart or the title.</li>
</ul>
<div class="note"><b>The headline test</b>Read only the titles of your slides in order. If they tell the whole story on their own, your deck is ready. If they read like a list of labels, rewrite them.</div>
<div class="apply"><b>Try it at work</b><ol><li>Take one chart you made recently and declutter it: remove borders, lighten gridlines, label directly.</li><li>Grey everything out and highlight the single most important element.</li><li>Replace its title with a takeaway sentence containing the key number.</li></ol></div>
<ul class="key"><li>Title = takeaway, with a number.</li><li>The chart is the evidence for the title.</li><li>Titles alone should tell the whole story.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Takeaway title or label?',
          buckets: ['Takeaway title', 'Just a label'],
          items: [
            ['"Orders by city, 2026"', 1, 'Describes the chart without saying what it shows.'],
            ['"Pune overtook Jaipur as our largest city in August"', 0, 'States the point and when it happened.'],
            ['"Monthly return rate trend"', 1, 'A label, not a message.'],
            ['"Average order value rose ₹180 after free shipping began"', 0, 'A clear takeaway with a number, and it does not claim a cause it has not tested.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Tufte’s data-ink ratio says:', o: ['Charts should use as few colours as possible', 'Most of a chart’s ink should show data', 'Every data point should carry a label', 'Charts should be as small as possible'], a: 1, w: 'Remove what does not show data or help read it.' },
      { q: 'What is the best way to draw attention to one bar?', o: ['Give every bar a different colour and add a legend', 'Grey for all, one strong colour for the important bar', 'Make the important bar red and the others green', 'Put the important bar first and add an arrow legend'], a: 1, w: 'A single contrast is noticed instantly.' },
      { q: 'Which is a takeaway title?', o: ['"Sales by region, Q3 versus Q2 (₹ lakh)"', '"The South region grew 22%, twice as fast as the North"', '"Regional sales growth: Q3 performance review"', '"Q3 sales growth rate by region, all channels"'], a: 1, w: 'It states the finding and the key number.' },
      { q: 'Why avoid red versus green as the only difference?', o: ['Red and green rarely fit a brand palette', 'Many people, often men, have red-green colour vision deficiency', 'Red and green carry different meanings across cultures and confuse international readers', 'Bright red and green compete with the data for the reader’s attention'], a: 1, w: 'Use labels or a colour-blind-safe pair like blue and orange.' },
    ],
  },
];
