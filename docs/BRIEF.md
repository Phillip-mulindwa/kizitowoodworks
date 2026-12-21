# Kizito Woodworks — Website Brief

Approved direction: **A, "The Drawing Office"**, with B's cinematic hero and finished-room reveal, and C's caption discipline on project pages.

A blueprint-blue showroom in which every project begins as a line drawing and ends as a finished room. The repo started empty, so we build fresh with Astro, GSAP and Lenis.

---

## 1. Repository audit

The repo `Phillip-mulindwa/kizitowoodworks` was empty (no commits on `main` on 21 Dec 2026). There is no stack to inherit, no assets and no content.

- **Greenfield.** The first commit is the scaffold plus this brief.
- **Do not confuse it with `kizito-woodworks` (with a hyphen).** That is the private Frappe/ERPNext app for the business (quotations by the metre, job costing). It stays separate. The website can later post enquiries into that ERPNext as Leads.
- **Secrets.** Add `.gitignore` before the first push. Keep `.env` (ERPNext API key, form keys) out of git.

---

## 2. Reference research: borrow and avoid

The strongest lessons come from the joinery sites. They show materials and details, they are honest about which images are real work, and every page leads to a quote. Dumemearts and Elyse add the visual drama. Sites checked in a browser on 21 Dec 2026.

| Reference | What it does well | Borrow for Kizito | Avoid |
|---|---|---|---|
| Dumemearts (Webflow, Awwwards listed) | Huge condensed display type; ruler-like time-zone scale across hero and footer; numbered nav (01–04); autoplay video on project cards; letter-by-letter "CONTACT ME" footer | The ruler/scale motif, becoming a real measuring tape along the page; numbered nav; video project thumbnails; kinetic footer CTA | Neon yellow on black; tech wireframe globe; freelancer-portfolio tone |
| Elyse Residence (Phenomenon, Dribbble concept) | Giant serif wordmark over full-bleed architecture; "(OUR PROJECTS)" bracket labels; three-image triptych with the centre in focus; moody, restrained palette | Triptych project focus; bracketed section labels; big serif scale over photos | Near-black everywhere. It is a concept shot, so no interaction is proven |
| HUX London | Clear taxonomy (kitchens, dressing rooms, media walls, living, commercial, home bars, libraries, bathrooms, dining tables); finishes section; process page; press quotes | Its taxonomy maps almost one-to-one onto Kizito's services; a finishes section | Slider hero; equal-card grids |
| Williams Ridout | "Designers. Makers." two-word hero; Joinery Details close-ups; Material Palettes; Journal; calm, plain copy | Joinery Details close-ups (handles, drawer interiors, edges); material palettes; honest copy tone | Low-contrast ghost button on the hero image |
| Fabbro (Johannesburg) | Labels illustrated images "Design Concept"; says specs are confirmed at quotation; category filter; "Get a Similar Quote" passes the design id into the enquiry form | The honesty system: label inspiration as inspiration, and let any design feed the enquiry form | Concept renders standing in for a portfolio |
| NURA Interiors | Serif headline with gold italic emphasis; trust bar (reviews, guarantee, area); "01 / Selected Work" numbering; materials toggle (timber, stone, metals); 4-step process; budget-range select; WhatsApp link | Numbered sections; materials toggle; budget-range field; trust bar only with real facts | Cream-and-gold luxury template. Ours is led by blue |

Further references (not studied in depth): Woodwrights by Studio Almond (Awwwards), Ekomia (3D furniture configurator), CarmoWood by KOBU.

**What makes Kizito distinct:** none of these sites shows the journey from a client's idea to a finished room. Kizito's own line, taking a client's idea and making it a crafted, working reality, becomes the identity. The drawing-to-room transformation runs through the whole site, not just one section.

---

## 3. Tools, MCPs and skills

GSAP is 100% free since 30 April 2025, including SplitText, DrawSVG and MorphSVG, for commercial use.

| Tool | Verdict | Why |
|---|---|---|
| GSAP AI Skills (official: core, timeline, ScrollTrigger, plugins, utils, React, performance, frameworks) | Install | Correct GSAP, cleanup and performance patterns |
| Frontend Design (Anthropic, official) | Install | Pushes away from generic AI layouts |
| Playwright (MCP or library) | Install / use | Open the real site, click every link, check 375 / 768 / 1024 / 1440 px |
| Context7 MCP | Install | Current Astro / GSAP / Lenis docs |
| Figma MCP | Optional | Only if the system is designed in Figma first |
| GitHub | Covered | git and gh are enough |
| Lenis (npm) | Use | Works with ScrollTrigger, keeps native behaviour |
| Three.js / React Three Fiber | Not in v1 | Heavy on mid-range Android and slow data |
| Blender MCP | Not now | Only for rendering an image sequence later |
| Higgsfield / HeyGen | Skip | AI video breaks the "real work only" rule |

