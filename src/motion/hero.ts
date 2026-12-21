import { gsap } from 'gsap';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Cinematic hero: on load the media fades up from black and the headline rises;
 * on scroll the media sinks and darkens while the headline lifts away.
 * [data-hero] containing [data-hero-media] and [data-hero-text].
 */
export const initHero: MotionModule = (root) => {
  const hero = root.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return () => {};
  const media = hero.querySelector<HTMLElement>('[data-hero-media]');
  const text = hero.querySelector<HTMLElement>('[data-hero-text]');
  const shade = hero.querySelector<HTMLElement>('[data-hero-shade]');
  const mm = gsap.matchMedia();
  mm.add(mq.motion, () => {
    if (media) gsap.from(media, { scale: 1.15, autoAlpha: 0, duration: 2, ease: 'expo.out' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    if (media) tl.to(media, { yPercent: 18, scale: 1.08, ease: 'none' }, 0);
    if (shade) tl.to(shade, { opacity: 0.85, ease: 'none' }, 0);
    if (text) tl.to(text, { yPercent: -30, autoAlpha: 0, ease: 'none' }, 0);
  });
  return () => mm.revert();
};
