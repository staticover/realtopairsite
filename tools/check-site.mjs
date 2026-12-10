// Offline site checks: internal links and anchors, hreflang reciprocity, canonical tags, tracking and call button on every page,
// one H1, unique titles, sitemap coverage.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const ORIGIN = 'https://www.topairllc.com';
const GTM = 'GTM-N6894XNM', GA4 = 'G-009VD2R82Y';
const problems = [];
const fail = (m) => problems.push(m);

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (['node_modules', '.git', 'tools', 'src'].includes(f)) continue;
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
const all = walk(ROOT);
const htmlFiles = all.filter((f) => f.endsWith('.html'));
const rel = (f) => relative(ROOT, f);
const pageUrl = (f) => { const r = '/' + rel(f); return r === '/index.html' ? '/' : r.endsWith('/index.html') ? r.slice(0, -10) : r; };
const pages = Object.fromEntries(htmlFiles.map((f) => [pageUrl(f), readFileSync(f, 'utf8')]));

function resolve(pathname) {
  if (existsSync(join(ROOT, pathname)) && statSync(join(ROOT, pathname)).isFile()) return pathname;
  const idx = join(pathname, 'index.html');
  if (pathname.endsWith('/') && existsSync(join(ROOT, idx))) return idx;
  return null;
}
const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

let linkCount = 0;
for (const [url, html] of Object.entries(pages)) {
  const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const m of body.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const v = m[1];
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(v)) {
      if (v.startsWith(ORIGIN)) { const u = v.slice(ORIGIN.length) || '/'; if (!resolve(u.split('#')[0])) fail(`${url}: absolute link to ${v} does not resolve`); }
      continue;
    }
    linkCount++;
    const [p, frag] = v.split('#');
    const target = p === '' ? url : p;
    const file = resolve(target);
    if (!file) { fail(`${url}: broken link ${v}`); continue; }
    if (frag) { const t = file.endsWith('.html') ? readFileSync(join(ROOT, file), 'utf8') : ''; if (!idsOf(t).has(frag)) fail(`${url}: missing anchor #${frag} in ${file}`); }
  }
}

