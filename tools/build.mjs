// Tiny no dependency static site generator for topairllc.com.
// Run: node tools/build.mjs   (writes plain static HTML into the repo; Netlify needs no build step)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PAGES, SERVICE_IDS, CITY_IDS, CITY_CARD_IDS, FOOTER_CHILD_IDS, TOWNS, TOWN_PAGE } from '../src/config.mjs';
import * as EN from '../src/content-en.mjs';
import * as ES from '../src/content-es.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const L = { en: { ...EN, PAGES: EN.PAGES_EN }, es: { ...ES, PAGES: ES.PAGES_ES } };
const byId = Object.fromEntries(PAGES.map((p) => [p.id, p]));
const abs = (path) => SITE.origin + path;
const urlOf = (id, lang) => byId[id][lang];

const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Content strings are trusted HTML written in src/. {{id|text}} becomes an internal link.
const rich = (s, lang) => String(s).replace(/\{\{([a-z-]+)\|([^}]+)\}\}/g, (_, id, text) => `<a href="${urlOf(id, lang)}">${text}</a>`);

const PHONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>';

// ---- Tracking, kept identical to the approved tracking patch (commit e2712a9) ----
const GTM_HEAD = `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${SITE.gtm}');</script>
<!-- End Google Tag Manager -->
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', '${SITE.ga4}');
</script>`;
const GTM_BODY = `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${SITE.gtm}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;
const TRACK_SCRIPT = String.raw`<script>
  // LEAD TRACKING (GA4 generate_lead for call clicks and successful estimate form sends)
  (function () {
    function topairTrackLead(method, phone, linkUrl) {
      var params = { method: method, page_path: location.pathname, page_language: document.documentElement.lang || "en", transport_type: "beacon" };
      var dl = { event: "generate_lead", lead_method: method, page_path: location.pathname, page_language: params.page_language };
      if (phone) { params.phone_number = phone; dl.phone_number = phone; }
      if (linkUrl) { params.link_url = linkUrl; dl.link_url = linkUrl; }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(dl);
      if (typeof gtag === "function") {
        gtag("event", "generate_lead", params);
        if (method === "call") {
          var callParams = { phone_number: phone, link_url: linkUrl || "", page_path: location.pathname, page_language: params.page_language, transport_type: "beacon" };
          gtag("event", "phone_call_click", callParams);
        }
      }
    }
    window.topairTrackLead = topairTrackLead;

    // One delegated listener so every tel: link counts, including links recreated later
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
      if (!a) return;
      var digits = (a.getAttribute("href") || "").replace(/\D/g, "");
      if (digits.length === 11 && digits.charAt(0) === "1") digits = digits.slice(1);
      topairTrackLead("call", digits, a.getAttribute("href"));
    }, true);
  })();
</script>`;

// ---- Structured data (real facts only: name, phone, url, areas served) ----
function businessNode() {
  return {
    '@type': 'HVACBusiness', '@id': abs('/') + '#business',
    name: SITE.name, url: abs('/'), telephone: SITE.phoneE164,
    image: abs('/assets/logo.png'), logo: abs('/assets/logo.png'),
    description: 'Locally owned and operated heating and cooling company based in Smithfield, NC.',
    areaServed: TOWNS.map((t) => ({ '@type': 'City', name: `${t}, NC` })),
  };
}
function jsonLd(def, lang, name) {
  const u = L[lang];
  const graph = [businessNode()];
  if (def.type !== 'home') {
    const trail = [{ name: u.PAGE_NAMES.home, url: urlOf('home', lang) }];
    if (def.parent) trail.push({ name: u.PAGE_NAMES[def.parent], url: urlOf(def.parent, lang) });
    trail.push({ name, url: def[lang] });
    const crumbs = trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.url) }));
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs });
  }
  if (def.type === 'service' || def.type === 'parent') {
    graph.push({ '@type': 'Service', name, serviceType: name, url: abs(def[lang]), provider: { '@id': abs('/') + '#business' }, areaServed: ['Smithfield', 'Clayton', 'Garner'].map((c) => ({ '@type': 'City', name: `${c}, NC` })) });
  }
  if (def.type === 'city') {
    graph.push({ '@type': 'Service', name: L[lang].PAGES[def.id].h1, url: abs(def[lang]), provider: { '@id': abs('/') + '#business' }, areaServed: { '@type': 'City', name: `${def.city}, NC` } });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
}

// ---- Shared pieces ----
function head(def, lang, page) {
  const u = L[lang];
  const other = lang === 'en' ? 'es' : 'en';
  const canon = abs(def[lang]);
  const title = attr(page.title);
  const desc = attr(page.desc);
  return `<!DOCTYPE html>