Install nothing without approval. MCP servers run with the user's permissions.

---

## 4. Creative direction (approved: A)

**A. The Drawing Office.** The page opens on warm white paper crossed by a faint 8 px drafting grid in pale blue. A thin brushed-gold measuring tape runs along the top edge and counts centimetres as you scroll. The headline is a large editorial serif in deep blue: *Bring us the idea. We'll build the room.* Behind it, blue technical lines draw an elevation that dissolves into the real photo of that piece. Section labels look like drawing title blocks (`DWG 02 / KITCHENS / SCALE 1:20`) in a small mono face. Dimension lines with arrowheads sit beside images, and hovering shows a project's real measurements. Maroon appears only as the "revision cloud" accent and on the enquiry button's pressed state.

- Fits: the business story is idea to reality, and a technical drawing is literally that.
- Practical: it works with few photos. Line drawings fill gaps honestly while photography is built up.
- Risk: it could feel cold. Warm white, wood textures and real workshop photos balance it.

Borrowed from B (Evening Gallery): the hero video, and the finished-room reveal at the end of the signature section. Borrowed from C (Workshop Journal): long, specific captions on project pages ("Walnut veneer, 18 mm MDF carcass, soft-close drawers").

---

## 5. Sitemap

Every page ends in the same two actions: **Start a project** and **WhatsApp us**.

| URL | Page | Job | Key features |
|---|---|---|---|
| `/` | Home | Tell the idea-to-room story in 90 seconds | Hero, Sketch to Space, selected work, services index, materials teaser, process, clients, founder, CTA |
| `/services`, `/services/[slug]` | Services | One page per group: Kitchens; Wardrobes and walk-in closets; Living (TV units, bars, mirrors, dressing tables); Office and commercial (partitions, conference and office tables); Retail and supermarket interiors; Assembly of imported furniture; Interior design | Typographic index with hover preview; related projects and materials |
| `/projects` | Projects | Portfolio | Filter Residential / Commercial and by service; Flip filter animation |
| `/projects/[slug]` | Project | One real job: brief, drawing, making, finished room | Before/after slider; drawing-to-photo reveal; linked materials; "Start a similar project" passes the project id |
| `/materials`, `/materials/[slug]` | Materials library | Explore finishes, request one | Swatch explorer, filters, "Add to my project" tray |
| `/inspiration` | Inspiration | Ideas that are not Kizito's work | "Inspiration" badge + credit on every item; "Build something like this" goes to the enquiry |
| `/about` | About and founder | Who is behind the work | Real founder portrait and story, workshop, team, values |
| `/process` | Process | Remove fear of the unknown | 5–6 steps as an animated drawing timeline |
| `/contact` | Start a project | Convert | Multi-step enquiry builder, WhatsApp, phone, map, hours |
| `/privacy`, `/404` | Utility | Legal, recovery | 404: half-drawn cabinet, "This page is still on the drawing board." |

**Navigation:** numbered menu (01 Work, 02 Services, 03 Materials, 04 Studio, 05 Start a project). Mobile: full-screen menu with a line-drawing wipe, and a sticky bottom bar with WhatsApp and Start a project.

---

## 6. Homepage, section by section

