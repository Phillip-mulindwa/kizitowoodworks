import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Endless band of text that drifts, speeds up with scroll velocity, flips direction
 * with scroll direction, and settles back. <div data-marquee><div data-marquee-track>…</div></div>
 * The track is cloned once so the loop is seamless. Reduced motion: it stands still.
 */
export const initMarquee: MotionModule = (root) => {
  const bands = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-marquee]'));
  if (!bands.length) return () => {};
  const mm = gsap.matchMedia();
  const clones: HTMLElement[] = [];

  mm.add(mq.motion, () => {
    bands.forEach((band) => {
      const track = band.querySelector<HTMLElement>('[data-marquee-track]');
      if (!track) return;
      const clone = track.cloneNode(true) as HTMLElement;
      clone.setAttribute('aria-hidden', 'true');
      track.after(clone);
      clones.push(clone);
      const dir = band.dataset.marquee === 'reverse' ? 1 : -1;
      const loop = gsap.to([track, clone], { xPercent: -100, ease: 'none', duration: Number(band.dataset.speed || 40), repeat: -1 });
      if (dir === 1) loop.reverse(0);
      let current = 1;
      ScrollTrigger.create({
        trigger: band, start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
          const target = (Math.abs(v) + 1) * (self.direction === 1 ? 1 : -1);
          if (Math.sign(target) !== Math.sign(current)) loop.reversed(!loop.reversed());
          current = target;
          gsap.to(loop, { timeScale: Math.abs(target), duration: 0.2, overwrite: true, onComplete: () => { gsap.to(loop, { timeScale: 1, duration: 1.2, ease: 'expo.out' }); } });
        },
      });
    });
  });
  return () => { mm.revert(); clones.forEach((c) => c.remove()); };
};