<html lang="${u.UI.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
${GTM_HEAD}
<title>${title}</title>
<meta name="description" content="${desc}" />
<link rel="canonical" href="${canon}" />
<link rel="alternate" hreflang="en" href="${abs(def.en)}" />
<link rel="alternate" hreflang="es" href="${abs(def.es)}" />
<link rel="alternate" hreflang="x-default" href="${abs(def.en)}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${SITE.name}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />
<meta property="og:url" content="${canon}" />
<meta property="og:image" content="${abs('/assets/logo.png')}" />
<meta property="og:locale" content="${u.UI.ogLocale}" />
<meta name="twitter:card" content="summary" />
<meta name="theme-color" content="#0D1B3E" />
<link rel="icon" type="image/png" href="/assets/favicon.png" />
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,700;0,800;0,900;1,700&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css" />
${jsonLd(def, lang, L[lang].PAGE_NAMES[def.id])}
</head>`;
}

function nav(def, lang) {
  const u = L[lang];
  const U = u.UI;
  const home = urlOf('home', lang);
  const est = def.type === 'notfound' ? home + '#estimate' : '#estimate';
  const svc = SERVICE_IDS.map((id) => `<li><a href="${urlOf(id, lang)}">${u.PAGE_NAMES[id]}</a></li>`).join('');
  const cty = CITY_IDS.map((id) => `<li><a href="${urlOf(id, lang)}">${u.PAGE_NAMES[id]}</a></li>`).join('');
  const toggle = (l) => (l === lang
    ? `<span class="lang-btn active" aria-current="true">${l.toUpperCase()}</span>`
    : `<a class="lang-btn" href="${def[l]}" hreflang="${l}" lang="${l}" title="${attr(L[lang].UI.switchTitle)}">${l.toUpperCase()}</a>`);
  const mtoggle = (l) => (l === lang
    ? `<span class="mobile-lang-btn active" aria-current="true">${l.toUpperCase()}</span>`
    : `<a class="mobile-lang-btn" href="${def[l]}" hreflang="${l}" lang="${l}" title="${attr(L[lang].UI.switchTitle)}">${l.toUpperCase()}</a>`);
  return `<a class="skip-link" href="#main">${U.skip}</a>
<nav aria-label="Main">
  <a href="${home}" class="nav-logo">
    <img src="/assets/logo-small.webp" width="46" height="46" alt="${attr(L[lang].PAGES[def.id]?.logoAlt || 'Top Air HVAC logo')}" />
    <div class="nav-logo-text">Top Air<span>${U.brandSub}</span></div>
  </a>
  <ul class="nav-links">
    <li class="has-sub"><a href="${home}#services">${U.navServices}</a><ul class="sub">${svc}</ul></li>
    <li class="has-sub"><a href="${home}#area">${U.navAreas}</a><ul class="sub">${cty}</ul></li>
    <li><a href="${home}#about">${U.navAbout}</a></li>
    <li><a href="${est}">${U.navEstimate}</a></li>
    <li><a href="tel:${SITE.phoneE164}" class="nav-cta">${U.navCall}</a></li>
  </ul>
  <div style="display:flex;align-items:center;gap:0.75rem;">
    <div class="lang-toggle">${toggle('en')}${toggle('es')}</div>
    <button class="hamburger" id="hamburger" type="button" aria-label="${attr(U.menuLabel)}" aria-controls="mobile-menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</nav>

