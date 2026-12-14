import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';
import { PART3 } from './part3';

export const DATA_COURSE = makeCourse({
  slug: 'data-storytelling',
  title: 'Data Storytelling with Excel, SQL and AI',
  intro: 'Eight short modules take you from a vague request ("can you look into our sales?") to a one-page recommendation leaders act on. You will sharpen the question, clean data in Excel, summarise honestly, query databases with SQL, choose and design clear charts, write the story top-down, and use AI to work faster without trusting it blindly. Every lesson ends with an exercise. Finish every module checkpoint to unlock the final exam and your certificate. The capstone project comes with a made-up practice dataset to clean and analyse.',
  modules: [...PART1, ...PART2, ...PART3],
  credits: 'This course draws on, and recommends, Storytelling with Data by Cole Nussbaumer Knaflic (2015); The Visual Display of Quantitative Information by Edward R. Tufte (1983); The Pyramid Principle by Barbara Minto; "Tidy Data" by Hadley Wickham (Journal of Statistical Software, 2014) and R for Data Science by Hadley Wickham and Garrett Grolemund (2017); "Graphical Perception" by William S. Cleveland and Robert McGill (1984); F. J. Anscombe’s "Graphs in Statistical Analysis" (1973); Introductory Business Statistics by OpenStax (a free, openly licensed textbook); and "Sex Bias in Graduate Admissions" by P. J. Bickel, E. A. Hammel and J. W. O’Connell (Science, 1975). Course text, examples and exercises are original to The Crux.',
});
