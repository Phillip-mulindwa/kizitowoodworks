import { gsap } from 'gsap';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Pinned sideways gallery: scrolling down moves [data-horizontal-track] left.
 * Desktop only (wider than 1024 px); on phones the track is a native swipe row.
 */
export const initHorizontal: MotionModule = (root) => {
  const secs = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-horizontal]'));
  if (!secs.length) return () => {};
  const mm = gsap.matchMedia();
  mm.add(mq.desktop, () => {
    secs.forEach((sec) => {
      const track = sec.querySelector<HTMLElement>('[data-horizontal-track]');
      if (!track) return;
      const dist = () => track.scrollWidth - sec.clientWidth;
      const bar = sec.querySelector<HTMLElement>('[data-horizontal-progress]');
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      tl.to(track, { x: () => -dist(), ease: 'none' }, 0);
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
      // Each card's photo drifts slightly against the movement
      track.querySelectorAll<HTMLElement>('[data-drift]').forEach((img) =>
        tl.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none' }, 0));
    });
  });
  return () => mm.revert();
};