<div class="mobile-menu" id="mobile-menu">
  <div class="mobile-lang">${mtoggle('en')}${mtoggle('es')}</div>
  <div class="mm-label">${U.mmServices}</div>
  ${SERVICE_IDS.map((id) => `<a href="${urlOf(id, lang)}">${u.PAGE_NAMES[id]}</a>`).join('\n  ')}
  <div class="mm-label">${U.mmAreas}</div>
  ${CITY_IDS.map((id) => `<a href="${urlOf(id, lang)}">${u.PAGE_NAMES[id]}</a>`).join('\n  ')}
  <div class="mm-label">${U.mmMore}</div>
  <a href="${home}#about">${U.navAbout}</a>
  <a href="${est}">${U.navEstimate}</a>
  <a href="tel:${SITE.phoneE164}" class="mm-call">${U.callLabel}</a>
</div>`;
}

function estimateForm(def, lang) {
  const F = L[lang].UI.form;
  const pre = def.formService || '';
  const city = def.type === 'city' ? def.city : '';
  const opts = F.options.map(([v, t]) => `<option value="${attr(v)}"${v === pre ? ' selected' : ''}>${t}</option>`).join('\n            ');
  return `<section id="estimate">
  <div class="estimate-inner">
    <div class="estimate-badge">${F.badge}</div>
    <h2 class="section-label" style="text-align:left;font-size:clamp(1.8rem,5vw,2.8rem);">${F.title}</h2>
    <div class="rule" style="margin-left:0;margin-right:0;margin-bottom:0.75rem;"></div>
    <p class="estimate-sub">${F.sub}</p>
    ${langNote(def, lang, 'form')}

    <form id="estimate-form" action="${SITE.formAction}" method="POST" data-error="${attr(F.error)}">
      <input type="hidden" name="_subject" value="New estimate request from topairllc.com" />
      <input type="hidden" name="page" value="${abs(def[lang])}" />
      <input type="hidden" name="language" value="${lang === 'en' ? 'English' : 'Spanish'}" />
      <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <div class="form-row">
        <div class="form-group">
          <label for="f-first">${F.first}</label>
          <input type="text" id="f-first" name="first_name" placeholder="${attr(F.phFirst)}" autocomplete="given-name" required />
        </div>
        <div class="form-group">
          <label for="f-last">${F.last}</label>
          <input type="text" id="f-last" name="last_name" placeholder="${attr(F.phLast)}" autocomplete="family-name" required />
        </div>
      </div>
      <div class="form-group">
        <label for="f-phone">${F.phone}</label>
        <input type="tel" id="f-phone" name="phone" placeholder="${attr(F.phPhone)}" autocomplete="tel" required />
      </div>
      <div class="form-group">
        <label for="f-email">${F.email}</label>
        <input type="email" id="f-email" name="email" placeholder="${attr(F.phEmail)}" autocomplete="email" />
      </div>
      <div class="form-group">
        <label for="f-city">${F.city}</label>
        <input type="text" id="f-city" name="city" placeholder="${attr(F.phCity)}"${city ? ` value="${city}"` : ''} />
      </div>
      <div class="form-group">
        <label for="f-service">${F.service}</label>
        <select id="f-service" name="service" required>
          <option value=""${pre ? '' : ' selected'} disabled>${F.select}</option>
            ${opts}
        </select>
      </div>
      <div class="form-group">
        <label for="f-message">${F.more}</label>
        <textarea id="f-message" name="message" placeholder="${attr(F.phMore)}"></textarea>
      </div>
      <div class="form-submit">
        <button type="submit" class="btn btn-red">${F.submit}</button>
      </div>
      <p class="form-note">${F.note}</p>
    </form>

    <div class="form-success" id="form-success">
      <div class="check" aria-hidden="true">&#10003;</div>
      <h3 style="font-family:'Barlow Condensed',sans-serif;font-size:2rem;font-weight:900;color:var(--navy);">${F.okTitle}</h3>
      <p style="color:#4A5568;margin-top:0.5rem;">${F.okText}</p>
      <a href="tel:${SITE.phoneE164}" class="btn btn-red" style="display:inline-block;margin-top:1.25rem;">${L[lang].UI.callLabel}</a>
    </div>
  </div>
