import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';
import { PART3 } from './part3';

export const PEOPLE_COURSE = makeCourse({
  slug: 'people-management-leadership',
  title: 'People Management and Leadership Essentials',
  intro: 'Eight short modules cover the core of the manager’s job: moving from doer to leader, one-on-ones, feedback, delegation, motivation, building a team where people speak up, handling poor performance, hiring and managing up. The examples are set in Indian workplaces, including managing former peers and older colleagues. Every lesson ends with an exercise. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2, ...PART3],
  credits: 'This course draws on, and recommends, High Output Management by Andrew S. Grove (1983); The Making of a Manager by Julie Zhuo (2019); Radical Candor by Kim Scott (2017); The Fearless Organization by Amy C. Edmondson (2018); Drive by Daniel H. Pink (2009); Google’s re:Work research on Project Oxygen and Project Aristotle; Gallup’s research on managers and engagement; the Center for Creative Leadership’s SBI feedback model; and Principles of Management by OpenStax (openly licensed). Legal points reflect Indian law as of December 2026 and are general information, not legal advice. Course text, examples and exercises are original to The Crux.',
});
