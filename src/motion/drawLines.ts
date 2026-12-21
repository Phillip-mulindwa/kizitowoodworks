import { gsap } from 'gsap';
import { mq, ease } from './tokens';
import type { MotionModule } from './types';

/**
 * Architectural line drawing (DrawSVG).
 *   <svg data-draw>        draws every [data-line] path inside when it scrolls into view
 *   <svg data-draw="scrub"> ties the drawing to scroll position
 *   data-line-order="2"     optional ordering: lower numbers draw first
 *   [data-dim]              dimension annotations fade in after the lines
 * Reduced motion: the drawing is simply shown complete.
 */
export const initDrawLines: MotionModule = (root) => {
  const svgs = gsap.utils.toArray<SVGSVGElement>(root.querySelectorAll('svg[data-draw]'));
  if (!svgs.length) return () => {};
  const mm = gsap.matchMedia();

  mm.add(mq.motion, () => {
    svgs.forEach((svg) => {
      const scrub = svg.dataset.draw === 'scrub';
      const lines = gsap.utils
        .toArray<SVGGeometryElement>(svg.querySelectorAll('[data-line]'))
        .sort((a, b) => Number(a.dataset.lineOrder || 0) - Number(b.dataset.lineOrder || 0));
      const dims = svg.querySelectorAll('[data-dim]');

      const tl = gsap.timeline({
        scrollTrigger: scrub
          ? { trigger: svg, start: 'top 80%', end: 'bottom 40%', scrub: 0.6 }
          : { trigger: svg, start: 'top 85%', once: true },
        defaults: { ease: scrub ? ease.draft : 'power2.inOut' },
      });
      tl.from(lines, { drawSVG: '0%', duration: 1.6, stagger: 0.12 });
      if (dims.length) tl.from(dims, { autoAlpha: 0, y: 6, duration: 0.6, stagger: 0.08, ease: ease.craft }, '-=0.4');
    });
  });

  return () => mm.revert();
};