</section>`;
}

// Small language note: on Spanish pages "Hablamos español...", on English pages "Se habla español" linking to the Spanish version of the same page
const langNote = (def, lang, place) => {
  const text = L[lang].UI.spanishLine;
  const target = def.type === 'notfound' ? '/es/' : def.es;
  return lang === 'es'
    ? `<p class="lang-note lang-note-${place}"><span lang="es">${text}</span></p>`
    : `<p class="lang-note lang-note-${place}"><a href="${target}" hreflang="es" lang="es">${text}</a></p>`;
};

function callBand(def, lang) {
  const U = L[lang].UI;
  return `<div class="call-band">
  <div class="call-band-inner">
    <h2>${U.callBand.h}</h2>
    <a href="tel:${SITE.phoneE164}" class="call-number">${SITE.phoneDisplay}</a>
    <p>${U.callBand.p}</p>
    ${langNote(def, lang, 'band')}
  </div>
</div>`;
}

function footer(def, lang) {
  const u = L[lang];
  const F = u.UI.footer;
  const link = (id) => `<a href="${urlOf(id, lang)}">${u.PAGE_NAMES[id]}</a>`;
  return `<footer>
  <p>${F.copy}</p>
  <p style="margin-top:0.35rem;">${F.serving}</p>
  <div class="footer-links" aria-label="${attr(F.servicesHead)}">${SERVICE_IDS.map(link).join('')}</div>
  <div class="footer-links" aria-label="${attr(F.childrenHead)}">${FOOTER_CHILD_IDS.map(link).join('')}</div>
  <div class="footer-links" aria-label="${attr(F.areasHead)}">${CITY_IDS.map(link).join('')}<a href="${def[lang === 'en' ? 'es' : 'en']}" hreflang="${lang === 'en' ? 'es' : 'en'}" lang="${lang === 'en' ? 'es' : 'en'}">${lang === 'en' ? 'Español' : 'English'}</a></div>
  <p style="margin-top:0.75rem;"><a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a></p>
  <p class="footer-built">${F.built}</p>
</footer>`;
}

const callBar = (lang) => `<a class="call-bar" href="tel:${SITE.phoneE164}" aria-label="${attr(L[lang].UI.callLabel)}">${PHONE_ICON}<span>${L[lang].UI.callLabel}</span></a>`;
const heroButtons = (lang) => `<div class="hero-btns">
        <a href="tel:${SITE.phoneE164}" class="btn btn-red btn-call">${PHONE_ICON}<span>${L[lang].UI.callLabel}</span></a>
        <a href="#estimate" class="btn btn-outline">${L[lang].UI.freeEstimate}</a>
      </div>`;

function shell(def, lang, page, main) {
  return `${head(def, lang, page)}
<body>
${GTM_BODY}

${nav(def, lang)}

<main id="main">
${main}
</main>

${callBand(def, lang)}

${footer(def, lang)}

${callBar(lang)}

