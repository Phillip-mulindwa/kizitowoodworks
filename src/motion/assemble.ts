import { gsap } from 'gsap';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Scattered photos that come together into a grid as you scroll.
 * <div data-assemble> with [data-assemble-item] children. Each item starts pushed out
 * from the centre, turned and scaled down, and settles into place with the scroll.
 * On phones it plays once instead of scrubbing. Reduced motion: already in place.
 */
export const initAssemble: MotionModule = (root) => {
  const groups = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-assemble]'));
  if (!groups.length) return () => {};
  const mm = gsap.matchMedia();
  const run = (scrub: boolean) => groups.forEach((g) => {
    const items = gsap.utils.toArray<HTMLElement>(g.querySelectorAll('[data-assemble-item]'));
    const box = g.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const tl = gsap.timeline({
      scrollTrigger: scrub
        ? { trigger: g, start: 'top 95%', end: 'top 15%', scrub: 1 }
        : { trigger: g, start: 'top 85%', once: true },
    });
    items.forEach((it, i) => {
      const r = it.getBoundingClientRect();
      const dx = (r.left + r.width / 2 - cx) * 0.9;
      const dy = (r.top + r.height / 2 - cy) * 0.6;
      tl.from(it, {
        x: dx + gsap.utils.random(-80, 80), y: dy + gsap.utils.random(120, 260),
        rotation: gsap.utils.random(-18, 18), scale: 0.55, autoAlpha: 0,
        duration: scrub ? 1 : 1.2, ease: scrub ? 'power2.out' : 'expo.out',
      }, i * (scrub ? 0.08 : 0.07));
      const img = it.querySelector('img');
      if (img) tl.from(img, { scale: 1.5, duration: scrub ? 1 : 1.4, ease: 'power2.out' }, '<');
    });
  });
  mm.add(mq.desktop, () => run(true));
  mm.add(`(max-width: 1024px) and ${mq.motion}`, () => run(false));
  return () => mm.revert();
};