1. **Hero, "From idea to room".** Full-screen real footage of a Kizito install (hands fitting a door, then the finished room). Muted 8–12 s loop, under 2.5 MB, with a poster. Serif headline revealed line by line: *Bring us the idea. We'll build the room.* The measuring tape runs along the top edge. CTAs: Start a project (filled blue), WhatsApp us (outline). With Save-Data or a slow connection, show the poster only.
2. **Statement.** One large serif paragraph: what Kizito does, for whom, where (Kampala, once confirmed). Words go from pale to ink on scroll, with a slight velocity skew that settles.
3. **Signature: Sketch to Space.** Pinned for about 300 vh: the blueprint draws, materials fill, the real photo is revealed (see Motion system).
4. **Selected work.** 4–6 real projects in pinned horizontal scroll on desktop. Each panel: large photo, title-block label (`DWG 04 / WALK-IN CLOSET / NTINDA`), service and year when known. Mobile: native swipe carousel, no pin.
5. **Services index.** A big typographic list (Kitchens, Wardrobes and closets, Living and bars, Office and partitions, Retail and supermarket, Furniture assembly, Interior design) with thin blue rules. A floating image preview follows the cursor. On mobile, rows expand.
6. **Materials teaser.** A strip of 8–12 real swatches that tilt and catch light. "Explore the board library" links to `/materials`.
7. **Process.** 5–6 steps on one long dimension line that draws on scroll: Visit and measure, Design and drawings, Materials and quote, Workshop making, Installation, Aftercare (confirm with the founder).
8. **Clients marquee.** Real logos only, with written permission. With fewer than 5, hide it and show one strong real project quote instead.
9. **Founder and workshop.** Asymmetric: a tall founder portrait, a short real quote, 2 workshop images with parallax. Numbers only if confirmed.
10. **Closing CTA and footer.** Huge serif line, *Let's draw your room*, over a half-finished drawing. Two buttons, then the footer with the measuring tape, address, hours, phone, WhatsApp and socials. The large wordmark draws in at the end.

---

## 7. Colour, typography and design system

Blue does about 60% of the work and warm white 30%. Gold and maroon share the last 10%. Contrast is measured against warm white `#F7F3EC`.

| Token | Hex | Role | Contrast on paper |
|---|---|---|---|
| `--blue-900` Architectural ink | `#0C1A33` | Dark sections, footer | 15.7:1 |
| `--blue-800` Architectural blue (primary) | `#14284B` | Headlines, body, primary buttons | 13.2:1 |
| `--blue-500` Drafting line | `#2F5D9E` | Line drawings, links, focus rings | 6.0:1 |
| `--blue-100` Blueprint tint | `#E8EEF7` | Grid, section washes | background |
| `--paper` Warm white | `#F7F3EC` | Main background | background |
| `--paper-pure` | `#FBF9F4` | Cards, form fields | background |
| `--gold-500` Brushed gold | `#B08D57` | Tape, rules, icons, large display only | 2.8:1 (no small text) |
| `--gold-700` Deep gold | `#8A6A3A` | Small gold text when needed | 4.5:1 |
| `--gold-200` Light gold | `#D8C39A` | Gold text on dark blue | 10.1:1 on ink |
| `--maroon-600` Muted maroon | `#7A3B3F` | Revision cloud, hover/pressed, selected filters | 7.5:1 |
| `--grey-600` | `#5E636B` | Captions, metadata | 5.5:1 |

**Typography (free for commercial use):**

- Display and headings: **Zodiak** (Fontshare), with italics for single emphasised words.
- Body and UI: **General Sans** (Fontshare), ITF Free Font License. Self-host WOFF2 and confirm the licence file before launch.
- Technical labels: **IBM Plex Mono** (OFL), only for drawing numbers, dimensions and material codes.
- Fallback pairing if Fontshare is not used: **Instrument Serif + Instrument Sans**.
- Scale: fluid `clamp()` from a 16 px body (17 px desktop), ratio 1.25 mobile and 1.333 desktop. Display up to `clamp(3.5rem, 11vw, 10rem)`. Line length 60–72 characters.

**System rules:**

- Grid: 12 columns desktop, 6 tablet, 4 mobile. 24 px gutters, `clamp(16px, 5vw, 80px)` margins. Visible 8 px drafting grid only in drawing sections.
- Spacing: 4 px base. Scale 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 / 192. Sections get at least 128 px vertical space on desktop.
- Corners: 0 px by default; 2 px on form fields; pill only for the WhatsApp chip.
- Borders: 1 px `--blue-800` at 15% for rules; gold 1 px for featured dividers. No shadows except one soft shadow on the floating hover preview.
- Buttons: primary filled `--blue-800` with paper text and an arrow that moves on hover; secondary 1 px outline; text links with an underline that draws left to right; magnetic pull on desktop only.
- Imagery: real projects in daylight; mono captions with material specs; inspiration always badged and credited.
- Icons: 1.5 px stroke technical symbols (dimension arrows, section markers, revision clouds). No emoji, no filled icons.

---

## 8. Motion system

Motion has one job: to show how something gets made. Lines draw, materials fill, rooms reveal. Everything else moves little. One module library driven by `data-` attributes, never one-off scripts per page.

### Tokens

