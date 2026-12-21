# Decisions

A running log. Newest at the bottom.

## Phase 1

**Native cross-document View Transitions, not Astro's ClientRouter.**
Pages are real documents (`@view-transition { navigation: auto; }` in base.css). That keeps the site simple and fast, and every page works without JavaScript. Because of this there is no `astro:before-swap` event. Motion cleanup runs on `pagehide` instead, and restarts on `pageshow` when a page comes back from the back/forward cache (src/motion/index.ts). This meets the brief's rule that every GSAP module is reverted on navigation.

**Fonts are downloaded at build time and never committed.**
Zodiak and General Sans come from Fontshare under the ITF Free Font License. It allows self-hosting and use in a logo, but forbids sharing the font files through a public repository. This repository is public, so `scripts/fetch-fonts.mjs` downloads them into `public/fonts/` (gitignored) before `dev` and `build`. If the download fails, the build warns and falls back to system fonts. IBM Plex Mono is OFL and comes from npm.

**The site URL comes from `SITE_URL`.**
The domain isn't decided yet. Set `SITE_URL` on the host so canonical URLs are correct; without it the build still works.

**Navigation shows only pages that exist.**
`nav` in src/lib/site.ts has a `ready` flag per item. Phase 1 has only the home page, so the menu is hidden and the header shows the logo and WhatsApp only. No link points at an unbuilt page.

**Home page uses three real photos, with plain captions.**
Closet, TV wall and reception counter from the workshop's own photos. Captions describe only what is visible. No client, place or year is given until it is confirmed. They are not yet project entries: a project needs `publishConsent: true`.

**The hero wardrobe drawing is marked "Illustration".**
Its dimensions are drawing conventions, not a real job.

**Client logos stay hidden.**
Six clients are listed in src/content/clients.json, all with `permissionConfirmed: false`. The marquee needs at least five confirmed before it renders.
