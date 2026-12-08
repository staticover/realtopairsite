// Fails if any visible copy has a dash or hyphen (- U+2010 U+2011 U+2012 U+2013 U+2014 U+2015 U+2212).
// Visible copy = text nodes, plus title, meta description, og/twitter text, alt, placeholder, aria-label, title attributes,
// option text, hidden form values, and JSON-LD text values. Code, URLs, slugs, class names and comments are ignored.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const DASH = /[-\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/;
const ENT = { mdash: '\u2014', ndash: '\u2013', minus: '\u2212', hyphen: '\u2010', dash: '\u2010', horbar: '\u2015', shy: '\u00AD' };
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi, (m, n) => (ENT[n.toLowerCase()] ?? m));

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (f === 'node_modules' || f === '.git' || f === 'tools' || f === 'src' || f === 'assets') continue;
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out); else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

function visibleStrings(html) {
  const found = [];
  // JSON-LD: check text values except URL like keys
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_, j) => {
    const walkJ = (v, k) => {
      if (typeof v === 'string') { if (!/^(@id|@context|@type|url|item|image|logo|telephone|href)$/.test(k || '')) found.push(['jsonld ' + k, v]); }
      else if (Array.isArray(v)) v.forEach((x) => walkJ(x, k));
      else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, x]) => walkJ(x, kk));
    };
    try { walkJ(JSON.parse(j)); } catch (e) { found.push(['jsonld parse error', String(e)]); }
    return '';
  });
  html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<noscript>[\s\S]*?<\/noscript>/gi, '');
  // attributes that show up as copy
  for (const m of html.matchAll(/<([a-z0-9]+)\b([^>]*)>/gi)) {
    const tag = m[1].toLowerCase(); const attrs = m[2];
    for (const a of attrs.matchAll(/\s(alt|placeholder|aria-label|title|data-error)="([^"]*)"/gi)) found.push([`${tag}[${a[1]}]`, a[2]]);
    if (tag === 'meta') {
      const nm = /(?:name|property)="([^"]+)"/.exec(attrs); const ct = /content="([^"]*)"/.exec(attrs);
      if (nm && ct && /^(description|og:title|og:description|og:site_name|twitter:.*)$/.test(nm[1])) found.push([`meta ${nm[1]}`, ct[1]]);
    }
    if (tag === 'input') { const t = /type="([^"]+)"/.exec(attrs); const v = /value="([^"]*)"/.exec(attrs); if (t && t[1] === 'hidden' && v) { if (!/^https?:/.test(v[1])) found.push(['hidden value', v[1]]); } }
  }
  // text nodes
  for (const t of html.replace(/<[^>]*>/g, '\u0000').split('\u0000')) if (t.trim()) found.push(['text', t]);
  return found;
}

const files = walk(ROOT);
let bad = 0;
for (const f of files) {
  for (const [where, raw] of visibleStrings(readFileSync(f, 'utf8'))) {
    const txt = decode(raw);
    if (DASH.test(txt)) { bad++; console.log(`DASH in ${relative(ROOT, f)} (${where}): ${txt.trim().slice(0, 140)}`); }
  }
}
console.log(`${files.length} HTML files checked, ${bad} dash problems.`);
process.exit(bad ? 1 : 0);
