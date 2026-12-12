import { makeCourse } from '../make';
import { PART1 } from './part1';
import { PART2 } from './part2';
import { PART3 } from './part3';

export const PROJECT_COURSE = makeCourse({
  slug: 'project-management',
  title: 'Project Management: Plan, Deliver, Succeed',
  intro: 'Eight short modules cover the whole life of a project: choosing predictive, agile or hybrid; the charter and stakeholders; scope and change control; the critical path and honest estimates; budgets and earned value; risk and quality; Scrum and Kanban; and status reporting, go-live and closure. You follow one realistic rollout from start to finish. Every lesson ends with an exercise. Finish every module checkpoint to unlock the final exam and your certificate.',
  modules: [...PART1, ...PART2, ...PART3],
  credits: 'This course follows the ground covered by A Guide to the Project Management Body of Knowledge (PMBOK Guide), Eighth Edition, Project Management Institute (2025), and The Scrum Guide by Ken Schwaber and Jeff Sutherland (2020, CC BY-SA 4.0). It also draws on Daniel Kahneman and Amos Tversky’s work on the planning fallacy and on Project Management by Adrienne Watt (BCcampus, CC BY 4.0). PMBOK, PMP and CAPM are marks of the Project Management Institute; this course is PMBOK-aligned but not accredited by PMI. Course text, examples and exercises are original to The Crux.',
});
