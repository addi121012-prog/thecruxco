// Shapes for course content. Lessons are trusted HTML written by The Crux.

export type Exercise =
  | { type: 'sort'; prompt: string; buckets: string[]; items: [string, number, string?][] }
  | { type: 'choice'; prompt: string; questions: Question[] }
  | { type: 'rank'; prompt: string; scoreLabel: string; formula: string; items: { label: string; meta: string; score: number }[] }
  | { type: 'calc'; id: 'potential' | 'funnel' | 'ltv' | 'priority' | 'roi' | 'growth' | 'evm' | 'tokens' | 'unit'; prompt: string };

export interface Question { q: string; o: string[]; a: number; w: string }

export interface Lesson { id: string; title: string; mins: number; html: string; exercise?: Exercise }

export interface Module { id: string; title: string; summary: string; lessons: Lesson[]; checkpoint: Question[] }

export interface Capstone {
  title: string;
  brief: string; // trusted HTML
  steps: string[];
  deliverable: string;
  dims: { name: string; levels: [string, string, string, string] }[]; // Beginning, Developing, Proficient, Exemplary
  resources?: { label: string; href: string }[];
}

export interface CourseContent { slug: string; title: string; intro: string; modules: Module[]; credits: string; capstone?: Capstone }
