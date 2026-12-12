import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';

export const SOFT_COURSE = makeCourse({
  slug: 'soft-skills-career-growth',
  title: 'Soft Skills for Career Growth: Communication, Influence and Negotiation',
  intro: 'Six short modules cover the people skills that decide who gets trusted with more: clear writing and speaking, listening and emotional intelligence, influence without authority, difficult conversations and feedback, negotiation (including your salary) and managing your time and professional brand. Every lesson ends with an exercise and every module with a task to try at work. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2],
  credits: 'This course draws on, and recommends, Influence by Robert B. Cialdini (1984; new and expanded edition 2021); Influence Without Authority by Allan R. Cohen and David L. Bradford (1990); Crucial Conversations by Kerry Patterson, Joseph Grenny, Ron McMillan and Al Switzler (2002); Thanks for the Feedback by Douglas Stone and Sheila Heen (2014); Getting to Yes by Roger Fisher and William Ury (1981); Never Split the Difference by Chris Voss with Tahl Raz (2016); Emotional Intelligence by Daniel Goleman (1995); the Thomas-Kilmann conflict model; The 7 Habits of Highly Effective People by Stephen R. Covey (1989); and Deep Work by Cal Newport (2016). Course text, examples and exercises are original to The Crux.',
});
