// Final exams. SERVER ONLY: answers never reach the browser.
import { shuffleQ } from '../../courses/shuffle';
import { PM } from './exams/pm';
import { AI } from './exams/ai';
import { CRITICAL } from './exams/critical';
import { STAKE } from './exams/stake';
import { SOFT } from './exams/soft';
import { GROWTH } from './exams/growth';
import { AIENG } from './exams/aieng';
import { PROJECT } from './exams/project';
import { DATA } from './exams/data';
import { PEOPLE } from './exams/people';
// m = module id, used to tell learners which modules to revise.
export interface ExamQ { q: string; o: string[]; a: number; m: string }

export { AI };

export const EXAMS: Record<string, ExamQ[]> = { 'product-management': PM.map(shuffleQ), 'ai-for-professionals': AI.map(shuffleQ), 'people-management-leadership': PEOPLE.map(shuffleQ), 'data-storytelling': DATA.map(shuffleQ), 'project-management': PROJECT.map(shuffleQ), 'ai-engineering': AIENG.map(shuffleQ), 'growth-go-to-market': GROWTH.map(shuffleQ), 'soft-skills-career-growth': SOFT.map(shuffleQ), 'stakeholder-communication': STAKE.map(shuffleQ), 'critical-thinking-ai': CRITICAL.map(shuffleQ) };
