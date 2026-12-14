import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';

export const CRITICAL_COURSE = makeCourse({
  slug: 'critical-thinking-ai',
  title: 'Critical Thinking with AI: Check, Decide, Explain',
  intro: 'Six short modules build the habits that protect your judgement when information, and AI answers, are everywhere: spot weak claims, check sources fast with SIFT and lateral reading, avoid the number traps behind most bad decisions, catch your own biases, verify AI output before you rely on it, and make and explain decisions others can trust. You follow one running case, Meera, an analyst deciding whether her insurer should buy an AI fraud-detection tool. Every lesson ends with an exercise and every module with a task to try at work. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2],
  credits: 'This course draws on, and recommends, Mike Caulfield’s SIFT method and, with Sam Wineburg, Verified: How to Think Straight, Get Duped Less, and Make Better Decisions about What to Believe Online (2023); the Stanford History Education Group’s research on lateral reading by Sam Wineburg and Sarah McGrew; Thinking, Fast and Slow by Daniel Kahneman (2011); Gary Klein’s premortem (Harvard Business Review, 2007); Superforecasting by Philip E. Tetlock and Dan Gardner (2015); and, as background reading, OpenStax’s free textbooks Introduction to Philosophy and Introductory Statistics. No text is reproduced from them: course text, examples and exercises are original to The Crux.',
});
