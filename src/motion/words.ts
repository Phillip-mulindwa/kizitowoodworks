import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * A statement that lights up word by word as you scroll through it.
 * <p data-words>…</p>. Reduced motion: fully lit.
 */
export const initWords: MotionModule = (root) => {
  const els = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-words]'));
  if (!els.length) return () => {};
  const mm = gsap.matchMedia();
  const splits: SplitText[] = [];
  mm.add(mq.motion, () => {
    els.forEach((el) => {
      const split = SplitText.create(el, { type: 'words', autoSplit: true, onSplit: (self) =>
        gsap.fromTo(self.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.5 } }) });
      splits.push(split);
    });
  });
  return () => { splits.forEach((s) => s.revert()); mm.revert(); };
};
