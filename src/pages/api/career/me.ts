import type { APIRoute } from 'astro';
import { ok, fail } from '../../../server/response';
import { careerContext, enrolledSlugs } from '../../../server/career/core';
export const prerender = false;
export const GET: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return ok({ user: null, enrolled: [] });
    return ok({ user: { name: user.name || '', email: user.email }, enrolled: await enrolledSlugs(db, user.id) });
  } catch (e) {
    return fail('Could not load your account', 500);
  }
};
