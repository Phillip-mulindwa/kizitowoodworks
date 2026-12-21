import { gsap } from 'gsap';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Sketch to space: a line drawing draws itself, then the real photo of the finished
 * piece wipes in over it. Pinned on desktop; on phones it plays as you scroll past.
 * <section data-sketch> with svg [data-line] paths, [data-dim] notes and [data-sketch-photo].
 * Reduced motion: both are shown, the photo beside the drawing.
 */
export const initSketch: MotionModule = (root) => {
  const secs = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-sketch]'));
  if (!secs.length) return () => {};
  const mm = gsap.matchMedia();
  const build = (sec: HTMLElement, pin: boolean) => {
    const lines = sec.querySelectorAll('[data-line]');
    const dims = sec.querySelectorAll('[data-dim]');
    const photo = sec.querySelector('[data-sketch-photo]');
    const steps = sec.querySelectorAll('[data-sketch-step]');
    const stage = sec.querySelector('[data-sketch-stage]') ?? sec;
    const tl = gsap.timeline({
      scrollTrigger: pin
        ? { trigger: sec, start: 'top top', end: '+=220%', pin: stage === sec ? true : (stage as Element), scrub: 0.8 }
        : { trigger: stage, start: 'top 75%', end: 'bottom 30%', scrub: 0.8 },
    });
    tl.from(lines, { drawSVG: '0%', stagger: 0.08, duration: 1, ease: 'none' })
      .from(dims, { autoAlpha: 0, duration: 0.4, stagger: 0.05 }, '-=0.3');
    if (photo) tl.fromTo(photo, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power2.inOut' }, '+=0.2');
    if (steps.length === 3) {
      tl.fromTo(steps[0], { opacity: 0.25 }, { opacity: 1, duration: 0.3 }, 0)
        .to(steps[0], { opacity: 0.25, duration: 0.3 }, 0.9)
        .fromTo(steps[1], { opacity: 0.25 }, { opacity: 1, duration: 0.3 }, 0.9)
        .to(steps[1], { opacity: 0.25, duration: 0.3 }, '>+0.4')
        .fromTo(steps[2], { opacity: 0.25 }, { opacity: 1, duration: 0.3 }, '<');
    }
  };
  mm.add(mq.desktop, () => secs.forEach((s) => build(s, true)));
  mm.add(`(max-width: 1024px) and ${mq.motion}`, () => secs.forEach((s) => build(s, false)));
  return () => mm.revert();
};
