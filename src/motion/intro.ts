import { gsap } from 'gsap';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Opening sequence on the home page: work photos are dealt onto the screen like prints,
 * each slightly turned, then the last one grows to fill the screen and dissolves into the hero.
 * Once per visit (sessionStorage). Skipped with reduced motion; any click or key skips it.
 * <div data-intro> with <img data-intro-card> children and an optional [data-intro-word].
 */
export const initIntro: MotionModule = (root) => {
  const el = root.querySelector<HTMLElement>('[data-intro]');
  if (!el) return () => {};
  const done = () => { el.remove(); document.documentElement.classList.remove('intro-on'); };
  let seen = true;
  try { seen = !!sessionStorage.getItem('kw-intro'); sessionStorage.setItem('kw-intro', '1'); } catch { /* storage blocked: skip the intro */ }
  if (seen || !matchMedia(mq.motion).matches) { done(); return () => {}; }

  const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-intro-card]'));
  const word = el.querySelector('[data-intro-word]');
  const last = cards[cards.length - 1];
  const tl = gsap.timeline({ onComplete: done, defaults: { ease: 'expo.out' } });
  gsap.set(cards, { autoAlpha: 0 });
  if (word) tl.from(word.querySelectorAll('span'), { yPercent: 110, duration: 1, stagger: 0.06 }, 0);
  cards.forEach((c, i) => {
    tl.fromTo(c,
      { autoAlpha: 1, y: '60vh', rotation: gsap.utils.random(-25, 25), scale: 0.8 },
      { y: 0, rotation: i === cards.length - 1 ? 0 : gsap.utils.random(-9, 9), scale: 1, duration: 0.9 },
      0.25 + i * 0.13);
  });
  tl.to(cards.slice(0, -1), { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '+=0.15')
    .to(word, { autoAlpha: 0, duration: 0.3 }, '<')
    .to(last, { width: '100vw', height: '100vh', duration: 1.1, ease: 'expo.inOut' }, '<+0.1')
    .to(el, { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '-=0.15');

  const skip = () => tl.progress(1);
  addEventListener('pointerdown', skip, { once: true });
  addEventListener('keydown', skip, { once: true });
  return () => { tl.kill(); removeEventListener('pointerdown', skip); removeEventListener('keydown', skip); done(); };
};
