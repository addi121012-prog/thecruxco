import type { CourseContent, Module } from './types';
import { shuffleQ } from './shuffle';
import { PART1 } from './ai/part1';
import { PART2 } from './ai/part2';
import { PART3 } from './ai/part3';

function shuffleModule(m: Module): Module {
  return {
    ...m,
    checkpoint: m.checkpoint.map(shuffleQ),
    lessons: m.lessons.map((l) => (l.exercise && l.exercise.type === 'choice' ? { ...l, exercise: { ...l.exercise, questions: l.exercise.questions.map(shuffleQ) } } : l)),
  };
}

export const AI_COURSE: CourseContent = {
  slug: 'ai-for-professionals',
  title: 'AI for Professionals: From Fundamentals to AI Agents',
  intro: 'Eight short modules take you from "what is AI, really?" to using AI agents at work. You will learn the jargon in plain words (LLMs, tokens, RAG, embeddings, agents, MCP), write prompts that get usable answers, find the tasks in your own job to hand to AI, and use it safely under India’s rules. No coding needed. Every lesson ends with an exercise. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2, ...PART3].map(shuffleModule),
  credits: 'This course draws on, and recommends, Co-Intelligence by Ethan Mollick (2024); AI Snake Oil by Arvind Narayanan and Sayash Kapoor (Princeton University Press, 2024); Building Effective Agents by Anthropic (2024); Microsoft’s 2025 Work Trend Index; and the 2023 study "Navigating the Jagged Technological Frontier" by Dell’Acqua, Mollick and colleagues with Boston Consulting Group. Legal summaries reflect Indian rules as of December 2026 and are general information, not legal advice. Course text, examples and exercises are original to The Crux.',
};
