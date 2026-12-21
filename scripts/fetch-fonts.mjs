/**
 * Downloads the Fontshare webfonts (Zodiak, General Sans) into public/fonts/.
 *
 * Why a script: the repository is public, and the ITF Free Font License forbids
 * redistributing the font files through a public repository. Self-hosting them on
 * our own website is allowed (licence section 01), so we fetch them at build time
 * from Fontshare's official API and keep public/fonts/ out of git.
 *
 * If the download fails, the build continues and the site falls back to system serif/sans.
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';

const OUT = join(process.cwd(), 'public', 'fonts');
// file name on our site -> [family slug, weight, style]
const WANT = {
  'zodiak-400.woff2': ['zodiak', 400, 'normal'],
  'zodiak-400i.woff2': ['zodiak', 400, 'italic'],
  'zodiak-700.woff2': ['zodiak', 700, 'normal'],
  'general-sans-400.woff2': ['general-sans', 400, 'normal'],
  'general-sans-500.woff2': ['general-sans', 500, 'normal'],
  'general-sans-600.woff2': ['general-sans', 600, 'normal'],
};

const exists = (p) => access(p).then(() => true, () => false);

async function main() {
  await mkdir(OUT, { recursive: true });
  const missing = [];
  for (const f of Object.keys(WANT)) if (!(await exists(join(OUT, f)))) missing.push(f);
  if (!missing.length) return console.log('[fonts] all present');

  const q = ['zodiak@400,400i,700', 'general-sans@400,500,600'].map((f) => `f[]=${f}`).join('&');
  const css = await (await fetch(`https://api.fontshare.com/v2/css?${q}&display=swap`)).text();
  const faces = [...css.matchAll(/@font-face\s*{([\s\S]*?)}/g)].map(([, b]) => ({
    family: /font-family:\s*'([^']+)'/.exec(b)?.[1].toLowerCase().replace(/\s+/g, '-'),
    weight: Number(/font-weight:\s*(\d+)/.exec(b)?.[1]),
    style: /font-style:\s*(\w+)/.exec(b)?.[1],
    url: /url\('([^']+\.woff2)'\)/.exec(b)?.[1],
  }));

  for (const f of missing) {
    const [family, weight, style] = WANT[f];
    const face = faces.find((x) => x.family === family && x.weight === weight && x.style === style);
    if (!face?.url) { console.warn(`[fonts] not found in API response: ${f}`); continue; }
    const res = await fetch(face.url.startsWith('//') ? `https:${face.url}` : face.url);
    if (!res.ok) { console.warn(`[fonts] ${res.status} for ${f}`); continue; }
    await writeFile(join(OUT, f), Buffer.from(await res.arrayBuffer()));
    console.log(`[fonts] saved ${f}`);
  }
}

main().catch((e) => console.warn(`[fonts] skipped: ${e.message}. Falling back to system fonts.`));