const hre = (html) => Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
const titles = new Map();
let content = 0;
for (const [url, html] of Object.entries(pages)) {
  if (url === '/404.html') {
    if (!html.includes(GTM) || !html.includes(GA4)) fail(`${url}: tracking missing`);
    if (!html.includes('href="tel:+19193515082"')) fail('404: no call button');
    continue;
  }
  content++;
  const lang = /<html lang="([a-z]+)"/.exec(html)?.[1];
  const canon = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
  const h = hre(html);
  if (canon !== ORIGIN + url) fail(`${url}: canonical ${canon} is not self`);
  if (!['en', 'es', 'x-default'].every((k) => h[k])) fail(`${url}: hreflang set incomplete ${JSON.stringify(h)}`);
  if (h[lang] !== ORIGIN + url) fail(`${url}: hreflang ${lang} does not point at self`);
  if (h['x-default'] !== h.en) fail(`${url}: x-default is not the English URL`);
  const otherLang = lang === 'en' ? 'es' : 'en';
  const op = h[otherLang]?.slice(ORIGIN.length);
  const oh = pages[op] ? hre(pages[op]) : null;
  if (!oh) fail(`${url}: ${otherLang} alternate ${h[otherLang]} has no page`);
  else {
    if (oh[lang] !== ORIGIN + url) fail(`${url}: not reciprocal, ${op} points back to ${oh[lang]}`);
    if (new RegExp(`<html lang="${otherLang}"`).test(pages[op]) === false) fail(`${op}: html lang should be ${otherLang}`);
  }
  // switch link goes to the matching page
  if (!new RegExp(`<a class="lang-btn" href="${op}" hreflang="${otherLang}"`).test(html)) fail(`${url}: EN/ES switch does not link to ${op}`);
  // tracking
  const headPart = html.split('</head>')[0];
  if (!headPart.includes(`'dataLayer','${GTM}'`)) fail(`${url}: GTM head snippet missing`);
  if (!headPart.includes(`gtag/js?id=${GA4}`) || !headPart.includes(`gtag('config', '${GA4}')`)) fail(`${url}: GA4 snippet missing`);
  if (!/<body>\s*<!-- Google Tag Manager \(noscript\) -->\s*<noscript><iframe src="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=GTM-N6894XNM"/.test(html)) fail(`${url}: GTM noscript not right after <body>`);
  if (headPart.indexOf('charset') > headPart.indexOf('googletagmanager')) fail(`${url}: charset must come before the GTM snippet`);
  if (!html.includes('window.topairTrackLead = topairTrackLead')) fail(`${url}: lead tracking script missing`);
  // call buttons
  if (!html.includes('class="call-bar" href="tel:+19193515082"')) fail(`${url}: sticky call bar missing`);
  if (!/class="btn btn-red btn-call"[^>]*>/.test(html) || !/<a href="tel:\+19193515082" class="btn btn-red btn-call"/.test(html)) fail(`${url}: hero call button missing`);
  if ((html.match(/href="tel:/g) || []).some(() => false)) {}
  for (const t of html.matchAll(/href="(tel:[^"]+)"/g)) if (t[1] !== 'tel:+19193515082') fail(`${url}: unexpected tel link ${t[1]}`);
  // form
  if (!html.includes('id="estimate-form"') || !html.includes('formspree.io/f/xdajezgl')) fail(`${url}: estimate form missing`);
  // basics
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${url}: ${h1s} h1 tags`);
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1];
  const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1];
  if (!title) fail(`${url}: no title`); else { if (titles.has(title)) fail(`${url}: duplicate title with ${titles.get(title)}`); titles.set(title, url); }
  if (!desc || desc.length < 70 || desc.length > 175) fail(`${url}: meta description length ${desc?.length}`);
  if (/licensed/i.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(`${url}: contains "licensed"`);
  if (/licenciad/i.test(html)) fail(`${url}: contains "licenciado"`);
  if (/cotizaci/i.test(html)) fail(`${url}: contains "cotizaci" (use estimado)`);
  if (/<script type="application\/ld\+json">/.test(html) === false) fail(`${url}: no JSON-LD`);
}

// sitemap and robots
const sm = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const url of Object.keys(pages)) if (url !== '/404.html' && !locs.includes(ORIGIN + url)) fail(`sitemap missing ${url}`);
for (const l of locs) if (!pages[l.slice(ORIGIN.length)]) fail(`sitemap lists ${l} with no page`);
const altBlocks = sm.split('<url>').slice(1);
for (const b of altBlocks) if (!/hreflang="en"/.test(b) || !/hreflang="es"/.test(b) || !/hreflang="x-default"/.test(b)) fail('sitemap url without full alternates');
const robots = readFileSync(join(ROOT, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail('robots.txt sitemap line wrong');
for (const f of ['assets/site.css', 'assets/site.js', 'assets/logo.webp', 'assets/logo-small.webp', 'assets/favicon.png']) if (!existsSync(join(ROOT, f))) fail(`missing ${f}`);


// redirects: every old URL in config is covered by a 301 to an existing new page, and no old URL is in the sitemap
import { PAGES } from '../src/config.mjs';
const rd = existsSync(join(ROOT, '_redirects')) ? readFileSync(join(ROOT, '_redirects'), 'utf8') : '';
const rules = rd.split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trim().split(/\s+/));
let oldCount = 0;
for (const def of PAGES) for (const l of ['en', 'es']) {
  if (!def.old || !def.old[l]) continue;
  oldCount++;
  for (const from of [def.old[l], def.old[l].replace(/\/$/, '')]) {
    const r = rules.find((x) => x[0] === from);
    if (!r) fail(`_redirects: no rule for ${from}`);
    else { if (r[1] !== def[l] || r[2] !== '301') fail(`_redirects: ${from} should 301 to ${def[l]}, got ${r[1]} ${r[2]}`); }
  }
  if (!pages[def[l]]) fail(`new URL ${def[l]} has no page`);
  if (pages[def.old[l]]) fail(`old URL ${def.old[l]} still has a page`);
  if (locs.includes(ORIGIN + def.old[l])) fail(`sitemap still lists old ${def.old[l]}`);
}
for (const [url, html] of Object.entries(pages)) for (const def of PAGES) for (const l of ['en', 'es']) {
  if (def.old && def.old[l] && new RegExp(`(?:href|content)="(?:${ORIGIN})?${def.old[l]}[#"]`).test(html)) fail(`${url}: still links to old URL ${def.old[l]}`);
}
console.log(`${oldCount} old URLs checked against _redirects.`);

// keyword placement: each service and city page has its keyword in the H1, the first paragraph after it, an H2, the slug and an img alt
const KW = {
  'ac-repair': { en: 'AC repair in Smithfield, NC', es: 'reparación de aire acondicionado en Smithfield, NC', slug: ['ac-repair-smithfield-nc', 'reparacion-de-aire-acondicionado-smithfield-nc'] },
  'ac-installation': { en: 'AC installation in Smithfield, NC', es: 'instalación de aire acondicionado en Smithfield, NC', slug: ['ac-installation-smithfield-nc', 'instalacion-de-aire-acondicionado-smithfield-nc'] },
  'heating-repair': { en: 'heating repair in Smithfield, NC', es: 'reparación de calefacción en Smithfield, NC', slug: ['heating-repair-smithfield-nc', 'reparacion-de-calefaccion-smithfield-nc'] },
  'hvac-maintenance': { en: 'HVAC maintenance in Smithfield, NC', es: 'mantenimiento de aire y calefacción en Smithfield, NC', slug: ['hvac-maintenance-smithfield-nc', 'mantenimiento-de-aire-y-calefaccion-smithfield-nc'] },
};
for (const c of ['Clayton', 'Smithfield', 'Garner']) KW[c.toLowerCase()] = { en: `HVAC service in ${c}, NC`, es: `servicio de aire acondicionado y calefacción en ${c}, NC`, slug: [`hvac-service-${c.toLowerCase()}-nc`, `servicio-de-aire-acondicionado-y-calefaccion-${c.toLowerCase()}-nc`] };
const strip = (s) => s.replace(/<[^>]*>/g, '');
for (const def of PAGES) {
  const k = KW[def.id]; if (!k) continue;
  for (const [i, l] of ['en', 'es'].entries()) {
    const html = pages[def[l]]; if (!html) continue;
    const kw = k[l].toLowerCase();
    const has = (t) => strip(t).toLowerCase().includes(kw);
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)?.[1] || '';
    const para = /<\/h1>\s*<p class="lede">([\s\S]*?)<\/p>/.exec(html)?.[1] || '';
    const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1]);
    const alts = [...html.matchAll(/<img[^>]*\salt="([^"]*)"/g)].map((m) => m[1]);
    if (!has(h1)) fail(`${def[l]}: keyword "${k[l]}" not in H1`);
    if (!has(para)) fail(`${def[l]}: keyword not in first paragraph`);
    if (!h2s.some(has)) fail(`${def[l]}: keyword not in any H2`);
    if (!alts.some(has)) fail(`${def[l]}: keyword not in any img alt`);
    if (!def[l].includes(k.slug[i])) fail(`${def[l]}: slug does not contain ${k.slug[i]}`);
    for (const [name, v] of [['H1', h1], ['paragraph', para]]) if ((strip(v).toLowerCase().split(kw).length - 1) > 1) fail(`${def[l]}: keyword repeated in ${name}`);
    if (alts.filter(has).length !== 1) fail(`${def[l]}: keyword should be in exactly one alt, found ${alts.filter(has).length}`);
  }
}
console.log('Keyword placement checked on service and city pages.');

console.log(`${content} content pages, ${Object.keys(pages).length} HTML files, ${linkCount} internal links checked, ${locs.length} sitemap URLs.`);
if (problems.length) { console.log(problems.map((p) => 'PROBLEM ' + p).join('\n')); process.exit(1); }
console.log('All site checks passed.');