| Token | Value | Use |
|---|---|---|
| `dur.fast` | 0.3 s | Hover, buttons, cursor |
| `dur.base` | 0.7 s | Reveals, text lines |
| `dur.slow` | 1.2 s | Image masks, page transitions |
| `ease.craft` | `power3.out` (or a close CustomEase) | Default |
| `ease.draft` | `none` | Line drawing scrubbed to scroll |
| `ease.settle` | `expo.out` | Marquee deceleration, velocity type settling |
| `stagger.lines` | 0.08 s | SplitText lines |
| `distance.reveal` | 24 px / 110% for masks | Never more |

### Rules

- One `motion/` folder: `reveal`, `drawLines`, `marquee`, `parallax`, `magnetic`, `cursorPreview`, `horizontal`, `sketchToSpace`. Each exports `init(root)` and returns a cleanup function.
- Each module runs inside `gsap.context()` and `gsap.matchMedia()`. On `astro:before-swap`, revert contexts and kill ScrollTriggers. No leaking triggers after navigation.
- `prefers-reduced-motion: reduce`: no pinning, no scrub, no marquee movement, no smooth scroll. Content fades in over 0.2 s, and the signature section shows its stages as stills.
- Pin only on viewports wider than 1024 px. On mobile, native scroll and simple reveals, with Lenis off on touch.
- Animate only `transform`, `opacity`, `clip-path` and SVG `stroke-dashoffset`.
- Lenis wired to ScrollTrigger: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add`, `gsap.ticker.lagSmoothing(0)`. Add `data-lenis-prevent` on modals and the materials drawer.

### Client logo marquee

- Loop: GSAP's `horizontalLoop()` helper, a seamless paused timeline with duplicates to fill wide screens.
- Direction and velocity: Observer or ScrollTrigger velocity mapped to a target `timeScale`, clamped to −5…5, with the sign following scroll direction, tweened with `gsap.quickTo`. On stop, ease back to base speed (0.6, or −0.6 if the last direction was up) over about 1.2 s with `expo.out`.
- Hover: tween `timeScale` to 0 over 0.4 s. The hovered logo goes from monochrome blue-800 at 70% to its original colour, with the client name in mono beneath.
- Touch: no hover. Tapping opens the client's project if one exists.
- Reduced motion: a static, wrapped grid.
- Accessibility: duplicates are `aria-hidden="true"`; the real list is a `<ul>` with alt = client name; `aria-label="Clients we have worked with"`; the loop pauses when out of view.
- Data: `src/content/clients` holds `{ name, logo, url?, projectSlug?, permissionConfirmed }`. Only `permissionConfirmed: true` renders. With fewer than 5, the section hides.

### Signature: Sketch to Space

SVG + GSAP + masks, not 3D (about 150 KB). Pinned for about 300 vh on desktop, as one scrubbed timeline:

1. **Blueprint appears (0–15%).** The blueprint tint and grid fade in, and the title block types in: `DWG 01 / KITCHEN / [real client area] / SCALE 1:25`.
2. **Lines draw (15–50%).** DrawSVG draws the elevation in order (walls, carcasses, doors, handles, dimension lines). The dimension numbers count up to the real measurements.
3. **Materials arrive (50–75%).** Real board textures fill each front through SVG clipPaths, one material at a time, with mono labels.
4. **Becomes real (75–95%).** A mask wipe reveals the finished photograph of the same kitchen. The SVG is traced from that photo in the same perspective, so the lines land exactly on the real cabinets.
5. **Your turn (95–100%).** *This was someone's idea. What's yours?* with Start a project and WhatsApp.

- Mobile: no pin. Three stacked stages, each revealed on enter and drawn in about 1.5 s.
- Optional upgrade: a Blender-rendered image sequence (about 120 WebP frames, desktop and fast connections only).
- Every project page reuses a mini drawing-to-photo version. That repetition makes it the Kizito identity.

### Technique per section

| Section | Technique |
|---|---|
| Hero | Muted video, SplitText line reveal, measuring tape ticking with scroll |
| Statement | Scroll-linked word colour, velocity skew of 2° at most |
| Selected work | Pinned horizontal scroll (desktop), inner parallax 8% max |
| Services index | Cursor-following preview with `quickTo`, gold underline on hover |
| Materials | Swatch tilt 6° max with a moving highlight, Flip on filter |
| Process | DrawSVG along one dimension line, steps pinned to it |
| Clients | Velocity marquee |
| Founder | Two-layer parallax |
| Project pages | Keyboard-accessible before/after range slider, mini drawing-to-photo, Flip from grid to hero |
| Buttons | Magnetic pull of 0.3 at most, desktop only |
| Cursor | Default cursor kept. A small blue crosshair label ("View", "Drag") only over projects and sliders |
| Page transitions | Cross-document View Transitions with the project image as a shared element, plus a 0.4 s blue "drafting sheet" wipe. Unsupported browsers load normally |
| Counters | Only on confirmed numbers, otherwise not rendered |
| Depth and lighting | A soft radial "workshop lamp" highlight over swatches and hero only |

---

## 9. Materials and board library

Ships with categories and **no products**. It fills only from what Kizito actually supplies (a supplier price list or the ERPNext Item list). One JSON file per entry.

Categories: MDF (raw, painted), plywood, melamine-faced boards, veneers, matte finishes, gloss finishes, decorative and fluted panels, worktops, and hardware (hinges, runners, handles, lighting).

| Field | Example | Notes |
|---|---|---|
| `name` | "Melamine, [real colour name]" | As the supplier names it |
| `category` | `melamine` | Fixed list |
| `finish` | matte / gloss / woodgrain / textured | Filter |
| `colourFamily` | white / grey / wood-light / wood-dark / blue / black | Filter |
| `thicknessMm` | `[18]` | Only if known |
| `swatch` | `/materials/xyz.avif` | Real daylight photo, 1200 px square |
| `applications` | `["kitchen fronts", "wardrobes"]` | Links to services |
| `usedInProjects` | `["project-slug"]` | Auto-links to real jobs |
| `available` | `true` | Hide rather than delete |
| `erpItemCode` | `ITEM-0042` | Optional ERPNext sync |

Visitor flow: filter (Flip animates the grid) → open a swatch (large texture, lamp highlight, applications, real projects) → **Add to my project** (tray in `localStorage`, wrapped in try/catch) → the tray is included in the enquiry form and the WhatsApp message.

Honesty rules: no invented brands, colours or prices. A missing photo shows a neutral tile marked "Photo coming". Never use stock texture photos as real stock.

---

## 10. Technology stack and engineering rules

| Layer | Choice | Reason |
|---|---|---|
| Framework | Astro (latest), TypeScript | Static HTML, islands only where needed, SEO |
| Styling | Plain CSS with custom properties, no utility framework | Bespoke design, tokens in one file |
| Motion | gsap (ScrollTrigger, SplitText, DrawSVG, Flip, Observer, CustomEase), lenis | Free, well documented |
| Content | Astro content collections for projects, services, materials, clients, inspiration, settings | Editable in GitHub now; Decap or TinaCMS later |
| Images | Astro `<Image>` / `<Picture>`: AVIF + WebP, srcset, lazy, explicit sizes | Fast on 3G/4G, no layout shift |
| Enquiries | One serverless function: validate, email the business, optionally create an ERPNext Lead via the Frappe REST API | Key server-side only |
| WhatsApp | `https://wa.me/<number>?text=<prefill>` with service, materials tray and page URL | Main channel for many clients |
| Hosting | Static host free tier + custom domain + HTTPS | Low cost |
| Analytics | Plausible or Cloudflare Web Analytics | Track enquiries and WhatsApp clicks |

