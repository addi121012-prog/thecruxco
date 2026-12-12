// Builds a course from its modules and shuffles answer positions deterministically.
import type { CourseContent, Module } from './types';
import { shuffleQ } from './shuffle';

function shuffleModule(m: Module): Module {
  return {
    ...m,
    checkpoint: m.checkpoint.map(shuffleQ),
    lessons: m.lessons.map((l) => (l.exercise && l.exercise.type === 'choice' ? { ...l, exercise: { ...l.exercise, questions: l.exercise.questions.map(shuffleQ) } } : l)),
  };
}

export function makeCourse(c: Omit<CourseContent, 'modules'> & { modules: Module[] }): CourseContent {
  return { ...c, modules: c.modules.map(shuffleModule) };
}
