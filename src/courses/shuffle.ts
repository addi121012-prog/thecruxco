// Deterministic option shuffling, so correct answers are not always in the same position.
// The same question always gets the same order, so grading stays consistent.
function seed(s: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
}
const KEEP = /^(A|B|Equal|Cannot tell|Use scenario|Use case)$/;
export function shuffleQ<T extends { q: string; o: string[]; a: number }>(q: T): T {
  if (q.o.length < 3 || q.o.some((o) => KEEP.test(o))) return q;
  const rnd = seed(q.q);
  const idx = q.o.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, o: idx.map((i) => q.o[i]), a: idx.indexOf(q.a) };
}
