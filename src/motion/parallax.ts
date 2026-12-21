import { gsap } from 'gsap';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Images drift slower than the page inside their frame.
 * <div class="frame"><img data-parallax="12" …></div>: the number is the travel in percent (default 10).
 * The image is scaled up just enough that the movement never shows an edge.
 */
export const initParallax: MotionModule = (root) => {
  const els = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-parallax]'));
  if (!els.length) return () => {};
  const mm = gsap.matchMedia();
  mm.add(mq.motion, () => {
    els.forEach((el) => {
      const amt = Number(el.dataset.parallax || 10);
      gsap.fromTo(el, { yPercent: -amt, scale: 1 + (amt * 2.2) / 100 }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  });
  return () => mm.revert();
};
