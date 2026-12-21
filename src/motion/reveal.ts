import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { dur, ease, stagger, distance, mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Reveals, driven by data attributes:
 *   data-reveal="lines"  headline lines rise out of a mask (SplitText)
 *   data-reveal="fade"   gentle rise and fade
 *   data-reveal="image"  clip-path mask opens upward, image settles from a slight scale
 * Optional data-reveal-delay="0.2". Elements above the fold animate on load.
 * Reduced motion: a 0.2 s opacity fade only.
 */
export const initReveal: MotionModule = (root) => {
  const els = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-reveal]'));
  if (!els.length) return () => {};
  const mm = gsap.matchMedia();
  const splits: SplitText[] = [];

  mm.add(mq.motion, () => {
    els.forEach((el) => {
      const kind = el.dataset.reveal;
      const delay = Number(el.dataset.revealDelay || 0);
      const scrollTrigger = { trigger: el, start: 'top 88%', once: true };

      if (kind === 'lines') {
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110, duration: dur.slow, ease: ease.craft, stagger: stagger.lines, delay, scrollTrigger,
            }),
        });
        splits.push(split);
      } else if (kind === 'image') {
        const media = el.querySelector('img, video, svg') ?? el;
        gsap.timeline({ scrollTrigger, delay })
          .fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: dur.slow, ease: 'expo.inOut' })
          .from(media, { scale: 1.12, duration: dur.slow * 1.4, ease: ease.craft }, 0);
      } else {
        gsap.from(el, { y: distance.reveal, autoAlpha: 0, duration: dur.base, ease: ease.craft, delay, scrollTrigger });
      }
    });
  });

  mm.add(mq.reduced, () => {
    gsap.from(els, { autoAlpha: 0, duration: 0.2 });
  });

  return () => {
    splits.forEach((s) => s.revert());
    mm.revert();
  };
};
