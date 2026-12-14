import type { Module } from '../types';

// AI for Professionals, modules 1 to 3: the ideas, how chat AI works, prompting.
export const PART1: Module[] = [
  {
    id: 'a1',
    title: 'AI in plain words',
    summary: 'AI, machine learning, deep learning and generative AI: what each one is and where it shows up at work.',
    lessons: [
      {
        id: 'a1l1',
        title: 'The four words everyone mixes up',
        mins: 5,
        html: `
<p>Every week someone in a meeting says "we should use AI for this". Half the room nods, and nobody checks whether they mean the same thing. This lesson gives you four words, and the order they fit in, so you can follow any AI conversation and ask the right question back.</p>
<h3>Four circles, one inside the other</h3>
<table class="tbl"><thead><tr><th>Term</th><th>Plain meaning</th><th>Everyday example</th></tr></thead><tbody>
<tr><td><b>Artificial intelligence (AI)</b></td><td>Any computer system that does a task we would normally say needs human thinking</td><td>A chess program, a spam filter, a chatbot</td></tr>
<tr><td><b>Machine learning (ML)</b></td><td>AI that learns patterns from examples, instead of following rules a person wrote by hand</td><td>A bank model that learns which transactions look like fraud from millions of past ones</td></tr>
<tr><td><b>Deep learning</b></td><td>Machine learning that uses large, many-layered neural networks. It made speech, image and language tasks work well</td><td>Face unlock on your phone, voice typing</td></tr>
<tr><td><b>Generative AI (GenAI)</b></td><td>Deep learning models that create new content: text, images, audio, video or code</td><td>ChatGPT, Gemini, Claude, Copilot, image generators</td></tr></tbody></table>
<p>Each circle sits inside the one before it. Today’s generative AI is built on deep learning, all deep learning is machine learning, and all machine learning is AI. The reverse is not true: plenty of AI is not generative.</p>
<h3>Rules versus learning</h3>
<p>Older software followed rules a programmer wrote: "if the amount is over ₹1 lakh and the card was used abroad, flag it". Machine learning flips this. You give the system thousands of past examples, each marked fraud or not fraud, and it works out the pattern itself. That is why ML can catch patterns no one thought to write down. It is also why it can quietly copy the mistakes and biases in its examples (Module 7 comes back to this).</p>
<div class="note"><b>The question to ask</b>When someone says "AI", ask: "Is it following rules, predicting something, or generating something?" The answer tells you how it can fail and how to test it.</div>
<div class="case"><b>Running case: Kavya</b>Throughout this course you will follow Kavya, who leads a 12-person customer operations team at a mid-size insurance company in Pune (a made-up company, based on real situations). Her CEO has announced "AI in every team by March". Kavya uses ChatGPT for the odd email but cannot tell a model from an agent. By the end of the course she will have a working AI plan for her team. So will you.</div>
<ul class="key"><li>AI ⊃ machine learning ⊃ deep learning ⊃ generative AI.</li><li>Machine learning learns from examples instead of hand-written rules.</li><li>Ask "rules, prediction or generation?" whenever someone says AI.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'What kind of system is each one? Pick the most specific term that fits.',
          buckets: ['Rule-based software', 'Machine learning (predicts)', 'Generative AI (creates)'],
          items: [
            ['An expense tool that rejects any claim above ₹5,000 without a receipt', 0, 'A person wrote that rule. Nothing is learned.'],
            ['A model that scores each loan application by how likely it is to default', 1, 'It learned from past loans and predicts a number.'],
            ['A tool that drafts a reply to a customer complaint', 2, 'It creates new text, so it is generative AI.'],
            ['Email that learns which messages you mark as spam', 1, 'It learns from your examples and predicts spam or not.'],
            ['A tool that turns a meeting recording into written minutes', 2, 'It produces new text from the recording.'],
            ['A payroll system that deducts 12% of basic pay and DA for provident fund', 0, 'A fixed formula set by a person.'],
          ],
        },
      },
      {
        id: 'a1l2',
        title: 'Predictive AI and generative AI',
        mins: 5,
        html: `
<p>Inside machine learning there are two big families, and they fail in very different ways. Knowing which one you are looking at is the most useful AI skill a non-engineer can have.</p>
<table class="tbl"><thead><tr><th></th><th>Predictive AI</th><th>Generative AI</th></tr></thead><tbody>
<tr><td><b>Output</b></td><td>A label, a score or a number</td><td>New content: text, images, code, audio</td></tr>
<tr><td><b>Example question</b></td><td>"Will this customer cancel next month?"</td><td>"Write a renewal reminder for this customer."</td></tr>
<tr><td><b>Learns from</b></td><td>Your organisation's past records, each with a known outcome</td><td>Huge amounts of public text and media, before you ever use it</td></tr>
<tr><td><b>Typical failure</b></td><td>Confidently wrong predictions about people, often hard to notice</td><td>Fluent, believable content that is partly made up</td></tr>
<tr><td><b>How to check it</b></td><td>Compare its predictions with what actually happened, on data it has not seen</td><td>Read and verify the output before using it</td></tr></tbody></table>
<h3>Why the difference matters</h3>
<p>Princeton researchers Arvind Narayanan and Sayash Kapoor make a sharp point in their book <i>AI Snake Oil</i> (2024): generative AI is a real, useful technology that is over-hyped, while many predictive AI products, especially ones that claim to predict human behaviour such as job performance or crime, do not work nearly as well as their sellers claim. Predicting the future of a person is hard, and the errors fall on real people.</p>
<p>So treat the two differently. With generative AI, the risk sits in front of you: you can read the draft and fix it. With predictive AI, the risk is hidden in a score, so you must ask how it was tested.</p>
<div class="note"><b>Most workplace "AI" today is generative</b>When your company buys Microsoft 365 Copilot, Gemini in Google Workspace or ChatGPT Enterprise, it is buying generative AI. Fraud scores, demand forecasts and lead scoring are predictive AI, and they have been around far longer.</div>
<div class="case"><b>Kavya</b>A vendor pitches Kavya two tools in one week. One "predicts which claims are fraudulent". The other "drafts replies to customer emails". She now knows the first needs proof of tested accuracy on data like hers, and the second needs a person to check every draft until it earns trust.</div>
<ul class="key"><li>Predictive AI outputs a score or label. Generative AI outputs content.</li><li>Predictive errors hide inside numbers; generative errors hide inside fluent text.</li><li>Be most sceptical of tools that claim to predict what people will do.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Predictive or generative, and what would you check?',
          questions: [
            { q: 'An HR tool claims it can predict which job applicants will become top performers from a 2-minute video. What is your first question?', o: ['Which language model does it use?', 'How was the prediction tested against how hired people actually performed, and on whom?', 'Can it also write the job description?', 'How fast does it process videos?'], a: 1, w: 'It is predictive AI about human behaviour. Ask for evidence that the predictions came true on people like yours.' },
            { q: 'Your team uses an AI tool to draft policy summaries for customers. Which check matters most?', o: ['A person verifies each summary against the actual policy before it goes out', 'The tool’s accuracy on a public benchmark', 'How many words it writes per second', 'Whether the summaries sound friendly'], a: 0, w: 'Generative output can be fluent and wrong. A human check against the source catches it.' },
          ],
        },
      },
      {
        id: 'a1l3',
        title: 'Where AI already sits in your workday',
        mins: 5,
        html: `
<p>You probably used AI a dozen times before lunch today without calling it AI. Seeing where it already works helps you judge where it can help next, and where the hype outruns it.</p>
<h3>AI you already use</h3>
<ul>
<li><b>Email:</b> spam filtering (predictive), suggested replies and "help me write" (generative).</li>
<li><b>Phone:</b> face unlock, voice typing, photo search by "beach" or "receipt" (deep learning).</li>
<li><b>Maps:</b> arrival-time estimates and traffic predictions (predictive).</li>
<li><b>Payments:</b> UPI and card fraud checks running in the background (predictive).</li>
<li><b>Meetings:</b> live captions, transcripts and auto-generated summaries (generative).</li>
<li><b>Office tools:</b> Copilot in Microsoft 365, Gemini in Google Workspace (generative, often connected to your files).</li>
</ul>
<h3>Three kinds of AI help at work</h3>
<table class="tbl"><thead><tr><th>Kind</th><th>What it does</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Assistant</b></td><td>Answers when you ask, one request at a time</td><td>Asking a chatbot to tighten an email</td></tr>
<tr><td><b>Built-in feature</b></td><td>AI inside a tool you already use</td><td>A CRM that summarises a customer's history</td></tr>
<tr><td><b>Agent</b></td><td>Takes a goal and works through several steps, using tools, with some independence</td><td>"Collect this week's open complaints, group them by cause and draft a report" (Module 5)</td></tr></tbody></table>
<p>Most professionals today are at the first level. The fastest gains usually come from using the first two levels well, long before anyone needs an agent.</p>
<div class="note"><b>Built-in AI sees what you can see</b>Assistants built into office suites, such as Copilot in Microsoft 365, work with the files, emails and chats your account can open. If a salary sheet is shared with "everyone in the company", the assistant can surface it to anyone who asks. Tidy up sharing permissions before switching these tools on.</div>
<div class="apply"><b>Try it at work</b><ol><li>For one week, note every time a tool you use does something smart. Label each: rules, prediction or generation.</li><li>For each, write what would happen if it were wrong.</li><li>Pick one predictive tool your company uses and find out how it was tested.</li></ol></div>
<ul class="key"><li>AI is already in email, phones, maps, payments and meetings.</li><li>Three levels of help: assistant, built-in feature, agent.</li><li>Most value today comes from using assistants and built-in features well.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which kind of AI help is each one?',
          buckets: ['Assistant', 'Built-in feature', 'Agent'],
          items: [
            ['You ask a chatbot to turn your notes into a polite email', 0, 'You ask, it answers, one request at a time.'],
            ['Your CRM shows an AI summary of each customer’s last ten calls', 1, 'AI inside a tool you already use.'],
            ['An AI is told "find every open complaint older than 30 days, check each claim’s status and draft a list of who to call", and works through it step by step', 2, 'It takes a goal and works through several steps using tools.'],
            ['Your spreadsheet suggests a formula as you type', 1, 'A built-in feature of the spreadsheet.'],
            ['You ask a chatbot to explain a clause in plain English', 0, 'A single question and answer.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which statement is true?', o: ['All AI today is generative AI', 'Today’s generative AI is a kind of machine learning', 'Machine learning means following rules a person wrote', 'Deep learning came before machine learning'], a: 1, w: 'Generative AI sits inside deep learning, which sits inside machine learning.' },
      { q: 'A model that estimates how likely a customer is to stop paying their premium is:', o: ['Generative AI', 'Predictive AI', 'Rule-based software', 'An AI agent'], a: 1, w: 'It outputs a probability about the future, so it is predictive.' },
      { q: 'What is the main way machine learning differs from traditional software?', o: ['It runs faster because it uses special chips', 'It learns patterns from examples instead of hand-written rules', 'It gives the same answer every time, so it is never wrong', 'It only works on images, audio and other unstructured data, not tables'], a: 1, w: 'Learning from examples is the defining idea, and also why it can copy biases in the data.' },
      { q: 'A colleague says "the AI will decide which customers get a callback". What is the most useful first question?', o: ['Is it cloud-based, and which country is the data stored in?', 'Rules, prediction or generation, and how was it tested?', 'Which vendor built it, and how many other companies use it?', 'Does it have a chat interface the callback team can use?'], a: 1, w: 'Knowing the kind of system tells you how it fails and how to check it.' },
    ],
  },
  {
    id: 'a2',
    title: 'How ChatGPT-style tools work',
    summary: 'Large language models, tokens, context windows, hallucinations, multimodal and open versus closed models.',
    lessons: [
      {
        id: 'a2l1',
        title: 'Large language models: very good next-word guessers',
        mins: 5,
        html: `
<p>ChatGPT, Gemini, Claude, Copilot and Llama are all built on <strong>large language models (LLMs)</strong>. You do not need the maths. You need one idea, because it explains both why they are so useful and why they get things wrong.</p>
<h3>The one idea</h3>
<p>An LLM is trained to predict the next piece of text. Shown "The capital of France is", it predicts "Paris" because that is what most often follows in the text it learned from. Repeat that prediction thousands of times, one piece after another, and you get an essay, an email or a block of code.</p>
<h3>How a model is made, in three steps</h3>
<ol>
<li><b>Pre-training:</b> the model reads an enormous amount of text (books, websites, code) and learns to predict the next word. This takes weeks to months and huge computing power. The result knows a lot about language and the world, but is not yet a helpful assistant.</li>
<li><b>Fine-tuning and feedback:</b> people write example conversations and rate answers, and the model is trained to be helpful, follow instructions and refuse harmful requests. One well-known method is called reinforcement learning from human feedback (RLHF).</li>
<li><b>Release:</b> you use it through a chat app or, if you are a developer, through an API.</li>
</ol>
<p>The "transformer", a design published by Google researchers in 2017 in a paper called "Attention Is All You Need", is what made this work at scale. The T in GPT stands for transformer.</p>
<h3>What follows from "next-word guessing"</h3>
<ul>
<li>It is excellent at language: drafting, rewriting, summarising, translating, explaining.</li>
<li>It does not look facts up by default. It produces what sounds right, which is usually right for common facts and often wrong for rare or recent ones.</li>
<li>It has a <b>knowledge cutoff</b>: the date its training text ends. Unless the tool searches the web or reads your documents, it does not know what happened after that.</li>
<li>Ask the same thing twice and you may get different answers, because there is some randomness in which word it picks.</li>
</ul>
<div class="note"><b>Reasoning models</b>Newer models can "think" before answering: they work through a problem step by step in a hidden scratchpad. This helps with maths, planning and tricky logic. It costs more time and money, so many tools let you switch it on only when you need it.</div>
<ul class="key"><li>An LLM predicts the next piece of text, over and over.</li><li>It sounds right by design; being right needs checking or grounding.</li><li>Know the tool’s knowledge cutoff and whether it can search.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Apply the "next-word guesser" idea.',
          questions: [
            { q: 'You ask a chatbot with no web search about a regulation announced last month. It gives a confident answer. What is most likely?', o: ['It is correct, because it sounds confident', 'It may be out of date or made up, because the event is probably after its knowledge cutoff', 'It searched the regulator’s website', 'It will always refuse such questions'], a: 1, w: 'Without search or your documents, the model only knows what was in its training text.' },
            { q: 'You ask the same question twice and get two differently worded answers. Why?', o: ['The tool is broken', 'There is some randomness in which words it picks each time', 'Someone edited the answer', 'The second answer is always better'], a: 1, w: 'Generation involves some randomness, so wording varies between runs.' },
          ],
        },
      },
      {
        id: 'a2l2',
        title: 'Tokens, context windows and hallucinations',
        mins: 5,
        html: `
<p>Three terms explain most of the everyday surprises people hit with AI tools: why long documents get "forgotten", why some languages cost more, and why the tool invented a source that does not exist.</p>
<h3>Tokens</h3>
<p>Models do not read words; they read <strong>tokens</strong>, small chunks of text. In English a token is roughly three-quarters of a word, so 1,000 words is about 1,300 tokens. Hindi, Marathi, Tamil and other Indian languages often take more tokens for the same meaning. Tokens matter because AI pricing for businesses is per token, and limits are set in tokens.</p>
<h3>Context window</h3>
<p>The <strong>context window</strong> is how much text the model can consider at once: your instructions, any documents you pasted, the conversation so far and its own reply. Current models range from tens of thousands of tokens to a million or more. Even within the window, models tend to pay less attention to details buried in the middle of a very long input. When a long chat goes past the limit, older parts drop out or get summarised, which is why a tool can "forget" what you said at the start.</p>
<h3>Hallucinations</h3>
<p>A <strong>hallucination</strong> is when the model states something false with full confidence: a made-up statistic, a court case that never happened, a book chapter that does not exist. It is not lying; it is producing plausible text, and plausible is not the same as true.</p>
<table class="tbl"><thead><tr><th>Hallucination risk is higher when…</th><th>Lower when…</th></tr></thead><tbody>
<tr><td>You ask for specific facts, numbers, names, quotes or citations</td><td>You ask it to rewrite, summarise or reorganise text you supplied</td></tr>
<tr><td>The topic is niche, local or recent</td><td>The topic is common and well documented</td></tr>
<tr><td>You ask leading questions ("why is X true?")</td><td>You give it the source and ask it to answer only from that</td></tr></tbody></table>
<div class="note"><b>The professional rule</b>Never send an AI-produced fact, figure, name or citation to anyone without checking it against a real source. Lawyers in several countries have been fined for submitting AI-invented case law to courts.</div>
<div class="case"><b>Kavya</b>A team member asks the AI for "the IRDAI rule on claim settlement time" and gets a confident answer with a circular number. Kavya's rule: AI can help draft, but any regulation, number or deadline gets checked on the regulator's own website before it reaches a customer.</div>
<ul class="key"><li>Tokens are chunks of text; about ¾ of an English word each.</li><li>The context window is the model’s working memory for one conversation.</li><li>Hallucinations are plausible but false. Verify every fact before it leaves your desk.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'How risky is each request for hallucination?',
          buckets: ['Lower risk', 'Higher risk: verify'],
          items: [
            ['"Shorten this email I wrote to 80 words"', 0, 'It is working on text you supplied.'],
            ['"Give me five statistics on insurance fraud in India with sources"', 1, 'Specific numbers and sources are where models invent things.'],
            ['"Turn these meeting notes into a list of action items"', 0, 'It reorganises your own content. Still skim it.'],
            ['"What did the Supreme Court decide in the case about this exact clause?"', 1, 'Specific legal facts are a classic hallucination trap.'],
            ['"Rewrite this paragraph in simpler English"', 0, 'Rewriting supplied text is a strength.'],
            ['"Who is the current head of compliance at our competitor?"', 1, 'Recent, niche facts about people are often wrong or out of date.'],
          ],
        },
      },
      {
        id: 'a2l3',
        title: 'Multimodal AI, and open versus closed models',
        mins: 5,
        html: `
<h3>Multimodal: more than text</h3>
<p>A <strong>multimodal</strong> model works with more than one kind of input or output: text, images, audio, video. In practice this means you can:</p>
<ul>
<li>Photograph a whiteboard and get typed notes.</li>
<li>Upload a chart and ask what it shows.</li>
<li>Speak to the tool and hear it reply, in many languages.</li>
<li>Generate an image or a short video from a description.</li>
</ul>
<p>The same caution applies: a model can misread a number in a blurry photo or describe a chart wrongly. Check what matters.</p>
<h3>Open versus closed models</h3>
<table class="tbl"><thead><tr><th></th><th>Closed models</th><th>Open-weight models</th></tr></thead><tbody>
<tr><td><b>Examples</b></td><td>OpenAI's flagship GPT models, Google's Gemini, Anthropic's Claude</td><td>Meta's Llama, DeepSeek, Alibaba's Qwen, Google's Gemma, Mistral's open models, OpenAI's gpt-oss</td></tr>
<tr><td><b>How you use it</b></td><td>Through the company's app or paid API</td><td>Download it and run it on your own servers or laptop, or use a hosted version</td></tr>
<tr><td><b>Strengths</b></td><td>Usually the most capable; nothing to set up</td><td>Data can stay inside your company; can be customised; no per-use fee if you host it</td></tr>
<tr><td><b>Trade-offs</b></td><td>Your data goes to the provider (check the contract); you depend on their pricing and changes</td><td>You need technical skill and hardware; you own the security and updates</td></tr></tbody></table>
<p>"Open-weight" means the trained model is published so anyone can run it. It is not always fully "open source": the training data and code are often not released, and licences can set conditions on use.</p>
<div class="note"><b>Which should your company use?</b>Most teams start with a closed model through an enterprise plan that promises not to train on company data. Open-weight models make sense when data must not leave your servers, or when you run very high volumes and the hosting cost beats per-token fees.</div>
<div class="apply"><b>Try it at work</b><ol><li>Check which AI tools you use, whether each can search the web, and roughly what its knowledge cutoff is.</li><li>Ask one tool a factual question about your industry and verify every fact against a real source. Note what was wrong.</li><li>Find out whether your company's AI tools use a closed model through a business plan, an open-weight model, or both.</li></ol></div>
<ul class="key"><li>Multimodal models read and produce images, audio and video as well as text.</li><li>Closed models: most convenient. Open-weight models: most control.</li><li>"Open-weight" is not automatically "open source". Read the licence.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pick the better fit.',
          questions: [
            { q: 'A hospital wants AI to summarise patient records, and its policy says patient data must never leave its own servers. What fits best?', o: ['A free consumer chatbot', 'An open-weight model run on the hospital’s own servers', 'Any closed model through its public app', 'No AI can ever be used with health data'], a: 1, w: 'Running an open-weight model in-house keeps the data inside. It needs technical staff to do it safely.' },
            { q: 'A 10-person marketing agency wants to start drafting content with AI this week. What fits best?', o: ['Build their own model', 'A closed model through a business plan with data-use terms they have read', 'Buy GPU servers', 'Wait for regulation'], a: 1, w: 'A business plan from a major provider is the fastest safe start for a small team.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'At its core, what does a large language model do?', o: ['Searches a database of verified facts and quotes them', 'Predicts the next piece of text, again and again', 'Copies the closest matching answer from the web', 'Runs rules that programmers wrote for each topic'], a: 1, w: 'Everything it writes comes from repeated next-token prediction.' },
      { q: 'A long chat starts ignoring instructions you gave at the very beginning. The most likely reason is:', o: ['The model gets tired after many messages and starts to lose focus', 'The chat is longer than the context window, so early parts fell out', 'Your internet connection dropped some of your earlier messages', 'The model was quietly updated by the provider in the middle of your chat'], a: 1, w: 'The context window is limited working memory. Restate key instructions or start a fresh chat.' },
      { q: 'Which request carries the highest hallucination risk?', o: ['Summarise the 10-page vendor contract I pasted into key points', 'Fix the grammar and spelling in the paragraph I wrote below', 'Name three papers on a niche topic, with authors and years', 'Turn my meeting notes into a numbered list of action items'], a: 2, w: 'Specific citations on niche topics are where models most often invent things.' },
      { q: 'What does "open-weight" mean?', o: ['The model is free to use for any purpose, including commercial', 'The trained model is published so you can run it yourself', 'The model, its training data and its code are all published', 'The model was built by a non-profit research lab'], a: 1, w: 'You can download and run it, but licences and training data still vary.' },
    ],
  },
  {
    id: 'a3',
    title: 'Prompting that works',
    summary: 'Clear instructions, context, examples, roles and system prompts, and how to check and improve answers.',
    lessons: [
      {
        id: 'a3l1',
        title: 'Brief it like a smart new colleague',
        mins: 5,
        html: `
<p>Most bad AI output comes from a bad brief. Imagine handing a task to a sharp new joiner who knows nothing about your company, your customer or your standards. That is the model. "Write a reply to this customer" gets you something generic. A proper brief gets you something you can send.</p>
<h3>The five parts of a good prompt</h3>
<table class="tbl"><thead><tr><th>Part</th><th>What to include</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Task</b></td><td>The exact job, starting with a verb</td><td>"Draft a reply to the complaint below."</td></tr>
<tr><td><b>Context</b></td><td>Who it is for, the situation, what has happened</td><td>"The customer's claim was delayed 18 days because a hospital bill was missing. They are angry and have emailed twice."</td></tr>
<tr><td><b>Constraints</b></td><td>Length, tone, what to avoid, what must be included</td><td>"Under 150 words. Apologise once. Do not promise a date we cannot keep. Include the reference number."</td></tr>
<tr><td><b>Format</b></td><td>The shape of the output</td><td>"Plain email, no subject line, short paragraphs."</td></tr>
<tr><td><b>Examples</b></td><td>One or two samples of what good looks like</td><td>"Here is a reply our team considers excellent: …"</td></tr></tbody></table>
<p>You will not need all five every time. For anything that matters, task, context and constraints are the minimum.</p>
<h3>Show, don't just tell</h3>
<p>Giving examples is called <strong>few-shot prompting</strong> ("shots" are examples). It is the quickest way to get your company's tone, a specific format or a particular style of analysis. One good example often beats a paragraph of description.</p>
<div class="note"><b>Ask it to ask you</b>For bigger tasks, end the prompt with: "Before you start, ask me up to three questions about anything that is unclear." You will often realise what you forgot to say.</div>
<div class="case"><b>Kavya</b>Kavya's team writes around 90 complaint replies a week. She builds one reusable prompt with their tone rules, three excellent past replies and a checklist of must-haves. Drafts now need light edits instead of rewrites.</div>
<ul class="key"><li>Brief AI like a smart new joiner: task, context, constraints, format, examples.</li><li>Examples (few-shot) are the fastest route to your tone and format.</li><li>Ask the AI to ask you questions before big tasks.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Which prompt will get the better result?',
          questions: [
            { q: 'You need a summary of a 20-page vendor contract for your manager.', o: ['"Summarise this."', '"Summarise this contract for my manager, who will decide on renewal. In under 200 words, cover cost, term, notice period, penalties and anything unusual. Quote clause numbers."', '"Make this short."', '"What do you think of this contract?"'], a: 1, w: 'It names the reader, the purpose, the length and exactly what to pull out.' },
            { q: 'You want five LinkedIn post ideas in your company’s voice.', o: ['"Give me LinkedIn ideas."', '"Act like a marketing genius and go viral."', '"Suggest five LinkedIn post ideas for a mid-size insurance company’s page. Audience: young professionals buying their first health policy. Here are two of our best past posts as examples of our tone: …"', '"Write posts."'], a: 2, w: 'Audience, purpose and real examples of tone. "Act like a genius" adds nothing.' },
          ],
        },
      },
      {
        id: 'a3l2',
        title: 'Roles, system prompts and step-by-step',
        mins: 5,
        html: `
<h3>Roles</h3>
<p>Telling the model who to be ("You are an experienced claims manager reviewing a junior's reply") points it at the right knowledge and standards. Roles help most when they set a perspective and a bar for quality. They do not make the model know things it does not know: "You are a senior lawyer" will not make its legal citations real.</p>
<h3>System prompts and custom instructions</h3>
<p>A <strong>system prompt</strong> is a standing instruction that applies to the whole conversation, set before you type anything. Developers write them for AI products. In chat tools you meet the same idea as "custom instructions", "projects", custom GPTs or Gems: you write once who you are, what you do and how you like answers, and every chat starts with it.</p>
<div class="note"><b>A good custom instruction</b>"I lead a customer operations team at an Indian insurance company. Write in plain British English, short sentences, no jargon. When you are unsure of a fact, say so instead of guessing. Use ₹ and Indian number formats (lakh, crore)."</div>
<h3>Break big tasks into steps</h3>
<p>Models do better when a complex job is split up. Instead of "Analyse these 40 complaints and write a report", try a chain:</p>
<ol>
<li>"Read these complaints and list each one's main cause in a table."</li>
<li>"Group the causes into no more than six categories and count them."</li>
<li>"Draft a one-page report for my head of operations: top three causes, examples, and one fix for each."</li>
</ol>
<p>You check each step before the next, so a mistake in step 1 does not spread through the whole report. This is called <strong>prompt chaining</strong>, and it is the same pattern agents use (Module 5).</p>
<ul class="key"><li>Roles set perspective and standards, not knowledge.</li><li>System prompts and custom instructions save you repeating context.</li><li>Split big tasks into checked steps.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pick the better technique.',
          questions: [
            { q: 'You start every chat by typing the same three lines about your role, your company and your preferred style. What saves the effort?', o: ['Typing faster', 'Putting them in custom instructions or a project, so every chat starts with them', 'Using a different chatbot each time', 'Leaving them out'], a: 1, w: 'That is exactly what system prompts and custom instructions are for.' },
            { q: 'You need a board-ready analysis of 300 survey comments. Which approach is most reliable?', o: ['One prompt: "Analyse these and write the board paper"', 'A chain: list themes per comment, group and count them, then draft the paper, checking each step', 'Ask for the paper in a single word', 'Tell the model it is a world-famous analyst and send it all at once'], a: 1, w: 'Checked steps stop an early mistake from spreading through the final paper.' },
          ],
        },
      },
      {
        id: 'a3l3',
        title: 'Check, push back, improve',
        mins: 5,
        html: `
<p>The first answer is a draft. Professionals who get great results from AI treat it as a conversation: they question, correct and refine. Ethan Mollick, a Wharton professor who studies AI at work, puts it as one of his rules: be "the human in the loop".</p>
<h3>Five follow-ups that improve almost any answer</h3>
<ol>
<li><b>"What assumptions did you make?"</b> Exposes the gaps it filled in by guessing.</li>
<li><b>"What would a sceptical reader object to?"</b> Gets the weak points out before your boss finds them.</li>
<li><b>"Which parts are you least sure about?"</b> Models are not perfectly calibrated, but this often flags the shaky bits.</li>
<li><b>"Make it shorter / more specific / more formal."</b> Edit by instruction rather than rewriting yourself.</li>
<li><b>"Give me three different versions."</b> Choosing between options is faster than fixing one.</li>
</ol>
<h3>Verify before you use</h3>
<table class="tbl"><thead><tr><th>Output contains</th><th>Check by</th></tr></thead><tbody>
<tr><td>Facts, figures, dates</td><td>The original source: report, website, your own system</td></tr>
<tr><td>Citations or links</td><td>Opening each one. If it does not exist, nothing near it can be trusted either</td></tr>
<tr><td>Calculations</td><td>Redoing them in a spreadsheet or calculator</td></tr>
<tr><td>Advice on law, tax, medicine or regulation</td><td>The official source or a qualified person</td></tr>
<tr><td>Anything with a customer's name on it</td><td>Reading it fully, as if you wrote it, because you are responsible for it</td></tr></tbody></table>
<div class="note"><b>You own what you send</b>"The AI wrote it" is not a defence with a customer, a regulator or your manager. If your name is on it, you checked it.</div>
<div class="apply"><b>Try it at work</b><ol><li>Pick a task you do at least weekly. Write a full prompt with task, context, constraints, format and one example.</li><li>Run it, then use two of the five follow-ups to improve the answer.</li><li>Save the final prompt as custom instructions or in a project so you can reuse it.</li></ol></div>
<ul class="key"><li>Treat the first answer as a draft and push back.</li><li>Ask for assumptions, objections and weak spots.</li><li>Verify facts, links and numbers at the source. You own the output.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Kavya’s team member wants to send these AI outputs. Can it go as is, or does it need checking first?',
          buckets: ['Fine after a normal read', 'Check against a source first'],
          items: [
            ['A friendlier rewording of a reply the team member wrote and already checked', 0, 'The facts came from your colleague, so a normal read is enough.'],
            ['A reply stating "as per IRDAI rules, we must settle within 15 days"', 1, 'A regulatory claim must be checked on the official source.'],
            ['A table totalling the team’s monthly complaint numbers', 1, 'Redo the sums in a spreadsheet. Models make arithmetic slips.'],
            ['An agenda for the weekly team huddle', 0, 'Low stakes, and you know what belongs on it.'],
            ['A slide quoting a "2025 McKinsey study" with a link', 1, 'Open the link. Invented studies and dead links are common.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Which three prompt parts matter most for anything important?', o: ['Task, a role and a polite tone', 'Task, context and constraints', 'Examples, format and length', 'A role, format and the word "please"'], a: 1, w: 'Without the task, the situation and the limits, the model has to guess.' },
      { q: 'Giving the model two examples of the output you want is called:', o: ['Fine-tuning', 'Few-shot prompting', 'Retrieval-augmented generation', 'Prompt chaining'], a: 1, w: 'Examples are "shots". No training happens; they sit in the prompt.' },
      { q: 'You prompt "You are a senior tax lawyer" and ask for relevant court judgments. What should you expect?', o: ['Accurate citations, because the role unlocks its legal training data', 'Better tone and structure, but citations still need checking', 'A refusal, because models will not give legal advice', 'Live access to court records through the role'], a: 1, w: 'A role shapes perspective and style. It does not make invented citations real.' },
      { q: 'An AI report you are sending your director contains a market-size figure. Before sending you should:', o: ['Ask the AI to confirm the figure and its source', 'Find the figure in a real source, or remove it', 'Round it so it looks less precise', 'Add "approximately" before the number'], a: 1, w: 'Only a real source settles it. Asking the model again does not.' },
    ],
  },
];