**Non-negotiables**

- Every link and button works. No `href="#"`, no placeholder pages, no lorem ipsum. Missing content means the component hides.
- Performance on a mid-range Android over 4G: LCP < 2.5 s, CLS < 0.05, INP < 200 ms. Homepage JS < 120 KB gzipped. Lighthouse 90+ on all four scores.
- Accessibility: WCAG 2.2 AA, everything keyboard reachable, focus rings in `--blue-500`, real alt text, skip link, labelled form fields with error messages.
- SEO: unique titles and meta, Open Graph images per project, LocalBusiness schema only with a real address and hours, `sitemap.xml`, `robots.txt`, clean URLs.
- Low bandwidth: respect `navigator.connection.saveData`. No autoplay video or image sequences when set. Hero video < 2.5 MB.
- QA with Playwright at 375, 768, 1024, 1440 px: screenshot every page, click every nav item and CTA, test reduced motion, run a link check before every deploy.
- Clean git: plain-English commit messages, no conventional prefixes, no AI attribution lines, `.env` ignored, a README explaining how to add a project, a material and a client logo.

---

## 11. Required assets and missing business information

The site can be built now, but it goes live only once these facts are real.

**Business facts**

- [ ] Official business name as registered, and logo files (SVG or high-res PNG)
- [ ] Founder's full name, role, short story in his own words, and a quote he is happy to publish
- [ ] Year founded (exact, or leave it out)
- [ ] Workshop and showroom address, map pin, opening hours
- [ ] Phone, WhatsApp, email, and which receives enquiries
- [ ] Service area (Kampala only? Wakiso, Entebbe, upcountry?)
- [ ] Core vs occasional services (for example, supermarket partitions)
- [ ] Typical lead time; whether site visits and measuring are free (only if to be published)
- [ ] Domain name and social accounts

