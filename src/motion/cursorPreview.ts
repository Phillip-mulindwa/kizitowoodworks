import { gsap } from 'gsap';
import { mq } from './tokens';
import type { MotionModule } from './types';

/**
 * Hovering a row in [data-preview-list] shows a floating photo that follows the cursor
 * with a little lag and tilt. Rows carry data-preview="<image url>". Desktop mouse only.
 */
export const initCursorPreview: MotionModule = (root) => {
  const lists = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-preview-list]'));
  if (!lists.length) return () => {};
  const mm = gsap.matchMedia();
  mm.add(`${mq.fine} and ${mq.motion}`, () => {
    const card = document.createElement('div');
    card.className = 'cursor-preview';
    card.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.alt = '';
    card.append(img);
    document.body.append(card);
    gsap.set(card, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.6 });
    const x = gsap.quickTo(card, 'x', { duration: 0.6, ease: 'power3' });
    const y = gsap.quickTo(card, 'y', { duration: 0.6, ease: 'power3' });
    const r = gsap.quickTo(card, 'rotation', { duration: 0.8, ease: 'power3' });
    let lastX = 0;
    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); r(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6)); lastX = e.clientX; };
    const cleanups: (() => void)[] = [];
    lists.forEach((list) => {
      const rows = list.querySelectorAll<HTMLElement>('[data-preview]');
      rows.forEach((row) => {
        const enter = () => { img.src = row.dataset.preview!; gsap.to(card, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out' }); };
        row.addEventListener('pointerenter', enter);
        cleanups.push(() => row.removeEventListener('pointerenter', enter));
      });
      const leave = () => gsap.to(card, { autoAlpha: 0, scale: 0.6, duration: 0.4, ease: 'power3.in' });
      list.addEventListener('pointermove', move);
      list.addEventListener('pointerleave', leave);
      cleanups.push(() => { list.removeEventListener('pointermove', move); list.removeEventListener('pointerleave', leave); });
    });
    return () => { cleanups.forEach((c) => c()); card.remove(); };
  });
  return () => mm.revert();
};
