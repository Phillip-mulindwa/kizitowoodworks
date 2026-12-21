# Kizito Woodworks

The website for Kizito Woodworks: bespoke furniture, kitchens, joinery and interiors in Uganda.

Built with Astro, GSAP and Lenis. The full brief is in docs/BRIEF.md.

## Run it

Needs Node 22.23.4 or newer (Astro 7).

```bash
npm install
npm run dev
```

`npm run dev` and `npm run build` first download the display fonts into `public/fonts/`. Their licence doesn't allow them in a public repository, so they are never committed. See docs/DECISIONS.md.

Set `SITE_URL` (for example `https://kizitowoodworks.com`) on the host once the domain is chosen.

## Change the content

Everything the site says comes from `src/content/`. Copy the `_TEMPLATE` file in a folder to start a new entry. Files starting with `_` are never published.

- **Contact details:** `src/content/settings.json`.
- **A project:** add a Markdown file to `src/content/projects/` with photos in `src/assets/projects/`. It only builds once `publishConsent: true` is set, which means the client agreed.
- **A material or board:** add a JSON file to `src/content/materials/`.
- **A client logo:** add the logo to `src/assets/clients/` and set `logo` and `permissionConfirmed: true` in `src/content/clients.json`, only after the client has agreed. The logo strip appears once five clients are confirmed.
