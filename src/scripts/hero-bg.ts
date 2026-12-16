// Vanta.js animated backgrounds behind section heroes.
// Markup: <div class="vanta-layer" data-vanta="net-pink|net-green|fog-warm"> inside a .vanta-host.
// Lighter settings on phones; off with reduce-motion or data saver,
// and only runs while the hero is on screen. three.js is pulled in
// lazily so it never blocks first paint.
type VantaEffect = { destroy: () => void };
type Factory = (o: object) => VantaEffect;

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = window.matchMedia('(max-width: 759px)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

function hex(v: string, fallback: number): number {
  const m = v.trim().match(/^#([0-9a-f]{6})$/i);
  return m ? parseInt(m[1], 16) : fallback;
}
function mix(a: number, b: number, t: number): number {
  const ch = (n: number, s: number) => (n >> s) & 255;
  const c = (s: number) => Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * t) << s;
  return c(16) | c(8) | c(0);
}

let threeP: Promise<unknown> | null = null;
const three = () => (threeP ??= import('three'));
const loaders: Record<string, () => Promise<Factory>> = {
  net: () => import('vanta/src/vanta.net.js').then((m) => m.default as Factory),
  fog: () => import('vanta/src/vanta.fog.js').then((m) => m.default as Factory),
};

function options(kind: string): { effect: string; opts: object } {
  const css = getComputedStyle(document.documentElement);
  switch (kind) {
    case 'net-green':
      return {
        effect: 'net',
        opts: { backgroundColor: 0x04140d, color: 0x2a6b50, points: 10, maxDistance: 22, spacing: 17, showDots: true },
      };
    case 'fog-warm':
      return {
        effect: 'fog',
        opts: {
          baseColor: 0x2b140b,
          lowlightColor: 0x3a1a0c,
          midtoneColor: 0x7a3a1e,
          highlightColor: 0xf2b48c,
          blurFactor: 0.7,
          speed: 0.9,
          zoom: 0.8,
        },
      };
    default: {
      // net-pink: follows the light/dark theme tokens
      const bg = hex(css.getPropertyValue('--pink'), 0xffd6e0);
      const ink = hex(css.getPropertyValue('--pink-ink'), 0x3d0f1e);
      return {
        effect: 'net',
        opts: { backgroundColor: bg, color: mix(bg, ink, 0.32), points: 9, maxDistance: 21, spacing: 18, showDots: true },
      };
    }
  }
}

function mount(host: HTMLElement) {
  let effect: VantaEffect | null = null;
  let visible = false;

  const start = async () => {
    if (effect) return;
    const { effect: name, opts } = options(host.dataset.vanta || 'net-pink');
    const [THREE, make] = await Promise.all([three(), loaders[name]()]);
    if (!visible || effect) return;
    effect = make({
      el: host,
      THREE,
      mouseControls: finePointer,
      touchControls: false,
      gyroControls: false,
      scale: 1,
      scaleMobile: 1,
      ...opts,
      ...(narrow && 'points' in opts ? { points: 6, maxDistance: 18, spacing: 16 } : {}),
    });
    host.classList.add('is-on');
  };
  const stop = () => {
    effect?.destroy();
    effect = null;
    host.classList.remove('is-on');
  };

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start().catch(stop) : stop();
  }).observe(host);

  new MutationObserver(() => {
    if (!effect) return;
    stop();
    start().catch(stop);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

if (!reduce && !saveData) {
  document.querySelectorAll<HTMLElement>('[data-vanta]').forEach(mount);
}
