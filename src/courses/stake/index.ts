import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';

export const STAKE_COURSE = makeCourse({
  slug: 'stakeholder-communication',
  title: 'Stakeholder Management and Executive Communication',
  intro: 'Six short modules show you how to get important work approved and keep leaders confident: map who matters, understand what each stakeholder needs, write answer-first messages and executive summaries, send updates leaders actually read, get a yes in the room, and escalate or push back without damaging relationships. You follow one running case, Farah, a programme lead seeking approval for a ₹2.4 crore rollout. Every lesson ends with an exercise and every module with a task to try at work. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2],
  credits: 'This course draws on, and recommends, Aubrey Mendelow’s stakeholder mapping (1981), the basis of the power-interest grid; Ronald Mitchell, Bradley Agle and Donna Wood’s stakeholder salience model (Academy of Management Review, 1997); The Pyramid Principle by Barbara Minto, the source of SCQA; The Trusted Advisor by David Maister, Charles Green and Robert Galford (2000); Influence Without Authority by Allan R. Cohen and David L. Bradford (1990); and the PMBOK Guide (Project Management Institute) guidance on stakeholder engagement and responsibility assignment (RACI). Course text, examples and exercises are original to The Crux.',
});
