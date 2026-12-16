// Site-wide motion: Lenis smooth scrolling + GSAP ScrollTrigger reveals.
// Everything here is progressive enhancement: with JS off, or with
// "reduce motion" on, the page renders exactly as before.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window { __lenis?: Lenis }
}

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Things that slide up as they scroll into view. Kept to cards and
// section headings so long reading text is never held back.
const REVEAL = [
  '[data-reveal]',
  '.cx-sec > .cx-eyebrow',
  '.cx-sec > h2',
  '.cx-sec > .cx-sub',
  '.cx-tile',
  '.cx-ccard',
  '.cx-usp > div',
  '.cx-steps > *',
  '.cx-outcomes > *',
  '.cx-stats > *',
  '.ix-lead__card',
  '.ix-card',
  '.ix-month__h',
  '.home-latest__card',
].join(',');

function initLenis() {
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    anchors: { offset: -80 }, // matches scroll-padding-top in global.css
    allowNestedScroll: true,
  });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Wrap each word of a headline in a mask so it can rise into view.
// Inline elements (the highlighter mark, italics) move as one word.
function splitWords(h: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  const wrap = (node: Node) => {
    const outer = document.createElement('span');
    outer.className = 'sw';
    const inner = document.createElement('span');
    inner.className = 'sw__i';
    outer.appendChild(inner);
    node.parentNode!.insertBefore(outer, node);
    inner.appendChild(node);
    out.push(inner);
  };
  [...h.childNodes].forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) {
      const parts = (n.textContent || '').split(/(\s+)/);
      const frag = document.createDocumentFragment();
      const words: Text[] = [];
      parts.forEach((p) => {
        const t = document.createTextNode(p);
        frag.appendChild(t);
        if (p.trim()) words.push(t);
      });
      n.parentNode!.replaceChild(frag, n);
      words.forEach(wrap);
    } else if (n.nodeType === Node.ELEMENT_NODE) {
      wrap(n);
    }
  });
  return out;
}

function initHeroIntro() {
  const hero = document.querySelector<HTMLElement>('.cx-hero, .ix-mast, .st-head');
  if (!hero) return;
  const h1 = hero.querySelector<HTMLElement>('h1');
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  if (h1) {
    h1.setAttribute('aria-label', h1.textContent?.replace(/\s+/g, ' ').trim() || '');
    const words = splitWords(h1);
    tl.from(words, { yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.07 }, 0.05);
  }
  const rest = hero.querySelectorAll(
    '.cx-eyebrow, .cx-lede, .cx-actions, .cx-hero__art, .ix-kicker, .ix-mast p, .ix-stats, .st-dek, .st-by, .st-mast',
  );
  if (rest.length) {
    tl.from(rest, { y: 28, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform,opacity' }, 0.25);
  }
}

// Big word strips: endless loop that speeds up (and flips) with scrolling.
function initMarquees() {
  document.querySelectorAll<HTMLElement>('[data-marquee] .mq__track').forEach((track) => {
    const set = track.querySelector<HTMLElement>('.mq__set');
    if (!set) return;
    const tween = gsap.to(track, {
      x: () => -set.offsetWidth,
      duration: 28,
      ease: 'none',
      repeat: -1,
      modifiers: { x: gsap.utils.unitize((x: number) => x % set.offsetWidth) },
    });
    let boost = gsap.to({}, {});
    window.__lenis?.on('scroll', ({ velocity }: { velocity: number }) => {
      const v = gsap.utils.clamp(-6, 6, velocity / 6);
      boost.kill();
      tween.timeScale(1 + Math.abs(v));
      boost = gsap.to(tween, { timeScale: 1, duration: 0.8, ease: 'power2.out' });
    });
  });
}

// Story hero photo drifts slower than the page.
function initParallax() {
  const img = document.querySelector<HTMLElement>('.st-hero img');
  if (!img) return;
  const clip = document.createElement('div');
  clip.className = 'st-hero__clip';
  img.parentNode!.insertBefore(clip, img);
  clip.appendChild(img);
  gsap.fromTo(
    img,
    { scale: 1.12, yPercent: -4 },
    { scale: 1.12, yPercent: 6, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } },
  );
}

// Buttons lean gently toward the cursor (mouse/trackpad only).
function initMagnetic() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('.btn-solid, .cx-hero .cx-btn, .cx-actions .cx-btn').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

function initReveals() {
  const els = gsap.utils.toArray<HTMLElement>(REVEAL).filter((el) => !el.closest('.cx-hero'));
  if (!els.length) return;
  gsap.set(els, { opacity: 0, y: 56, rotateX: -14, scale: 0.96, transformPerspective: 900, transformOrigin: '50% 0%' });
  ScrollTrigger.batch(els, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        overwrite: true,
        clearProps: 'transform,opacity,transformPerspective',
      }),
  });

  // Filters (e.g. course categories) show and hide cards; recompute
  // trigger positions after any click so newly shown cards still reveal.
  document.addEventListener('click', () => requestAnimationFrame(() => ScrollTrigger.refresh()));

  // Safety net: anything already above the fold when the page loads
  // (e.g. reloaded mid-page) is shown straight away.
  ScrollTrigger.refresh();
}

function initBackToTop() {
  const btn = document.querySelector<HTMLButtonElement>('[data-back-to-top]');
  if (!btn || !window.__lenis) return;
  btn.addEventListener(
    'click',
    (e) => {
      e.stopImmediatePropagation();
      window.__lenis!.scrollTo(0, { duration: 1.2 });
    },
    { capture: true },
  );
}

// Header gets a compact "glass" state once the page has scrolled.
const header = document.querySelector<HTMLElement>('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('has-motion');
  initLenis();
  initHeroIntro();
  initReveals();
  initBackToTop();
  initMagnetic();
  initMarquees();
  initParallax();
}
