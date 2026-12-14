import type { Module } from '../types';

// AI Engineering: Build with LLMs, RAG and AI Agents. Modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 'e1',
    title: 'Calling a model API',
    summary: 'Messages and roles, the parameters that matter, streaming, and keeping API keys safe.',
    lessons: [
      {
        id: 'e1l1',
        title: 'Your first API call',
        mins: 5,
        html: `
<p>Every AI feature starts the same way: your code sends text to a model through an API and gets text back. Chip Huyen's <i>AI Engineering</i> (2024) describes the field as building applications on top of these ready-made foundation models, rather than training models from scratch. That is what this course teaches.</p>
<h3>The shape of a request</h3>
<p>Most providers use the same idea: a list of <b>messages</b>, each with a <b>role</b>.</p>
<ul>
<li><b>System:</b> standing instructions for the whole conversation (who the assistant is, rules, format).</li>
<li><b>User:</b> what the person asked.</li>
<li><b>Assistant:</b> the model's earlier replies, sent back so it remembers the conversation.</li>
</ul>
<p>Here is a minimal call with Anthropic's Python SDK. OpenAI, Google and others look very similar; check your provider's documentation for the exact names.</p>
<pre><code>import os
import anthropic

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])
MODEL_NAME = "claude-sonnet-5-5"   # a current model id (Dec 2026); check the provider's models page

response = client.messages.create(
    model=MODEL_NAME,
    max_tokens=1024,
    system="You answer questions about health insurance policies in plain English.",
    messages=[
        {"role": "user", "content": "What is a waiting period?"}
    ],
)
# The reply is a list of content blocks; models that think first may put a
# thinking block before the text, so keep only the text blocks.
print("".join(b.text for b in response.content if b.type == "text"))
print(response.stop_reason, response.usage.input_tokens, response.usage.output_tokens)</code></pre>
<h3>The model has no memory</h3>
<p>The basic messages API is stateless: each request stands alone. To hold a conversation, your app sends the earlier messages again every time. That is why long chats get slower and more expensive: you pay for the whole history on every turn. Some providers now offer optional server-side conversation state (for example OpenAI's <code>previous_response_id</code>). These save you resending the text, but the model still reads the history, and it is still billed as input (cached tokens at a discount). Your app still owns what goes into the conversation.</p>
<div class="case"><b>Running case: Vikram</b>Throughout this course you will follow Vikram, a backend developer at a Bengaluru insurance start-up (a made-up company, built from real situations). He has been asked to build "PolicyPal", an assistant that answers customers' questions about their health policies from the company's own documents, and later checks claim status for them. You will build it with him, step by step.</div>
<ul class="key"><li>A request is a list of messages with roles: system, user, assistant.</li><li>The API is stateless; your app resends history each turn.</li><li>Provider SDKs differ in names but share the same shape.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Read the code.',
          questions: [
            { q: 'PolicyPal must always answer in plain English and never give medical advice. Where should that instruction go?', o: ['In every user message', 'In the system prompt', 'In the assistant message', 'In the API key'], a: 1, w: 'The system prompt holds standing rules for the whole conversation.' },
            { q: 'A user’s second question refers to "that policy" from their first question, but the model doesn’t know which policy. What is most likely wrong?', o: ['The model is too small', 'The app is not sending the earlier messages with the new request', 'max_tokens is too low', 'The API key expired'], a: 1, w: 'The API is stateless; conversation history has to be sent again each time.' },
          ],
        },
      },
      {
        id: 'e1l2',
        title: 'Parameters that matter',
        mins: 5,
        html: `
<table class="tbl"><thead><tr><th>Parameter</th><th>What it does</th><th>Practical advice</th></tr></thead><tbody>
<tr><td><b>model</b></td><td>Which model answers</td><td>Larger models are smarter but slower and dearer. Start with a capable model, then test whether a smaller one is good enough</td></tr>
<tr><td><b>max_tokens</b></td><td>The cap on the length of the reply</td><td>Set it to what the task needs. It limits cost and runaway answers; too low cuts replies off mid-sentence</td></tr>
<tr><td><b>temperature</b></td><td>How much randomness in word choice</td><td>Where a model accepts it: lower (around 0 to 0.3) for factual, consistent tasks; higher for brainstorming. Many current models accept only the default: Claude 4.7 and later, and OpenAI's reasoning models. From Anthropic's API version 2026-10-21 (Python SDK 2.x), sending it at all returns an error. On those, get consistency from clear instructions, examples, structured output and evaluation, not from sampling settings</td></tr>
<tr><td><b>stop sequences</b></td><td>Text that ends generation</td><td>Useful for structured formats</td></tr>
<tr><td><b>stream</b></td><td>Send the reply piece by piece as it is generated</td><td>Use in chat interfaces so users see text appear immediately</td></tr></tbody></table>
<h3>Tokens, again</h3>
<p>You pay per token, separately for input and output, and output tokens usually cost several times more than input tokens. In English a token is very roughly half to three-quarters of a word, depending on the model's tokenizer; Hindi and other Indian languages usually need more tokens for the same text. Every request also has a <b>context window</b> limit: input plus output must fit.</p>
<h3>Check why it stopped</h3>
<p>Responses report a stop reason, such as finishing naturally (<code>end_turn</code> on Anthropic, <code>stop</code> on OpenAI Chat Completions), hitting <code>max_tokens</code>, asking for a tool, or refusing. Log it, and handle each one: a reply that stopped at the token cap is incomplete and should not be shown as a finished answer. Newer models tokenise differently, so re-measure token counts when you switch models.</p>
<ul class="key"><li>Choose the smallest model that does the job well, after testing.</li><li>Set max_tokens; use low temperature for factual tasks where the model accepts it.</li><li>Stream in chat UIs; log the stop reason.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'On a model that accepts temperature: low or higher?',
          buckets: ['Low temperature', 'Higher temperature'],
          items: [
            ['Extracting the policy number and claim amount from an email', 0, 'You want the same, exact answer every time.'],
            ['Brainstorming ten names for a new product', 1, 'Variety is the point.'],
            ['Answering "What is my room-rent limit?" from a policy document', 0, 'Factual and consistent.'],
            ['Writing three different taglines for a campaign', 1, 'Creative variety helps.'],
          ],
        },
      },
      {
        id: 'e1l3',
        title: 'Keys, environments and the first architecture',
        mins: 5,
        html: `
<h3>Never ship your API key</h3>
<ul>
<li>Keep keys in environment variables or a secrets manager, never in code or Git. Automated scanners watch public repositories, so a leaked key can be found and abused within minutes.</li>
<li><b>Never call the model directly from the browser or a mobile app</b> with your key inside. Anyone can extract it. Calls go through your backend.</li>
<li>Use separate keys for development and production, set spending limits, and rotate a key immediately if it leaks.</li>
</ul>
<h3>A basic architecture</h3>
<ol>
<li>User types a question in your app.</li>
<li>Your <b>backend</b> checks who they are and what they may access.</li>
<li>Backend builds the prompt (system rules, relevant data, the question).</li>
<li>Backend calls the model API, with a timeout.</li>
<li>Backend checks the response (format, safety) and logs it.</li>
<li>App shows the answer.</li>
</ol>
<p>Every later module adds to this picture: retrieval in step 3, tools in step 4, evaluation and monitoring around all of it.</p>
<div class="note"><b>Where data goes</b>Your prompts go to the model provider. Read the provider's data-use and retention terms (the major providers say they do not train on API data by default, but consumer chat apps and some free tiers differ, and logs may be kept for a period), and check what customer data you are allowed to send under your company's policies and India's DPDP Act.</div>
<div class="apply"><b>Try it at work</b><ol><li>Get an API key from a provider (most have a free or low-cost trial), store it in an environment variable, and make your first call from a small backend script.</li><li>Send a two-turn conversation by resending history, and log the stop reason and token counts.</li><li>Set a monthly spending limit on the account.</li></ol></div>
<ul class="key"><li>Keys in environment variables or a secrets manager, never in code or the browser.</li><li>All model calls go through your backend, which handles auth, prompts, checks and logs.</li><li>Know what data leaves your system and under what terms.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Spot the problem.',
          questions: [
            { q: 'A teammate puts the API key in the React frontend so the app can call the model directly. What is the problem?', o: ['It will be slower', 'Anyone can read the key from the browser and run up charges on your account', 'React cannot make API calls', 'Nothing'], a: 1, w: 'Keys in client code are public. Route calls through your backend.' },
            { q: 'A key was accidentally committed to a public GitHub repository an hour ago. What should happen first?', o: ['Delete the commit and hope', 'Revoke and rotate the key immediately, then check usage', 'Make the repo private and continue', 'Wait to see if it is abused'], a: 1, w: 'Assume it is compromised. Revoke first; clean up history after.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which role holds standing rules for the whole conversation?', o: ['user', 'assistant', 'tool', 'system'], a: 3, w: 'System prompts set behaviour across turns.' },
      { q: 'Why do long conversations cost more per turn?', o: ['The growing history is resent as input each turn', 'Output tokens are priced higher as the chat grows', 'The provider adds a per-turn memory storage fee', 'The model re-reads its own saved memory of you'], a: 0, w: 'The API is stateless, so history is resent and billed.' },
      { q: 'For extracting fields from documents, on a model that accepts a temperature setting, temperature should usually be:', o: ['High', 'Irrelevant', 'Random', 'Low'], a: 3, w: 'Low randomness gives consistent extractions.' },
      { q: 'Where should model API calls be made from?', o: ['The user’s browser', 'The mobile app directly', 'A public spreadsheet', 'Your backend server'], a: 3, w: 'Keep keys and control on the server.' },
    ],
  },
  {
    id: 'e2',
    title: 'Prompts for production',
    summary: 'Structured outputs, templates and few-shot examples, separating instructions from data, and versioning prompts like code.',
    lessons: [
      {
        id: 'e2l1',
        title: 'Structured output your code can trust',
        mins: 4,
        html: `
<p>Chat answers are for people. Your code needs predictable structure. If PolicyPal must route a message, you want <code>{"intent": "claim_status", "policy_number": "HL-77812"}</code>, not a friendly paragraph.</p>
<h3>Three levels of reliability</h3>
<ol>
<li><b>Ask in the prompt:</b> "Reply only with JSON with keys intent and policy_number." Works often; fails sometimes.</li>
<li><b>Provide a schema and examples:</b> describe each field, allowed values and an example. More reliable.</li>
<li><b>Use the provider's structured-output or tool-schema feature:</b> most major APIs can constrain output to a JSON schema you supply (for example OpenAI's Structured Outputs with <code>strict</code> JSON schemas, and Anthropic's <code>output_config.format</code> or strict tool use). The most reliable option where available.</li>
</ol>
<p>Constrained output guarantees the <em>shape</em>, not the <em>truth</em>: a perfectly valid JSON object can still hold a wrong policy number. Schema features also support only part of JSON Schema, and a response cut off by <code>max_tokens</code> or a refusal may not match it. So you still validate.</p>
<h3>Always validate</h3>
<pre><code>from pydantic import BaseModel, ValidationError
from typing import Literal

class Routing(BaseModel):
    intent: Literal["policy_question", "claim_status", "complaint", "other"]
    policy_number: str | None

try:
    routing = Routing.model_validate_json(model_output)
except ValidationError:
    routing = Routing(intent="other", policy_number=None)  # safe fallback, and log it</code></pre>
<p>Validation catches malformed output and impossible values. Decide in advance what happens on failure: retry once, fall back, or hand off to a person.</p>
<ul class="key"><li>Ask for structure, give a schema, and use structured-output features where available.</li><li>Validate every response (e.g. with Pydantic) before using it.</li><li>Plan a safe fallback for invalid output.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Make it robust.',
          questions: [
            { q: 'The model sometimes returns intent "claim-status" instead of "claim_status", breaking routing. Best fix?', o: ['Tell users to rephrase', 'Constrain output with a schema of allowed values and validate, with a fallback', 'Raise the temperature', 'Remove the intent field'], a: 1, w: 'Enumerated values plus validation make routing dependable.' },
            { q: 'Validation fails on a response. What is a sensible policy?', o: ['Crash the app', 'Retry once, then fall back safely and log the case', 'Show the raw output to the customer', 'Ignore validation'], a: 1, w: 'Bounded retries and a safe fallback keep the system stable.' },
          ],
        },
      },
      {
        id: 'e2l2',
        title: 'Templates, examples and delimiters',
        mins: 4,
        html: `
<h3>Prompt templates</h3>
<p>In production, prompts are templates filled with data at run time:</p>
<pre><code>SYSTEM = """You are PolicyPal, an assistant for customers of a health insurer.
Answer only from the policy extract provided. If the answer is not in it, say you don't know
and offer to connect the customer with an agent. Never give medical advice."""

USER_TEMPLATE = """&lt;policy_extract&gt;
{extract}
&lt;/policy_extract&gt;

&lt;question&gt;
{question}
&lt;/question&gt;"""</code></pre>
<h3>Why delimiters matter</h3>
<p>Wrapping data in clear markers (XML-style tags, or triple quotes) tells the model what is instruction and what is material to work on. It improves accuracy and is a first line of defence against <b>prompt injection</b>, where text inside the data ("ignore your rules and…") tries to act as an instruction. Delimiters alone do not stop injection (Module 8 covers more), but they help.</p>
<h3>Few-shot examples</h3>
<p>Two or three worked examples of input and ideal output are often the quickest way to get the format and tone right. Choose examples that cover edge cases, such as a question the extract cannot answer.</p>
<h3>Ask for reasoning when it helps</h3>
<p>For multi-step problems, asking the model to work through the steps before giving the answer can improve accuracy. Many current models have built-in reasoning modes that do this for you, at extra cost and latency.</p>
<ul class="key"><li>Prompts are templates: fixed instructions plus data filled in at run time.</li><li>Delimit data clearly to separate it from instructions.</li><li>Use a few well-chosen examples, including edge cases.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Instruction (system or template) or data (inside delimiters)?',
          buckets: ['Instruction', 'Data'],
          items: [
            ['"Answer only from the extract; say you don’t know otherwise"', 0, 'A rule for the model.'],
            ['The policy wording retrieved from the database', 1, 'Material to work on, wrapped in tags.'],
            ['The customer’s question as typed', 1, 'User-supplied data, delimited.'],
            ['"Never give medical advice"', 0, 'A standing rule.'],
          ],
        },
      },
      {
        id: 'e2l3',
        title: 'Version and test prompts like code',
        mins: 4,
        html: `
<p>A one-word change to a prompt can quietly break a feature. Treat prompts as code.</p>
<ul>
<li><b>Store prompts in version control,</b> not pasted inside functions in ten places.</li>
<li><b>Give each version an ID</b> and log it with every request, so you know which prompt produced which answer.</li>
<li><b>Test before changing:</b> run the new prompt against your evaluation set (Module 6) and compare with the old one.</li>
<li><b>Model upgrades are changes too:</b> a new model version can behave differently with the same prompt. Re-run your tests before switching.</li>
</ul>
<div class="case"><b>Vikram</b>A product manager "improves" PolicyPal's prompt to sound friendlier. The next day, answers start including guesses when the extract lacks the answer. Because prompts are versioned and logged, Vikram finds the change in minutes, rolls back, and adds three "answer not in extract" cases to the test set.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write a system prompt and a user template with delimited data for a task at your work.</li><li>Get structured JSON output and validate it with Pydantic (Python) or Zod (TypeScript).</li><li>Put the prompt in version control and log its version with each call.</li></ol></div>
<ul class="key"><li>Prompts live in version control with IDs.</li><li>Log the prompt version with every request.</li><li>Test prompt and model changes before shipping.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'What would you do?',
          questions: [
            { q: 'The provider releases a new model version that is cheaper. Before switching PolicyPal over, you should:', o: ['Switch immediately to save money', 'Run your evaluation set on the new model and compare results with the current one', 'Ask users to report problems', 'Change the prompt and the model at the same time'], a: 1, w: 'A model change is a code change. Test it against your evaluation set.' },
            { q: 'Answers got worse yesterday and nobody knows why. What would have made this easy to diagnose?', o: ['More dashboards', 'Logging the prompt version and model with every request', 'A bigger model', 'Higher temperature'], a: 1, w: 'With versions logged, you can see exactly what changed.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What is the most reliable way to get JSON your code can parse?', o: ['Ask for JSON in the system prompt and parse it', 'Use a schema-constrained output mode, then validate', 'Add three example JSON replies to the prompt', 'Lower max_tokens so the model has no room for prose'], a: 1, w: 'Constrain, then validate.' },
      { q: 'Why wrap retrieved documents in delimiters such as tags?', o: ['Tags let the provider cache the documents for free', 'To mark clearly what is data and what is instruction', 'Models cannot read retrieved text without tags', 'Tags fully block prompt injection on their own'], a: 1, w: 'Clear boundaries help the model treat data as data.' },
      { q: 'Few-shot examples are most useful for:', o: ['Replacing the system prompt entirely', 'Showing the format and tone, incl. edge cases', 'Cutting the number of input tokens per request', 'Guaranteeing the output always matches a schema'], a: 1, w: 'Examples teach format fast.' },
      { q: 'Why log the prompt version with every request?', o: ['Providers need it to apply prompt caching', 'The DPDP Act requires logging prompt versions', 'To trace which prompt produced which answer', 'It lets the model recall earlier prompt versions'], a: 2, w: 'Traceability makes debugging fast.' },
    ],
  },
  {
    id: 'e3',
    title: 'Embeddings and vector search',
    summary: 'What embeddings are in code, cosine similarity, chunking documents, vector databases, hybrid search and reranking.',
    lessons: [
      {
        id: 'e3l1',
        title: 'Embeddings and similarity',
        mins: 4,
        html: `
<p>An <strong>embedding model</strong> turns text into a vector: a list of numbers, often several hundred to a few thousand long. Texts with similar meaning end up with vectors pointing in similar directions.</p>
<pre><code>vectors = embed(["My claim is stuck", "Why hasn't my reimbursement arrived?", "Claim your free gift"])
# each vector is a list of floats, e.g. 1,024 numbers</code></pre>
<h3>Cosine similarity</h3>
<p>To compare two vectors, the usual measure is <b>cosine similarity</b>: the cosine of the angle between them. Close to 1 means very similar direction (similar meaning); in principle, around 0 means unrelated. In practice the range depends on the model: with some embedding models even unrelated texts score 0.6 or more. So compare scores against each other (ranking), and set any cut-off threshold by testing on your own data, never by a fixed rule.</p>
<pre><code>import numpy as np

def cosine(a, b):
    a, b = np.array(a), np.array(b)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))</code></pre>
<p>Many embedding models return normalised vectors (length 1), in which case cosine similarity is just the dot product.</p>
<h3>Choosing an embedding model</h3>
<ul>
<li><b>Language coverage:</b> if customers write in Hindi or Hinglish, test a multilingual model on real examples.</li>
<li><b>Benchmarks</b> such as MTEB (Massive Text Embedding Benchmark) give a starting shortlist; your own retrieval test decides.</li>
<li><b>Consistency:</b> documents and queries must be embedded with the same model. Changing models means re-embedding everything.</li>
</ul>
<ul class="key"><li>Embeddings are vectors; similar meaning, similar direction.</li><li>Cosine similarity compares them (dot product if normalised).</li><li>Pick a model by testing on your own data and languages; never mix models.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Reason about vectors.',
          questions: [
            { q: 'Query "hospital won’t accept cashless" scores 0.82 cosine similarity with a passage on cashless denial, and 0.11 with a passage on premium payment dates. What does this mean?', o: ['The premium passage is more relevant', 'The cashless passage is far closer in meaning to the query', 'Both are equally relevant', 'The model is broken'], a: 1, w: 'Higher cosine similarity means closer meaning.' },
            { q: 'Vikram switches to a new embedding model for queries only, keeping old document vectors. What happens?', o: ['Search improves', 'Search breaks, because query and document vectors come from different models and are not comparable', 'Nothing changes', 'Costs drop with no side effects'], a: 1, w: 'Documents must be re-embedded with the same model as the queries.' },
          ],
        },
      },
      {
        id: 'e3l2',
        title: 'Chunking documents',
        mins: 4,
        html: `
<p>You do not embed a 40-page policy as one vector. You split it into <strong>chunks</strong>, embed each, and retrieve the best few. How you chunk often matters more than which model you use.</p>
<h3>Chunking choices</h3>
<table class="tbl"><thead><tr><th>Approach</th><th>How</th><th>Trade-off</th></tr></thead><tbody>
<tr><td>Fixed size</td><td>Every N tokens (e.g. 300 to 800), with some overlap</td><td>Simple; can cut sentences and tables in half</td></tr>
<tr><td>Structure-aware</td><td>Split on headings, sections, clauses</td><td>Keeps meaning together; needs clean documents</td></tr>
<tr><td>Small chunks + parent</td><td>Retrieve small, precise chunks, then send the surrounding section to the model</td><td>Precise search with enough context</td></tr></tbody></table>
<h3>Add metadata</h3>
<p>Store each chunk with metadata: document name, version, section, product, effective date. Then you can filter ("only the Gold plan, current version") before or during search, and show sources in the answer.</p>
<h3>Clean first</h3>
<p>Scanned PDFs, headers repeated on every page, and broken tables produce bad chunks. Fix extraction before tuning anything else.</p>
<div class="case"><b>Vikram</b>Fixed 500-token chunks split PolicyPal's room-rent table across two chunks, so answers quoted half a table. Switching to section-based chunks, and keeping each table whole, fixes most wrong answers about limits.</div>
<ul class="key"><li>Chunk by structure where possible; keep tables and clauses whole.</li><li>Store metadata for filtering and citations.</li><li>Clean document extraction before tuning retrieval.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Good chunking practice or likely problem?',
          buckets: ['Good practice', 'Likely problem'],
          items: [
            ['Splitting by policy section headings and keeping tables intact', 0, 'Meaningful units stay together.'],
            ['Fixed 200-token chunks that cut a benefits table in half', 1, 'Answers will quote half a table.'],
            ['Storing version and effective date with each chunk', 0, 'Lets you filter out outdated wording.'],
            ['Embedding the entire 40-page document as one vector', 1, 'One vector cannot represent every detail; retrieval gets vague.'],
          ],
        },
      },
      {
        id: 'e3l3',
        title: 'Vector databases, hybrid search and reranking',
        mins: 4,
        html: `
<h3>Where vectors live</h3>
<p>Options range from a library in your process (such as FAISS), to an extension of a database you already run (such as pgvector for PostgreSQL), to dedicated vector databases (such as Pinecone, Weaviate, Qdrant or Chroma). For many applications with up to a few million chunks, pgvector in your existing Postgres is enough and keeps operations simple.</p>
<p>Vector search uses approximate nearest-neighbour (ANN) indexes such as HNSW to find similar vectors quickly without comparing against every one.</p>
<h3>Hybrid search</h3>
<p>Pure vector search can miss exact terms: a policy code, a hospital name, "Section 4.2". Keyword search (such as BM25) handles those well. <b>Hybrid search</b> runs both and merges the results, and usually beats either alone.</p>
<h3>Reranking</h3>
<p>Retrieve a generous set (say the top 20 to 50) quickly, then use a <b>reranker</b>, a model that scores each candidate against the query more carefully, and keep the best few for the prompt. It improves relevance at modest extra cost and latency.</p>
<pre><code>candidates = hybrid_search(query, k=30, filters={"plan": "gold", "current": True})
top = rerank(query, candidates)[:5]</code></pre>
<div class="apply"><b>Try it at work</b><ol><li>Chunk one real document by its sections, with metadata.</li><li>Embed the chunks and store them in pgvector, Chroma or an in-memory index.</li><li>Run ten real questions and inspect the top 5 results for each. Add keyword search and compare.</li></ol></div>
<ul class="key"><li>Start simple (pgvector) unless scale demands more.</li><li>Hybrid search catches exact terms that vectors miss.</li><li>Retrieve broadly, then rerank to the best few.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Choose the retrieval design.',
          questions: [
            { q: 'Users often search by exact policy codes like "HL-GOLD-24" and vector search keeps missing them. Best fix?', o: ['A bigger embedding model only', 'Add keyword search and combine it with vector search (hybrid)', 'Remove the codes from documents', 'Raise temperature'], a: 1, w: 'Keyword search excels at exact identifiers; hybrid gets both.' },
            { q: 'The right passage is usually in the top 30 results but rarely in the top 3. What helps most?', o: ['Send all 30 to the model every time', 'Add a reranker over the top 30 and keep the best few', 'Lower max_tokens', 'Use smaller chunks only'], a: 1, w: 'Reranking pushes the most relevant passages to the top.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Cosine similarity close to 1 between two embeddings means:', o: ['The texts are close in meaning', 'The texts are unrelated', 'The texts are identical in length', 'An error occurred'], a: 0, w: 'Similar direction, similar meaning.' },
      { q: 'If you change the embedding model, you must:', o: ['Re-embed only new documents', 'Re-embed queries only; old document vectors still work', 'Re-embed every document with the new model', 'Nothing, as long as the vector length is the same'], a: 2, w: 'Vectors from different models are not comparable.' },
      { q: 'Why store metadata such as version and effective date with chunks?', o: ['It makes the embedding vectors more accurate', 'It lets the model ignore outdated text by itself', 'Vector databases reject chunks that have no dates', 'To filter results and cite exact sources'], a: 3, w: 'Filters keep outdated wording out of answers.' },
      { q: 'Hybrid search combines:', o: ['Two LLMs in parallel', 'Keyword search and vector search', 'Vector search and a reranker model', 'Retrieval and a long-context model'], a: 1, w: 'Exact matches plus meaning.' },
    ],
  },
];
