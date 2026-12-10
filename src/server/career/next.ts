// Only allow redirects back into The Crux Career (blocks open redirects).
export function safeNext(v: any): string {
  const s = String(v || '');
  return /^\/career\/[A-Za-z0-9\-\/#]*$/.test(s) ? s : '/career/';
}
