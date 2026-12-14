import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';
import { PART3 } from './part3';

export const AIENG_COURSE = makeCourse({
  slug: 'ai-engineering',
  title: 'AI Engineering: Build with LLMs, RAG and AI Agents',
  intro: 'Eight hands-on modules take a working developer from a first model API call towards a production-ready AI feature: prompts and structured output, embeddings and vector search, a RAG pipeline with citations, tool calling, agents and MCP servers, evaluation, cost and reliability, and security and privacy. You follow one realistic assistant throughout, with short Python examples you can adapt (they use simplified helper functions, so treat them as patterns, not a finished product). In the capstone you build and test a small assistant of your own. Basic programming knowledge is assumed. Every lesson ends with an exercise. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2, ...PART3],
  credits: 'This course draws on, and recommends, AI Engineering by Chip Huyen (O’Reilly, 2024); Hands-On Large Language Models by Jay Alammar and Maarten Grootendorst (O’Reilly, 2024); Building Effective Agents by Anthropic (2024); "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" by Lewis et al. (2020); "Lost in the Middle" by Liu et al. (2023); "Judging LLM-as-a-Judge" by Zheng et al. (2023); the Model Context Protocol specification and SDKs; and the OWASP Top 10 for Large Language Model Applications (2025). Code examples are illustrative; check your provider’s current documentation for exact APIs, models and prices. Course text, examples and exercises are original to The Crux.',
});
