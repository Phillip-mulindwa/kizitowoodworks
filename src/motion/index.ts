/**
 * Motion entry point. One registry of modules, each scoped to the page and each
 * returning a cleanup. Pages are separate documents (cross-document View Transitions),
 * so cleanup runs on `pagehide`. That also covers restores from the back/forward cache.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';
import { initSmoothScroll } from './smoothScroll';
import { initReveal } from './reveal';
import { initDrawLines } from './drawLines';
import { initMarquee } from './marquee';
import { initParallax } from './parallax';
import { initWords } from './words';
import { initCursorPreview } from './cursorPreview';
import { initHorizontal } from './horizontal';
import { initHero } from './hero';
import { initMagnetic } from './magnetic';
import { initSketch } from './sketch';
import { initIntro } from './intro';
import { initAssemble } from './assemble';
import type { Cleanup, MotionModule } from './types';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase);
gsap.defaults({ ease: 'power3.out', duration: 0.7 });

// Order matters: pinned sections first, so triggers below them measure the added pin space
const modules: MotionModule[] = [initIntro, initHero, initSketch, initHorizontal, initReveal, initAssemble, initDrawLines, initMarquee, initParallax, initWords, initCursorPreview, initMagnetic];

let cleanups: Cleanup[] = [];

function start() {
  stop();
  document.documentElement.classList.add('js-motion');
  const ctx = gsap.context(() => {
    cleanups = [initSmoothScroll(), ...modules.map((m) => m(document))];
  });
  cleanups.push(() => ctx.revert());
  // Recalculate once fonts have settled so trigger positions are exact
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function stop() {
  cleanups.forEach((c) => c());
  cleanups = [];
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

start();
addEventListener('pagehide', stop);
addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) start(); });

// Exposed for the Playwright checks in scripts/qa.mjs (count live triggers)
(window as unknown as { __kwMotion: object; ScrollTrigger: typeof ScrollTrigger }).ScrollTrigger = ScrollTrigger;
(window as unknown as { __kwMotion: object }).__kwMotion = {
  triggers: () => ScrollTrigger.getAll().length,
  stop,
  start,
};
