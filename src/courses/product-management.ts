import type { CourseContent, Module } from './types';
import { shuffleQ } from './shuffle';
import { PART1 } from './pm/part1';
import { PART2 } from './pm/part2';
import { PART3 } from './pm/part3';

function shuffleModule(m: Module): Module {
  return {
    ...m,
    checkpoint: m.checkpoint.map(shuffleQ),
    lessons: m.lessons.map((l) => (l.exercise && l.exercise.type === 'choice' ? { ...l, exercise: { ...l.exercise, questions: l.exercise.questions.map(shuffleQ) } } : l)),
  };
}

export const PM_COURSE: CourseContent = {
  slug: 'product-management',
  title: 'Product Management: From Problem to Launch',
  intro: 'Nine short modules take you through the whole job: understanding customers, deciding what to build, working with engineering, launching and measuring. Each lesson ends with something to do, not just something to read. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2, ...PART3].map(shuffleModule),
  credits: 'Some frameworks in this course, including customer types, weighting requirements by customer type, work packages and estimate confidence, are adapted from the free Open Product Management Workflow books by Frank Lemser (proProduktmanagement GmbH), published under CC BY-SA 4.0. Course text, examples and exercises are original to The Crux.',
};

export const COURSE_CONTENT: Record<string, CourseContent> = { 'product-management': PM_COURSE };
