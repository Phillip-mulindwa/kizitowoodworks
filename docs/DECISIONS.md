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

**Superseded by the new palette below.** The old deep gold failed on the blueprint tint (4.28:1); the new deep brass passes (4.67:1). Brushed gold (`--gold-500`) is for rules, icons and type of 24 px and up only.

**Form fields have 5.5:1 borders** (`--grey-600`), to meet the 3:1 rule for field edges. Errors use maroon plus an icon and text, never colour alone.

**Form errors appear on submit and clear as you type. Nothing is checked on blur.** Checking on blur made an error message vanish when you clicked the button, which moved the button before the click landed, so the click was lost. Found in testing, fixed in the styleguide form; the enquiry form must follow the same rule.

**Our own icon set**, 22 icons on a 24 px grid with 1.5 px strokes and square ends (src/lib/icons.ts), so they match the drawing style. No icon library was installed.

**The revision cloud is a CSS border image**, so its scallops stay round at any size instead of stretching.

**Title blocks replace the plain "Sheet 01" labels** on the home page (`DWG 01 / … / meta`). The meta field is only used for real information.

**Still to do in phase 3:** respect `saveData` in the motion modules (currently only reduced motion is handled).

## Site build (owner asked to build the full site now)

**Fonts: Aeonik for headings, Berkelium Sans for body.** Both are paid (CoType; UICreative via MyFonts), so they are never in git. Put the licensed web files in `public/fonts/` (`aeonik-400.woff2`, `aeonik-500.woff2`, `aeonik-400i.woff2`, `berkelium-sans-400.woff2`, `berkelium-sans-500.woff2`, `berkelium-sans-400i.woff2`) and the next build switches them on. Until then General Sans stands in. Zodiak is no longer used. The logo wordmark is outlined, so it is unaffected.

**New palette:** midnight `#0A1628`, sapphire `#13325F`, drafting blue `#2B62B5`, warm linen `#F6F0E6`, brushed brass `#C39A57`, deep brass `#85632E`, light brass `#E3CB98`, wine `#7C2F3B`. All text pairings pass AA (checked on every page).

**All the workshop's photos and videos are on the site, each under the sector it shows:** 43 photos and 20 videos across kitchens, wardrobes and closets, TV walls, offices and reception, furniture and doors (src/content/gallery.json). Pieces photographed during fitting are labelled "During fitting", not hidden. Captions describe what is visible only: no client names, places or years.
- Left out: the flyer image (it isn't a piece of work).
- Trimmed: one video ended in a 40-second pan of a pool and lake view, which isn't Kizito's work; it now stops after the bar counter.
- Two videos show workers on site (door spraying, a wardrobe install). They stay in because the owner asked for all the work to be used. Take them out of gallery.json if anyone shown objects.
- Videos are re-encoded to H.264 without sound, load only when played, and preview silently on hover (mouse only, off with reduced motion or data saver).

**Pages:** Home, Work (filter by sector, shareable `?c=` links, full-screen viewer), Services (each trade shown with its own work), Contact (the form writes a WhatsApp message or an email; no server needed). Materials and Studio stay hidden until there is real content for them.

## Dark cinematic redesign (owner rejected the light palette)

The owner said the light version did not look premium, the colour was off and nothing moved. They chose "Dark cinematic" from three directions.

**Palette:** warm ink `#0C0B09` (raised `#14130F`, `#1D1B17`), night navy `#121A28` for the Sketch to Space section, bone `#EDE8DF` for text, champagne gold `#C9A97C` used sparingly. All text pairings pass AA on rendered pages at 375 and 1440 px. The outlined words in the sector band are decorative (transparent fill), so the scanner's 1:1 on them is expected.

**The photos and films carry the site.** The hero is three real workshop films side by side (one on phones). Type is huge and light; headings never go bold.

**Landing motion:** an opening sequence deals real project photos onto the screen and the last one grows into the hero. It runs once per browser session, can be skipped by click or key, and never runs with reduced motion. The room tiles start scattered and settle into the grid as you scroll. Sketch to Space is pinned on desktop and scrubbed on phones. Selected work scrolls sideways on desktop. With reduced motion everything is visible and still (tested).

**`/styleguide` was removed.** It showed the old light system; gate 2 is passed by the rebuilt pages themselves.

## Stone and walnut (owner rejected the dark version)

The owner said the dark site was too dark, didn't look premium, and the photos were confusing and hid the message. From three light mockups they chose "A and B combined": A's layout (message on the left, one large photo on the right) with B's colours (warm stone `#EEE8DF`, walnut `#4A3426` buttons, copper-brown `#8A5A36` accent) and B's row of three photos under the hero.

**The message comes first.** The first screen says what the business makes, where, and how to get a quote (WhatsApp button and phone number).

**Fewer, cleaner photos.** The home page only uses hand-picked finished rooms with no tools or dust sheets in shot. Everything else stays on the Work page.

**Quiet motion.** The opening sequence, film triptych, marquee, scattered grid, pinned sections, sideways reel and magnetic buttons were removed. What's left: headlines and photos rise in gently, hover zooms, and the photo preview on the Services list.
