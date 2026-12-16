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

function initHeroIntro() {
  const hero = document.querySelector<HTMLElement>('.cx-hero, .ix-mast');
  if (!hero) return;
  const parts = hero.querySelectorAll(
    '.cx-eyebrow, h1, .cx-lede, .cx-actions, .cx-hero__art, .ix-kicker, .ix-mast p, .ix-stats',
  );
  if (!parts.length) return;
  gsap.from(parts, {
    y: 34,
    opacity: 0,
    duration: 1,
    ease: 'power4.out',
    stagger: 0.1,
    delay: 0.05,
    clearProps: 'transform,opacity',
  });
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
  gsap.set(els, { opacity: 0, y: 32 });
  ScrollTrigger.batch(els, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.08,
        overwrite: true,
        clearProps: 'transform,opacity',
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
}