<script src="/assets/site.js" defer></script>
${TRACK_SCRIPT}
</body>
</html>
`;
}

const steps = (lang) => { const U = L[lang].UI; return `<section class="section section-dark">
  <div class="section-inner wide">
    <h2 class="h2">${U.stepsTitle}</h2>
    <div class="rule"></div>
    <div class="steps">
      ${U.steps.map((s) => `<div class="step"><h3>${s.h}</h3><p>${s.p}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>`; };

const faq = (items, lang) => items.map((f) => `<details><summary>${f.q}</summary><div class="faq-a">${rich(f.a, lang)}</div></details>`).join('\n      ');
const cityTags = (lang, ids = CITY_IDS) => ids.map((id) => `<a class="area-tag" href="${urlOf(id, lang)}">${L[lang].PAGE_NAMES[id]}</a>`).join('');

function crumbs(def, lang, name) {
  const u = L[lang];
  const mid = def.parent ? `<a href="${urlOf(def.parent, lang)}">${u.PAGE_NAMES[def.parent]}</a><span aria-hidden="true">&rsaquo;</span>` : '';
  return `<div class="crumbs"><a href="${urlOf('home', lang)}">${u.UI.homeCrumb}</a><span aria-hidden="true">&rsaquo;</span>${mid}${name}</div>`;
}
function pageHero(def, lang, p, name) {
  return `<section class="page-hero">
  <div class="hero-glow-red"></div>
  <div class="hero-glow-blue"></div>
  <div class="page-hero-inner">
    ${crumbs(def, lang, name)}
    <p class="eyebrow">${p.eyebrow}</p>
    <h1>${p.h1}</h1>
    <p class="lede">${p.lede}</p>
    ${heroButtons(lang)}
    ${langNote(def, lang, 'hero')}
  </div>
</section>`;
}

function homeMain(def, lang) {
  const u = L[lang]; const U = u.UI; const p = u.PAGES.home;
  const accent = lang === 'en' ? 'Don\'t<br><span class="accent">Sweat</span> It.' : 'No Se<br><span class="accent">Preocupe.</span>';
  const cards = p.cards.map((c) => c.id
    ? `<a class="service-card" href="${urlOf(c.id, lang)}"><h3>${c.t}</h3><p>${u.SERVICE_BLURB[c.id]}</p><span class="more">${U.learnMore} &rarr;</span></a>`
    : `<div class="service-card"><h3>${c.t}</h3><p>${c.p}</p></div>`).join('\n    ');
  const tags = TOWNS.map((t) => TOWN_PAGE[t] ? `<a class="area-tag" href="${urlOf(TOWN_PAGE[t], lang)}">${t}</a>` : `<span class="area-tag">${t}</span>`).join('');
  return `<section id="hero">
  <div class="hero-bg"></div>
  <div class="hero-overlay"></div>
  <div class="hero-glow-red"></div>
  <div class="hero-glow-blue"></div>
  <div class="hero-content">
    <img src="/assets/logo.webp" width="600" height="600" alt="Top Air HVAC logo" class="hero-logo" fetchpriority="high" />
    <h1 class="hero-eyebrow hero-eyebrow-h1">${p.h1}</h1>
    <p class="hero-headline">${accent}</p>
    <p class="hero-tagline">${p.tagline}</p>
    ${heroButtons(lang)}
    ${langNote(def, lang, 'hero')}
  </div>
</section>

<div class="trust-bar">
  ${p.trust.map((t) => `<div class="trust-item">${t}</div>`).join('\n  ')}
</div>

<section id="services">
  <h2 class="section-label">${p.servicesLabel}</h2>
  <div class="rule"></div>
  <div class="services-grid">
    ${cards}
  </div>
</section>

<section id="about">
  <div class="about-inner">
    <div class="about-logo-wrap">
      <img src="/assets/logo.webp" width="600" height="600" alt="" loading="lazy" />
    </div>
    <div class="about-text">
      <h2 class="section-label" style="text-align:left;color:var(--white);">${p.aboutLabel}</h2>
      <div class="rule" style="margin-left:0;margin-right:0;margin-bottom:1.75rem;"></div>
      ${p.about.map((t) => `<p>${t}</p>`).join('\n      ')}
      <a href="#estimate" class="btn btn-red">${U.getEstimate}</a>
      <div class="about-stats">
        ${p.stats.map(([n, s, l]) => `<div class="stat"><div class="stat-num">${n}<span>${s}</span></div><div class="stat-label">${l}</div></div>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

<section id="area">
  <h2 class="section-label">${p.areaLabel}</h2>
  <div class="rule" style="background:var(--blue);"></div>
  <div class="area-inner">
    <div class="area-map">
      <iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d208096!2d-78.33!3d35.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ace29f1b0c7fc3%3A0x3c8c1b2e!2sSmithfield%2C%20NC!5e1!3m2!1sen!2sus!4v1"
        allowfullscreen title="Top Air HVAC service area map"></iframe>
    </div>
    <div class="area-text">
      <h2>${p.areaH2}</h2>
      <p>${p.areaP}</p>
      <div class="area-tags">${tags}</div>
      <p style="font-size:0.85rem;">${p.areaNote}</p>
      <div class="area-cta">
        <a href="#estimate" class="btn btn-navy">${U.getEstimate}</a>
      </div>
    </div>
  </div>
</section>

${estimateForm(def, lang)}

<div id="map-section">
  <iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52087!2d-78.3369!3d35.5071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ace29f1b0c7fc3%3A0x3c8c1b2e!2sSmithfield%2C%20NC!5e1!3m2!1sen!2sus!4v1"
    allowfullscreen title="Top Air HVAC, Smithfield NC map"></iframe>
</div>`;
}

function serviceMain(def, lang) {
  const u = L[lang]; const U = u.UI; const p = u.PAGES[def.id]; const name = u.PAGE_NAMES[def.id];
  const rel = p.related.map((id) => `<li><a href="${urlOf(id, lang)}">${u.PAGE_NAMES[id]}</a></li>`).join('');
  const middle = def.type === 'parent'
    ? `<h2 class="h2" style="margin-top:2.25rem;">${p.childrenTitle}</h2>
    <div class="rule"></div>
    <div class="link-cards" style="margin-top:0;">
      ${p.children.map((id) => `<a class="service-card" href="${urlOf(id, lang)}"><h3>${u.PAGE_NAMES[id]}</h3><p>${u.SERVICE_BLURB[id]}</p><span class="more">${U.learnMore} &rarr;</span></a>`).join('\n      ')}
    </div>`
    : `<h2 class="h2" style="margin-top:2.25rem;">${p.signsTitle}</h2>
    <div class="rule"></div>
    <ul class="check-list">${p.signs.map((s) => `<li>${s}</li>`).join('')}</ul>`;
  return `${pageHero(def, lang, p, name)}

<section class="section section-light">
  <div class="section-inner prose">
    ${p.intro.map((t) => `<p>${rich(t, lang)}</p>`).join('\n    ')}
    ${middle}
    ${p.safety ? `<div class="note safety">${p.safety}</div>` : ''}
    <div class="note">${p.note}</div>
  </div>
</section>

<section class="section section-white">
  <div class="section-inner prose">
    <h2 class="h2">${p.doTitle}</h2>
    <div class="rule"></div>
    <ul class="check-list">${p.doList.map((s) => `<li>${s}</li>`).join('')}</ul>
    <h2 class="h2" style="margin-top:2.25rem;">${U.otherTownsTitle}</h2>
    <div class="rule" style="background:var(--blue);"></div>
    <div class="area-tags" style="margin-top:0;">${cityTags(lang)}</div>
    <p style="margin-top:1rem;">${U.serveAll}</p>
  </div>
</section>

${steps(lang)}

<section class="section section-white">
  <div class="section-inner faq">
    <h2 class="h2">${U.faqTitle}</h2>
    <div class="rule"></div>
    ${faq(p.faq, lang)}
    <div class="related"><h3>${U.relatedServices}</h3><ul>${rel}</ul></div>
  </div>
</section>

${estimateForm(def, lang)}`;
}

function cityMain(def, lang) {
  const u = L[lang]; const U = u.UI; const p = u.PAGES[def.id]; const name = u.PAGE_NAMES[def.id];
  const cards = CITY_CARD_IDS.map((id) => `<a class="service-card" href="${urlOf(id, lang)}"><h3>${u.SERVICE_CARD_TITLE[id]}</h3><p>${p.blocks[id]}</p><span class="more">${U.learnMore} &rarr;</span></a>`).join('\n      ');
  return `${pageHero(def, lang, p, name)}

<section class="section section-light">
  <div class="section-inner prose">
    ${p.intro.map((t) => `<p>${rich(t, lang)}</p>`).join('\n    ')}
  </div>
</section>

<section class="section section-white">
  <div class="section-inner wide">
    <h2 class="h2">${U.servicesInTown(def.city)}</h2>
    <div class="rule"></div>
    <div class="link-cards" style="margin-top:0;">
      ${cards}
    </div>
  </div>
</section>

${steps(lang)}

<section class="section section-light">
  <div class="section-inner faq">
    <h2 class="h2">${U.faqTitle}</h2>
    <div class="rule"></div>
    ${faq(p.faq, lang)}
    <h2 class="h2" style="margin-top:2.5rem;">${U.otherTownsTitle}</h2>
    <div class="rule" style="background:var(--blue);"></div>
    <div class="area-tags" style="margin-top:0;">${cityTags(lang, p.nearby)}</div>
    <p style="margin-top:1rem;color:#3B4660;">${U.serveAll}</p>
  </div>
</section>

${estimateForm(def, lang)}`;
}

function notFound() {
  const lang = 'en'; const U = L.en.UI;
  const def = { id: 'notfound', type: 'notfound', en: '/404.html', es: '/es/' };
  const page = { title: `${U.nf.title} | ${SITE.name}`, desc: U.nf.p };
  const h = head(def, lang, page)
    .replace(/<link rel="canonical"[^>]*>\n/, '').replace(/<link rel="alternate"[^>]*>\n/g, '').replace(/<meta property="og:url"[^>]*>\n/, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n/, '<meta name="robots" content="noindex" />\n');
  const es = L.es.UI.nf;
  const main = `<section class="page-hero">
  <div class="hero-glow-red"></div>
  <div class="hero-glow-blue"></div>
  <div class="page-hero-inner">
    <p class="eyebrow">404</p>
    <h1>${U.nf.h1}</h1>
    <p class="lede">${U.nf.p}</p>
    <div class="hero-btns">
      <a href="tel:${SITE.phoneE164}" class="btn btn-red btn-call">${PHONE_ICON}<span>${U.callLabel}</span></a>
      <a href="/" class="btn btn-outline">${U.nf.home}</a>
    </div>
    ${langNote(def, lang, 'hero')}
    <p class="lede" lang="es">${es.p} <a href="/es/" style="color:#fff;text-decoration:underline;">${es.home}</a></p>
  </div>
</section>`;
  return `${h}
<body>
${GTM_BODY}

${nav(def, lang)}

<main id="main">
${main}
</main>

${footer(def, lang)}

${callBar(lang)}

<script src="/assets/site.js" defer></script>
${TRACK_SCRIPT}
</body>
</html>
`;
}

// ---- Write files ----
function write(rel, content) {
  const f = join(ROOT, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, content);
}
const outFile = (path) => (path.endsWith('/') ? path + 'index.html' : path).replace(/^\//, '');

const written = [];
for (const def of PAGES) {
  for (const lang of ['en', 'es']) {
    const page = L[lang].PAGES[def.id];
    const main = def.type === 'home' ? homeMain(def, lang) : (def.type === 'service' || def.type === 'parent') ? serviceMain(def, lang) : cityMain(def, lang);
    write(outFile(def[lang]), shell(def, lang, page, main));
    written.push(outFile(def[lang]));
  }
}
write('404.html', notFound()); written.push('404.html');

// sitemap.xml with xhtml:link alternates for every EN and ES URL
const alt = (def) => ['en', 'es'].map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(def[l])}"/>`).join('\n') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(def.en)}"/>`;
const urls = PAGES.flatMap((def) => ['en', 'es'].map((l) => `  <url>\n    <loc>${abs(def[l])}</loc>\n${alt(def)}\n  </url>`)).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
// _redirects (Netlify, publish root = repo root): 301 every old URL to its new URL
const redirects = PAGES.flatMap((def) => ['en', 'es'].filter((l) => def.old && def.old[l]).flatMap((l) => def.old[l].flatMap((o) => [`${o.replace(/\/$/, '')}  ${def[l]}  301`, `${o}  ${def[l]}  301`]))).join('\n');
write('_redirects', `# Every old URL goes straight to its final URL (no chains). Written by tools/build.mjs, do not edit by hand.\n${redirects}\n`);
written.push('_redirects');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
written.push('sitemap.xml', 'robots.txt');
console.log(`Wrote ${written.length} files:\n` + written.map((w) => '  ' + w).join('\n'));
