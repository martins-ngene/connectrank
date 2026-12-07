import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });
}

/** True under Vitest/jsdom, where we skip every animation. */
export const isTestEnv = () =>
  typeof process !== 'undefined' && process.env?.NODE_ENV === 'test';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Animations run only in a real browser for visitors who have not asked for less motion. */
export const motionEnabled = () => !isTestEnv() && !prefersReducedMotion();

export const isCoarsePointer = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(pointer: coarse)').matches;

let lenis: Lenis | null = null;

/**
 * Lenis smooth scrolling on GSAP's ticker, so ScrollTrigger and Lenis share one clock.
 * Returns a cleanup function.
 */
export function startSmoothScroll(): () => void {
  if (!motionEnabled() || lenis) return () => {};
  const instance = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
  lenis = instance;
  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // In-page anchors glide instead of jumping
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    instance.scrollTo(el as HTMLElement, { offset: -16, duration: 1.5 });
  };
  document.addEventListener('click', onClick);

  return () => {
    document.removeEventListener('click', onClick);
    gsap.ticker.remove(tick);
    instance.destroy();
    lenis = null;
  };
}

export function setScrollLocked(locked: boolean) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

/** Scroll to an element id, through Lenis when it is running. */
export function scrollToId(id: string, block: 'start' | 'nearest' = 'start') {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    if (block === 'nearest') {
      const r = el.getBoundingClientRect();
      if (r.top >= 0 && r.bottom <= window.innerHeight) return;
    }
    lenis.scrollTo(el, { offset: -16, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block });
  }
}

export { gsap, ScrollTrigger };
