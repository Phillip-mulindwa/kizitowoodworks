import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Cleanup } from './types';

/**
 * Lenis smooth scroll, desktop pointers only. Touch devices keep native scroll,
 * and reduced motion disables it entirely. Driven by the GSAP ticker so ScrollTrigger
 * and Lenis share one loop (see the Lenis docs).
 */
export function initSmoothScroll(): Cleanup {
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return () => {};

  const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  document.documentElement.classList.add('lenis');

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    document.documentElement.classList.remove('lenis');
  };
}
