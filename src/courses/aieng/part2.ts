import type { Module } from '../types';

// AI Engineering: Build with LLMs, RAG and AI Agents. Modules 4 to 6.
export const PART2: Module[] = [
  {
    id: 'e4',
    title: 'Building a RAG pipeline',
    summary: 'Indexing and query pipelines, assembling context with citations, measuring retrieval, and fixing the usual failures.',
    lessons: [
      {
        id: 'e4l1',
        title: 'The two pipelines of RAG',
        mins: 4,
        html: `
<p>Retrieval-augmented generation (RAG), described in a 2020 paper by Patrick Lewis and colleagues at Facebook AI Research, combines a retriever with a generator: find relevant text, then answer from it. In practice you build two pipelines.</p>
<h3>1. Indexing (offline, whenever documents change)</h3>
<ol>
<li>Load documents and extract clean text.</li>
<li>Chunk them and attach metadata.</li>
<li>Embed each chunk and store vectors plus text plus metadata.</li>
</ol>
<h3>2. Query (online, per question)</h3>
<pre><code>def answer(question, user):
    filters = {"plan": user.plan, "current": True}          # only what this user may see
    chunks = rerank(question, hybrid_search(question, k=30, filters=filters))[:5]
    context = "\\n\\n".join(
        f'&lt;source id="{c.id}" doc="{c.doc}" section="{c.section}"&gt;\\n{c.text}\\n&lt;/source&gt;'
        for c in chunks
    )
    prompt = USER_TEMPLATE.format(extract=context, question=question)
    reply = call_model(SYSTEM, prompt)
    return reply   # validated and logged by the caller</code></pre>
<h3>Access control lives in retrieval</h3>
<p>Filter by what the user is allowed to see <em>before</em> chunks reach the prompt. Asking the model "don't reveal other customers' data" is not security; never retrieving it is.</p>
<ul class="key"><li>Indexing: extract, chunk, embed, store. Query: retrieve, rerank, assemble, generate.</li><li>Pass sources with IDs so the answer can cite them.</li><li>Enforce permissions in retrieval, not in the prompt.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Indexing pipeline or query pipeline?',
          buckets: ['Indexing (offline)', 'Query (per question)'],
          items: [
            ['Splitting new policy PDFs into sections', 0, 'Done when documents are added or change.'],
            ['Reranking the top 30 chunks for this question', 1, 'Happens for every question.'],
            ['Embedding chunks and storing them with metadata', 0, 'Building the index.'],
            ['Filtering chunks to the customer’s own plan', 1, 'Per-request access control.'],
            ['Calling the model with the assembled context', 1, 'Generation, per question.'],
          ],
        },
      },
      {
        id: 'e4l2',
        title: 'Grounding and citations',
        mins: 4,
        html: `
<p>A RAG answer is only trustworthy if it sticks to the sources and shows them.</p>
<h3>Instructions that ground the model</h3>
<ul>
<li>"Answer only from the sources. If they do not contain the answer, say so."</li>
<li>"Cite the source id after each claim, like [S2]."</li>
<li>"If sources conflict, say so and prefer the most recent effective date."</li>
</ul>
<h3>Check the citations in code</h3>
<p>After generation, confirm that every cited ID was actually in the context, and drop or flag answers that cite nothing. Some teams also check that key numbers in the answer appear in the cited text.</p>
<h3>Say "I don't know" gracefully</h3>
<p>A good assistant knows its limits: "I couldn't find this in your policy documents. Would you like me to connect you with an agent?" This is far better than a confident guess about a medical cover limit.</p>
<div class="note"><b>Long context is not a free pass</b>Models with very large context windows can take whole documents, but research has found accuracy can drop for information buried in the middle of long contexts (Liu and colleagues, "Lost in the Middle", 2023). Retrieval that puts the most relevant passages in front still helps.</div>
<ul class="key"><li>Instruct the model to answer only from sources and cite them.</li><li>Verify citations in code; flag uncited answers.</li><li>Prefer "I don't know" with a handoff over a guess.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Is this answer acceptable?',
          questions: [
            { q: 'PolicyPal answers "Your room-rent limit is ₹5,000 per day [S7]", but source S7 was not in the context sent to the model. What should the system do?', o: ['Show it; the format looks right', 'Treat it as unverified: block or flag it, and log the case', 'Ask the user to check', 'Increase max_tokens'], a: 1, w: 'A citation to a source that was not provided is a red flag for a made-up answer.' },
            { q: 'The retrieved sources do not mention maternity cover, and a customer asks about it. The best answer is:', o: ['A general statement about typical maternity cover in India', 'That the documents don’t cover it, with an offer to connect them to an agent', 'Silence', 'A guess with a disclaimer'], a: 1, w: 'Grounded systems say what they don’t know and hand off.' },
          ],
        },
      },
      {
        id: 'e4l3',
        title: 'Measuring and fixing retrieval',
        mins: 5,
        html: `
<p>When a RAG answer is wrong, first ask: did retrieval find the right passage? If not, no prompt will fix it.</p>
<h3>Measure retrieval separately</h3>
<p>Build a small test set: 50 to 200 real questions, each labelled with the chunk(s) that contain the answer. Then measure:</p>
<ul>
<li><b>Recall@k:</b> for one question, the share of its relevant chunks that appear in the top k results; then average over all questions. When each question has exactly one correct chunk (the simple case used in this course), this equals the share of questions with the correct chunk in the top k, also called <b>hit rate@k</b>. If recall@5 is 60%, four in ten questions never had a chance.</li>
<li><b>MRR (mean reciprocal rank):</b> how high the first correct chunk ranks. Score 1 if it is first, ½ if second, ⅓ if third, 0 if it is not retrieved at all (within your cut-off), and average over all questions.</li>
<li><b>Precision@k</b> is different: the share of the top k results that are relevant. With one correct chunk per question, precision@5 can be at most 20%, so watch recall and MRR instead.</li>
</ul>
<h3>Diagnose by layer</h3>
<table class="tbl"><thead><tr><th>Symptom</th><th>Likely layer</th><th>Typical fix</th></tr></thead><tbody>
<tr><td>Right chunk never retrieved</td><td>Chunking or embedding</td><td>Structure-aware chunks, hybrid search, better extraction</td></tr>
<tr><td>Right chunk retrieved but ranked low</td><td>Ranking</td><td>Add a reranker; tune k</td></tr>
<tr><td>Right chunk in context, answer still wrong</td><td>Generation</td><td>Clearer instructions, examples, a stronger model</td></tr>
<tr><td>Outdated answers</td><td>Index freshness</td><td>Re-index on document change; filter by effective date</td></tr></tbody></table>
<div class="case"><b>Vikram</b>In this illustrative example, PolicyPal's recall@5 is 64% on 100 test questions, each with one labelled answer chunk. Section-based chunking takes it to 78%, hybrid search to 86%, and a reranker to 93%. Answer accuracy rises with it, without touching the model or the prompt.</div>
<div class="apply"><b>Try it at work</b><ol><li>Label 30 questions with the chunk that answers each, and measure recall@5.</li><li>Build the query pipeline with source tags and require citations.</li><li>Add a check in code that every cited source was actually provided.</li></ol></div>
<ul class="key"><li>Test retrieval on its own with labelled questions.</li><li>Recall@k tells you whether the answer was even reachable.</li><li>Fix the right layer: chunking, ranking, generation or freshness.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Diagnose the pipeline.',
          questions: [
            { q: 'Each of 100 test questions has one labelled answer chunk. For 40 of them, that chunk is not in the top 5 results. Recall@5 is:', o: ['40%', '60%', '95%', 'Cannot tell'], a: 1, w: '60 of 100 questions had a correct chunk in the top 5.' },
            { q: 'The correct chunk is in the context, but the model still answers wrongly. Which layer should you work on?', o: ['Chunking', 'Embedding model', 'Generation: instructions, examples or model choice', 'The vector index'], a: 2, w: 'Retrieval did its job; the problem is in how the model uses the context.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Where should access control be enforced in a RAG system?', o: ['In the system prompt, as a firm rule to the model', 'In an output filter that scans every answer for names', 'In retrieval filters, before chunks reach the prompt', 'In the embedding model, fine-tuned for each customer'], a: 2, w: 'What is never retrieved cannot leak.' },
      { q: 'Each test question has one labelled correct chunk. What does recall@5 measure?', o: ['The share of the top 5 results that are relevant', 'The average rank of the first correct chunk', 'Share of questions with the chunk in the top 5', 'The share of answers that cite at least 5 sources'], a: 2, w: 'Whether the answer was even reachable.' },
      { q: 'A cited source ID that was not in the provided context suggests:', o: ['The reranker dropped it, so the answer is fine', 'A stale index that needs a rebuild only', 'A likely fabricated citation, to be flagged', 'The model used its training data correctly'], a: 2, w: 'Verify citations in code.' },
      { q: 'Answers quote an old policy version. The most likely fix is:', o: ['Switch to a larger, more recent model for answers', 'Add a reranker over the top 30 retrieved results', 'Tell the model to prefer the latest wording it sees', 'Re-index on change; filter by effective date'], a: 3, w: 'Freshness is an indexing problem.' },
    ],
  },
  {
    id: 'e5',
    title: 'Tools, agents and MCP',
    summary: 'Tool calling in code, the agent loop, workflow patterns versus agents, MCP servers, and guardrails for actions.',
    lessons: [
      {
        id: 'e5l1',
        title: 'Tool calling in code',
        mins: 4,
        html: `
<p>Tool calling (also called function calling) lets the model ask your code to do something: look up a claim, check a hospital network, create a ticket. You describe each tool with a name, a description and a JSON schema for its inputs. The model decides when to call it; <b>your code</b> runs it.</p>
<pre><code>tools = [{
  "name": "get_claim_status",
  "description": "Get the current status of one of the logged-in customer's claims.",
  "input_schema": {
    "type": "object",
    "properties": {"claim_id": {"type": "string", "description": "Claim ID like CLM-2026-00123"}},
    "required": ["claim_id"]
  }
}]   # Anthropic's format; OpenAI's is similar but names the schema "parameters"</code></pre>
<h3>The round trip</h3>
<ol>
<li>You send the user's message plus tool definitions.</li>
<li>The model replies with a tool-use request: name and arguments.</li>
<li>Your code validates the arguments, checks permissions, runs the function.</li>
<li>You send the result back as a tool-result message.</li>
<li>The model writes the final answer using the result.</li>
</ol>
<h3>Rules for good tools</h3>
<ul>
<li><b>Clear names and descriptions:</b> the model chooses tools by reading them, like documentation.</li>
<li><b>Narrow scope:</b> <code>get_claim_status</code> for the logged-in user, not <code>run_sql(query)</code>.</li>
<li><b>Your code enforces permissions:</b> check that the claim belongs to the user before returning anything.</li>
<li><b>Return helpful errors</b> ("Claim not found for this customer") so the model can recover.</li>
</ul>
<ul class="key"><li>The model requests tools; your code runs them.</li><li>Describe tools clearly with schemas; keep them narrow.</li><li>Validate arguments and enforce permissions in code.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Design the tool.',
          questions: [
            { q: 'Which tool is safer for PolicyPal?', o: ['run_sql(query: string) on the production database', 'get_claim_status(claim_id) that only returns claims belonging to the logged-in customer', 'read_any_file(path)', 'send_email(to, body) with no limits'], a: 1, w: 'Narrow tools with built-in permission checks limit what can go wrong.' },
            { q: 'The model calls get_claim_status with a claim ID belonging to a different customer. What should happen?', o: ['Return the claim; the model asked for it', 'Your code refuses and returns "Claim not found for this customer"', 'Crash the request', 'Return the claim with a warning'], a: 1, w: 'Permission checks live in code, not in the model’s judgement.' },
          ],
        },
      },
      {
        id: 'e5l2',
        title: 'The agent loop, and when not to use it',
        mins: 5,
        html: `
<p>An <strong>agent</strong> is the tool round trip in a loop: the model keeps calling tools and reading results until it decides the task is done.</p>
<pre><code># Sketch with the Anthropic SDK; helpers such as run_tool_safely are yours to write.
def run_agent(client, user, question, MAX_STEPS=8):
    messages = [{"role": "user", "content": question}]
    for step in range(MAX_STEPS):                             # always cap the loop
        reply = client.messages.create(model=MODEL_NAME, max_tokens=2048,
                                       system=SYSTEM, tools=tools, messages=messages)
        if reply.stop_reason == "end_turn":
            return "".join(b.text for b in reply.content if b.type == "text")   # finished
        if reply.stop_reason != "tool_use":   # e.g. max_tokens or refusal: not a finished answer
            break
        messages.append({"role": "assistant", "content": reply.content})        # once per turn
        results = []
        for block in reply.content:
            if block.type == "tool_use":
                output = run_tool_safely(block.name, block.input, user)  # validate, authorise, run, catch errors
                results.append({"type": "tool_result", "tool_use_id": block.id, "content": output})
        messages.append({"role": "user", "content": results})          # all results in one message
    return "Sorry, I couldn't finish that. An agent will follow up."</code></pre>
<p>Details that trip people up: send the model's whole turn back once, then return <em>every</em> tool result together in the next message, each matched to its call's id, with the results first in that message. If a tool fails, return the error text with <code>"is_error": True</code> so the model can recover, and count retries. Any stop reason other than a finished turn or a tool request (hitting <code>max_tokens</code>, a refusal) should go to the fallback, not be shown as an answer. This is a prototype: production adds timeouts, logging of every step, per-user limits and approval for risky tools (Module 8).</p>
<h3>Workflows before agents</h3>
<p>Anthropic's guide <i>Building Effective Agents</i> (December 2024) recommends finding the simplest solution that works and adding agentic complexity only when needed. It describes workflow patterns where <b>your code</b> controls the path:</p>
<table class="tbl"><thead><tr><th>Pattern</th><th>Example</th></tr></thead><tbody>
<tr><td>Prompt chaining</td><td>Extract fields → validate → draft reply</td></tr>
<tr><td>Routing</td><td>Classify the message, send it to the right specialised prompt</td></tr>
<tr><td>Parallelisation</td><td>Check tone and facts in separate calls at once</td></tr>
<tr><td>Orchestrator-workers</td><td>A lead call splits a task and assigns sub-tasks</td></tr>
<tr><td>Evaluator-optimiser</td><td>One call drafts, another critiques, the first revises</td></tr></tbody></table>
<p>Use a true agent when the steps cannot be known in advance, and you can tolerate extra cost, latency and unpredictability.</p>
<ul class="key"><li>An agent is tool calling in a capped loop.</li><li>Prefer workflows where code controls the path.</li><li>Use agents for open-ended tasks, with limits and fallbacks.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Workflow pattern or agent?',
          buckets: ['Workflow pattern', 'Agent'],
          items: [
            ['Classify every incoming message, then send it to one of four fixed handlers', 0, 'Routing: code decides the path.'],
            ['Investigate why a specific claim was rejected by checking several systems as needed', 1, 'Steps depend on what each lookup finds.'],
            ['Draft a reply, have a second call check it against a checklist, then revise', 0, 'Evaluator-optimiser.'],
            ['Research a new hospital network partner from many sources and write a brief', 1, 'Open-ended, the path emerges as it goes.'],
          ],
        },
      },
      {
        id: 'e5l3',
        title: 'MCP: plugging tools in once',
        mins: 5,
        html: `
<p>The <strong>Model Context Protocol (MCP)</strong> is an open standard, introduced by Anthropic in November 2024, for connecting AI applications to tools and data. Instead of writing custom integrations for every app and every model, you build an <b>MCP server</b> once, and any MCP-capable client (Claude, ChatGPT, Copilot, IDEs and others) can use it. In December 2025 MCP was donated to the Agentic AI Foundation under the Linux Foundation.</p>
<h3>The pieces</h3>
<ul>
<li><b>MCP server:</b> your program that exposes <b>tools</b> (actions), <b>resources</b> (data to read) and <b>prompts</b> (templates).</li>
<li><b>MCP client:</b> lives inside the AI application and connects to servers.</li>
<li><b>Transport:</b> local (standard input/output, stdio) or remote (Streamable HTTP). Remote servers should use the authorisation flow the specification defines (based on OAuth 2.1), not a shared secret pasted into a prompt.</li>
</ul>
<pre><code># A tiny MCP server using the official Python SDK, version 2
# (in v1 this class was FastMCP, imported from mcp.server.fastmcp)
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("policypal")

@mcp.tool()
def hospital_in_network(hospital_name: str, city: str) -&gt; bool:
    """Check whether a hospital is in our cashless network."""
    return lookup_network(hospital_name, city)

if __name__ == "__main__":
    mcp.run()</code></pre>
<h3>Security matters more, not less</h3>
<p>An MCP server can give an AI real powers over real systems. Apply least privilege, authenticate remote servers, validate every input, log every call, and require human approval for actions that send, pay, delete or change records. Only install MCP servers you trust: a malicious server is code running with your permissions.</p>
<div class="apply"><b>Try it at work</b><ol><li>Define one narrow tool for your app with a clear schema, and implement it with a permission check.</li><li>Wire up the tool round trip, then a capped agent loop with a fallback message.</li><li>Expose the same function as a tiny MCP server with the official SDK and connect it to an MCP-capable client.</li></ol></div>
<ul class="key"><li>MCP: build a tool server once, use it from many AI apps.</li><li>Servers expose tools, resources and prompts.</li><li>Least privilege, authentication, validation, logging and approvals.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'MCP decisions.',
          questions: [
            { q: 'Vikram wants PolicyPal’s hospital-network lookup usable from the company’s internal Claude, Copilot and a custom chatbot. What fits best?', o: ['Write three separate integrations', 'Build one MCP server exposing the lookup as a tool', 'Paste the network list into every prompt', 'Fine-tune three models'], a: 1, w: 'MCP exists so one server works with many clients.' },
            { q: 'A teammate finds a free community MCP server that "manages your email" and wants to install it with full mailbox access. Your view?', o: ['Install it; MCP is safe by design', 'Review its code and permissions first; a server runs with the access you give it', 'Only use it on Fridays', 'It cannot access email'], a: 1, w: 'Treat MCP servers like any third-party code with access to your data.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'In tool calling, who executes the tool?', o: ['The model provider’s servers', 'The model, inside its reply', 'Your application code', 'The user’s browser'], a: 2, w: 'The model only requests; your code runs and checks.' },
      { q: 'Why cap the number of steps in an agent loop?', o: ['The API rejects more than eight tool calls', 'To bound runaway loops, cost and delay', 'The MCP specification requires a step cap', 'Each step lowers the model’s accuracy'], a: 1, w: 'Always bound loops and provide a fallback.' },
      { q: 'Which is a workflow pattern rather than an agent?', o: ['Routing each message to one of several fixed handlers', 'An assistant researching a topic across many sites', 'A coding assistant that fixes failing tests itself', 'A browser assistant that decides its next click'], a: 0, w: 'In workflows, code controls the path.' },
      { q: 'What does an MCP server expose?', o: ['Models, weights and tokenizers', 'Keys, quotas and billing data', 'Embeddings, indexes and chunks', 'Tools, resources and prompts'], a: 3, w: 'Actions, data and templates for AI clients.' },
    ],
  },
  {
    id: 'e6',
    title: 'Evaluation',
    summary: 'Golden test sets, automatic checks, LLM-as-judge and its pitfalls, human review, and evaluating in production.',
    lessons: [
      {
        id: 'e6l1',
        title: 'Build a golden test set',
        mins: 4,
        html: `
<p>"It looked good when I tried it" is not evaluation. Every serious AI feature needs a test set you run on every change: new prompt, new model, new retrieval settings.</p>
<h3>What goes in it</h3>
<ul>
<li><b>Real questions</b> from logs, support tickets or user interviews, not only ones you invented.</li>
<li><b>Expected outcomes:</b> the correct answer, the required facts, or the right action.</li>
<li><b>Edge cases:</b> unanswerable questions, ambiguous wording, Hinglish, typos, attempts to trick the system.</li>
<li><b>Coverage:</b> each major intent or document type represented.</li>
</ul>
<p>Start with 50 to 100 cases and grow it every time you find a failure in production. Each bug becomes a test, so it cannot come back unnoticed.</p>
<h3>Types of checks</h3>
<table class="tbl"><thead><tr><th>Check</th><th>Example</th><th>How</th></tr></thead><tbody>
<tr><td><b>Exact / programmatic</b></td><td>JSON valid; intent label correct; tool called with the right claim ID</td><td>Code assertions</td></tr>
<tr><td><b>Contains facts</b></td><td>Answer mentions "30 days" and "pre-existing diseases"</td><td>String or number checks</td></tr>
<tr><td><b>Quality judgement</b></td><td>Is the answer faithful to sources, helpful and polite?</td><td>Human review or LLM-as-judge (next lesson)</td></tr></tbody></table>
<ul class="key"><li>Run a golden test set on every change.</li><li>Use real questions, expected outcomes and edge cases.</li><li>Every production bug becomes a new test case.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which check fits best?',
          buckets: ['Code assertion', 'Human or model judgement'],
          items: [
            ['Output parses as JSON and intent is one of four labels', 0, 'Deterministic: check in code.'],
            ['The reply is empathetic to an upset customer', 1, 'A quality judgement.'],
            ['The agent called get_claim_status with claim CLM-2026-00123', 0, 'Exact check on the tool call.'],
            ['The answer faithfully reflects the cited policy clause', 1, 'Needs reading and judging.'],
          ],
        },
      },
      {
        id: 'e6l2',
        title: 'LLM-as-judge, carefully',
        mins: 4,
        html: `
<p>Using a model to grade outputs (<strong>LLM-as-judge</strong>) scales evaluation far beyond what people can read. It is useful, and it has known biases you must manage.</p>
<h3>Making judges reliable</h3>
<ul>
<li><b>Specific rubrics:</b> "Score 1 if every claim is supported by the sources, 0 otherwise" beats "Rate quality 1–10".</li>
<li><b>One criterion per judgement:</b> faithfulness, relevance and tone graded separately.</li>
<li><b>Give the judge the sources and reference answer.</b></li>
<li><b>Calibrate against humans:</b> have people grade a sample and check the judge agrees with them most of the time before trusting it.</li>
</ul>
<h3>Known biases</h3>
<p>Research on LLM judges (for example Zheng and colleagues' 2023 "Judging LLM-as-a-Judge" study) found issues such as <b>position bias</b> (favouring an answer because of where it appears, often the first of two), <b>verbosity bias</b> (preferring longer answers) and <b>self-enhancement</b> or self-preference bias (favouring answers the judge model itself produced). Mitigate by swapping answer order, scoring against a rubric rather than comparing styles, and using a different model as the judge where you can.</p>
<div class="note"><b>Humans stay in the loop</b>Review a sample of real conversations every week. Judges and metrics tell you what you measured; people notice what you forgot to measure.</div>
<ul class="key"><li>Narrow rubrics, one criterion at a time, with sources provided.</li><li>Calibrate the judge against human grades.</li><li>Watch for position, verbosity and self-preference bias.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Improve the judge.',
          questions: [
            { q: 'Vikram’s judge prompt says "Rate this answer from 1 to 10." Scores vary wildly. Best improvement?', o: ['Use 1 to 100 instead', 'Use a narrow rubric per criterion, e.g. "1 if every claim is supported by the sources, else 0"', 'Ask for longer explanations', 'Run it once a month'], a: 1, w: 'Specific, binary criteria make judgements consistent.' },
            { q: 'When comparing answers A and B, the judge almost always picks whichever comes first. What should you do?', o: ['Always put your preferred answer first', 'Run each comparison twice with the order swapped and only count consistent wins', 'Stop evaluating', 'Use a longer prompt'], a: 1, w: 'Swapping order cancels position bias.' },
          ],
        },
      },
      {
        id: 'e6l3',
        title: 'Evaluating in production',
        mins: 4,
        html: `
<p>Offline tests tell you whether a change is safe to ship. Production tells you whether it actually works for users.</p>
<h3>Signals to collect</h3>
<table class="tbl"><thead><tr><th>Signal</th><th>Example</th></tr></thead><tbody>
<tr><td>Explicit feedback</td><td>Thumbs up/down, "Was this helpful?"</td></tr>
<tr><td>Implicit behaviour</td><td>User rephrases the same question; asks for an agent; abandons the chat</td></tr>
<tr><td>Outcomes</td><td>Tickets resolved without a human; repeat contacts within 7 days</td></tr>
<tr><td>Operational</td><td>Latency, error rates, token cost per conversation, tool failure rates</td></tr></tbody></table>
<h3>Ship changes carefully</h3>
<ul>
<li><b>Shadow mode:</b> run the new version alongside the old, without showing users, and compare.</li>
<li><b>Gradual rollout or A/B test:</b> send a small share of traffic to the new version and compare outcome metrics.</li>
<li><b>Fast rollback:</b> be able to switch back instantly.</li>
</ul>
<div class="case"><b>Vikram</b>A new prompt scores slightly better offline. In a 10% rollout, "talk to an agent" requests rise from 12% to 17%. Reviewing conversations shows the new prompt refuses too readily on partially covered questions. Vikram rolls back, adds those cases to the test set and tries again.</div>
<div class="apply"><b>Try it at work</b><ol><li>Create a golden set of 50 cases with expected outcomes, including unanswerable and tricky ones.</li><li>Automate the code-checkable assertions and run them on every change.</li><li>Write one narrow LLM-judge rubric and compare its grades with your own on 20 cases.</li></ol></div>
<ul class="key"><li>Collect explicit, implicit, outcome and operational signals.</li><li>Use shadow mode or gradual rollouts, with fast rollback.</li><li>Feed production failures back into the test set.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'What kind of production signal is this?',
          buckets: ['Explicit feedback', 'Implicit behaviour', 'Outcome', 'Operational'],
          items: [
            ['A thumbs-down on an answer', 0, 'The user told you directly.'],
            ['The user asks the same question three different ways', 1, 'Behaviour that suggests the answers didn’t help.'],
            ['Share of chats resolved without a human agent', 2, 'A business outcome.'],
            ['95th percentile response time rises to 9 seconds', 3, 'An operational metric.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'When should the golden test set be run?', o: ['Once before launch, then only after incidents', 'Monthly, on a sample of live conversations', 'On every prompt, model or retrieval change', 'Only when the provider releases a new model'], a: 2, w: 'It catches regressions before users do.' },
      { q: 'What should happen to a failure found in production?', o: ['Patch the prompt and close the ticket', 'Add it to the golden set as a new test case', 'Raise it with the provider as a model bug', 'Add a line to the system prompt about it'], a: 1, w: 'Each bug becomes a test so it cannot quietly return.' },
      { q: 'Position bias in an LLM judge means:', o: ['Preferring the longer of two answers given', 'Scoring answers higher later in a long batch', 'Favouring answers that its own model wrote', 'Favouring an answer for where it appears'], a: 3, w: 'Swap the order to control for it.' },
      { q: 'Shadow mode means:', o: ['Testing the new version offline on the golden test set', 'Sending 10% of real users to the new version first', 'Running a new version on live traffic, unseen by users', 'Running the new version with request logging switched off'], a: 2, w: 'Safe comparison on real traffic.' },
    ],
  },
];
