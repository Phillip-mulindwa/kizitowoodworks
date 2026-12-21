# Kizito Woodworks website: rules for Claude

Read docs/BRIEF.md first. Log decisions in docs/DECISIONS.md.

- Never invent projects, clients, testimonials, numbers, years, addresses or materials. Content comes only from src/content/*. If an item is missing, hide the component. No placeholders.
- Inspiration images always show an "Inspiration" badge and a credit, and never appear in the portfolio.
- Client logos render only when `permissionConfirmed` is true. Hide the marquee below 5 logos.
- Every link and button works. No `href="#"`, no lorem ipsum, no unfinished sections. Nav items stay `ready: false` until the page exists.
- Every GSAP module runs inside gsap.context() + gsap.matchMedia(), returns a cleanup, and is registered in src/motion/index.ts (cleanup on pagehide). Respect prefers-reduced-motion and saveData.
- Plain-English commit messages, no conventional prefixes, no AI attribution lines. Never commit .env or public/fonts/.
- Ask before installing anything.
- Stop for review at gate 2 (/styleguide), gate 4 (Sketch to Space) and gate 7 (pre-launch QA).
- This is not the `kizito-woodworks` ERPNext app. Keep them separate; any ERPNext key stays server-side.
