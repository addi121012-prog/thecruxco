import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';
import { PART3 } from './part3';

export const GROWTH_COURSE = makeCourse({
  slug: 'growth-go-to-market',
  title: 'Growth and Go-to-Market in the AI Era',
  intro: 'Eight short modules take you from "who is this for?" to a growth engine that compounds: ideal customers and product-market fit, positioning and messaging, go-to-market motions and channels, funnels and retention, unit economics and pricing, brand and content with AI, experiments and growth loops, and sales and customer expansion. You follow one Indian start-up from launch through its first year. Every lesson ends with an exercise. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2, ...PART3],
  credits: 'This course draws on, and recommends, Obviously Awesome by April Dunford (2019); Crossing the Chasm by Geoffrey A. Moore (1991); Hacking Growth by Sean Ellis and Morgan Brown (2017); Traction by Gabriel Weinberg and Justin Mares (2014); Product-Led Growth by Wes Bush (2019); How Brands Grow by Byron Sharp (2010); The Long and the Short of It by Les Binet and Peter Field (IPA, 2013); SPIN Selling by Neil Rackham (1988); Dave McClure’s AARRR metrics; and Principles of Marketing by OpenStax (free to read online; licensed CC BY-NC-SA 4.0, so recommended as further reading only, with no text adapted). Legal points reflect Indian rules as of December 2026 and are general information, not legal advice. Course text, examples and exercises are original to The Crux.',
});
