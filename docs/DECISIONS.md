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

## Phase 2: design system (gate 2)

**`/styleguide` is built from the real code.** It reads src/styles/tokens.css at build time and calculates every contrast ratio, so it can't drift from the site. It is internal: not in the menu, and marked noindex.

**AA contrast is checked on rendered pages, not just on paper.** A Playwright script measures every visible piece of text against its actual background (including colours mixed with transparency). The home page and styleguide pass at 375 and 1440 px. The script was proven by planting a failing text, which it caught at 2.79:1.

**One pairing is banned:** deep gold small text (`--gold-700`) on the blueprint tint (`--blue-100`) is 4.28:1, below AA. Brushed gold (`--gold-500`) is for rules, icons and type of 24 px and up only.

**Form fields have 5.5:1 borders** (`--grey-600`), to meet the 3:1 rule for field edges. Errors use maroon plus an icon and text, never colour alone.

**Form errors appear on submit and clear as you type. Nothing is checked on blur.** Checking on blur made an error message vanish when you clicked the button, which moved the button before the click landed, so the click was lost. Found in testing, fixed in the styleguide form; the enquiry form must follow the same rule.

**Our own icon set**, 22 icons on a 24 px grid with 1.5 px strokes and square ends (src/lib/icons.ts), so they match the drawing style. No icon library was installed.

**The revision cloud is a CSS border image**, so its scallops stay round at any size instead of stretching.

**Title blocks replace the plain "Sheet 01" labels** on the home page (`DWG 01 / … / meta`). The meta field is only used for real information.

**Still to do in phase 3:** respect `saveData` in the motion modules (currently only reduced motion is handled).