**Portfolio (most important)**

- [ ] 6–10 completed projects: client type, area, service, materials, year, permission to publish
- [ ] Before photos where they exist
- [ ] One kitchen with a clean, straight-on finished photo, for the Sketch to Space trace
- [ ] Client logos only with written permission (a saved WhatsApp "yes" is enough for records)
- [ ] Real testimonials with name and permission, or none

**Materials**

- [ ] The list of boards, finishes and hardware actually supplied
- [ ] Daylight photos of each swatch

**Photography and video shot list** (one shoot day, good phone, tripod)

- [ ] Founder portrait in the workshop, plus one environmental shot at work
- [ ] Workshop: machines, edging, assembly, hands, tools, sawdust (6–10 shots)
- [ ] 2–3 finished projects in daylight: one wide shot plus three details each (handles, drawer interior, edge)
- [ ] 8–12 s video: door being fitted, drawer closing, final room reveal (horizontal and vertical)
- [ ] Flat-lay of swatches on a white surface

Inspiration images come only from sources that allow it (for example Unsplash under its licence), each badged "Inspiration" with a credit, never mixed into the portfolio.

---

## 12. Implementation roadmap

Each phase ends in a gate.

1. **Setup.** Gate: scaffold runs locally and deploys to a preview URL. Astro + TS scaffold, tokens, self-hosted fonts, Lenis + GSAP wired with cleanup, this brief committed, tool installs approved.
2. **Design system in code.** Gate: `/styleguide` shows every token, type size, button, link, form field and icon, and passes AA.
3. **Motion library.** Gate: each module demoed on `/styleguide`, reduced motion verified, no ScrollTrigger alive after navigation.
4. **Sketch to Space.** Gate: approved on desktop and a real phone. Traced SVG from the chosen real kitchen photo, five stages, mobile fallback.
5. **Pages and content model.** Gate: all nine pages live with real or hidden content, no placeholders.
6. **Enquiry and integrations.** Gate: a test enquiry reaches the business email, the WhatsApp prefill is correct, optionally a Lead appears in ERPNext.
7. **QA and launch.** Gate: Playwright screenshots at 4 sizes reviewed, Lighthouse 90+, clean link check, founder sign-off. Then domain, analytics, Google Business Profile, launch.

**Risks:** photography is the bottleneck, so book the shoot early. Keep 3D out of v1. Test heavy motion on a real mid-range Android. Logo permission takes time, and the site launches fine without the marquee.

**Review gates for the owner:** Gate 2 (`/styleguide`), Gate 4 (Sketch to Space on desktop, mobile and reduced motion), Gate 7 (pre-launch QA report). Between gates, decisions are logged in `docs/DECISIONS.md`.

---

## 13. Confirmed facts so far (from the owner, 21 Dec 2026)

**From the current flyer**

- Phones: +256 772 490009, +256 752 510005
- Email: kizitowoodworks@gmail.com
- Country: Uganda. The street address and area aren't confirmed yet.
- Services the flyer also lists: furniture repair and upholstery, kitchen and bath contracting.

**Clients named by the owner.** More will follow. Logos may be shown only with each client's permission.

- Capital Shoppers
- Marriott Kampala
- Gustro Bookshop (spelling to confirm)
- Aristoc Bookshop
- Theatre La Bonita (spelling to confirm)
- Pepsi

**Project media received.** About 40 photos and 20 WhatsApp videos:

- Kitchens, walk-in closets, wardrobes (including marble-effect fronts), fluted TV walls with LED, a slatted reception desk, conference tables, and door spraying in the workshop.
- Most videos are 360×640, too small for the hero, so a 1080p reshoot is needed.
- The current flyer's kitchen photo appears to be stock, so don't reuse it.

**Logo direction (round 3).** Keep all three flyer tools (hammer, screwdriver and drill) as precise geometric shapes in flat two-tone brushed gold. No cartoon shading. The owner asked for professional work.

- Hammer and screwdriver crossed, the drill centred, inside a measuring-tape ring.
- The Zodiak "Kizito" wordmark, with "Woodworks" inside a gold dimension line.
- Sources are in `brand/`. The `k-*` files are current; the `c*` files are parked round-1 explorations.
