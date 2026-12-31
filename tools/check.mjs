// Checks that every photo, credit, place and translation is complete.
import { readFileSync, existsSync } from 'node:fs';
const root = new URL('..', import.meta.url);
const src = readFileSync(new URL('assets/js/data.js', root), 'utf8');
const { PHOTO, PL, SEAS, DIV, I18N, GALLERY } = new Function(src + ';return { PHOTO, PL, SEAS, DIV, I18N, GALLERY }')();
const html = readFileSync(new URL('index.html', root), 'utf8');
const bad = [];
for (const [id, p] of Object.entries(PHOTO)) {
  for (const f of [`${id}.webp`, `${id}-s.webp`]) if (!existsSync(new URL(`assets/img/${f}`, root))) bad.push(`Missing file: ${f}`);
  if (!p[2] || !p[4] || !p[5] || !p[6]) bad.push(`Incomplete credit or description: ${id}`);
}
const ids = new Set(PL.map(p => p[0])), divs = new Set(DIV.map(d => d[0]));
for (const p of PL) if (!divs.has(p[1])) bad.push(`Unknown division for ${p[0]}`);
for (const s of SEAS) { if (!PHOTO[s[6]]) bad.push(`Season photo missing: ${s[6]}`); for (const i of s[7]) if (!ids.has(i)) bad.push(`Unknown place in season: ${i}`); }
for (const g of GALLERY) if (!PHOTO[g]) bad.push(`Gallery photo missing: ${g}`);
for (const [, k] of html.matchAll(/data-t="([^"]+)"/g)) if (!I18N[k] || I18N[k].some(v => !v)) bad.push(`Missing text: ${k}`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`OK: ${Object.keys(PHOTO).length} photos, ${PL.length} places, ${Object.keys(I18N).length} texts.`);
