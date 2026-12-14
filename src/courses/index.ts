// Every course with content. Add a course here once its content exists.
import type { CourseContent } from './types';
import { PM_COURSE } from './product-management';
import { AI_COURSE } from './ai-for-professionals';
import { CRITICAL_COURSE } from './critical';
import { STAKE_COURSE } from './stake';
import { SOFT_COURSE } from './soft';
import { GROWTH_COURSE } from './growth';
import { AIENG_COURSE } from './aieng';
import { PROJECT_COURSE } from './project';
import { DATA_COURSE } from './data';
import { PEOPLE_COURSE } from './people';

import { CAPSTONES } from './capstones';

const RAW: Record<string, CourseContent> = {
  'product-management': PM_COURSE,
  'ai-for-professionals': AI_COURSE,
  'people-management-leadership': PEOPLE_COURSE,
  'data-storytelling': DATA_COURSE,
  'project-management': PROJECT_COURSE,
  'ai-engineering': AIENG_COURSE,
  'growth-go-to-market': GROWTH_COURSE,
  'soft-skills-career-growth': SOFT_COURSE,
  'stakeholder-communication': STAKE_COURSE,
  'critical-thinking-ai': CRITICAL_COURSE,
};

// Each course gets its capstone project (practical task and rubric) from capstones.ts.
export const COURSE_CONTENT: Record<string, CourseContent> = Object.fromEntries(
  Object.entries(RAW).map(([slug, c]) => [slug, { ...c, capstone: CAPSTONES[slug] }]),
);

// Certificate ID prefix per course, e.g. CRUX-AI-7KQ2-M9PX.
export const CERT_PREFIX: Record<string, string> = {
  'product-management': 'CRUX-PM',
  'ai-for-professionals': 'CRUX-AI',
  'people-management-leadership': 'CRUX-PL',
  'data-storytelling': 'CRUX-DS',
  'project-management': 'CRUX-PJ',
  'ai-engineering': 'CRUX-AE',
  'growth-go-to-market': 'CRUX-GT',
  'soft-skills-career-growth': 'CRUX-SS',
  'stakeholder-communication': 'CRUX-SM',
  'critical-thinking-ai': 'CRUX-CT',
};
