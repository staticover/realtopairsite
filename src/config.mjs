// Shared facts. Only facts that the current live site already shows.
export const SITE = {
  origin: 'https://www.topairllc.com',
  name: 'Top Air HVAC',
  phoneE164: '+19193515082',
  phoneDisplay: '(919) 351 5082',
  gtm: 'GTM-N6894XNM',
  ga4: 'G-009VD2R82Y',
  formAction: 'https://formspree.io/f/xdajezgl',
  year: 2026,
};

// Every page, with its English and Spanish URL path (clean folder URLs, at most 6 words in the path, not counting /es/).
// Parents have type 'parent' and children name their parent with `parent`.
// `old` lists every URL that was ever live and must 301 straight to the new URL (the build writes _redirects, no chains).
export const PAGES = [
  { id: 'home', type: 'home', en: '/', es: '/es/' },

  { id: 'air-conditioning', type: 'parent', en: '/air-conditioning/', es: '/es/aire-acondicionado/' },
  { id: 'ac-repair', type: 'service', parent: 'air-conditioning', en: '/air-conditioning/ac-repair/', es: '/es/aire-acondicionado/reparacion/',
    old: { en: ['/ac-repair/', '/ac-repair-smithfield-nc/'], es: ['/es/reparacion-de-aire-acondicionado/', '/es/reparacion-de-aire-acondicionado-smithfield-nc/'] }, formService: 'AC Repair' },
  { id: 'ac-installation', type: 'service', parent: 'air-conditioning', en: '/air-conditioning/ac-installation/', es: '/es/aire-acondicionado/instalacion/',
    old: { en: ['/ac-installation/', '/ac-installation-smithfield-nc/'], es: ['/es/instalacion-de-aire-acondicionado/', '/es/instalacion-de-aire-acondicionado-smithfield-nc/'] }, formService: 'AC Installation' },

  { id: 'heat-pump', type: 'parent', en: '/heat-pump/', es: '/es/bomba-de-calor/', formService: 'Heat Pump' },
  { id: 'heat-pump-repair', type: 'service', parent: 'heat-pump', en: '/heat-pump/heat-pump-repair/', es: '/es/bomba-de-calor/reparacion/', formService: 'Heat Pump' },
  { id: 'heat-pump-replacement', type: 'service', parent: 'heat-pump', en: '/heat-pump/heat-pump-replacement/', es: '/es/bomba-de-calor/reemplazo/', formService: 'Heat Pump' },
  { id: 'heat-pump-installation', type: 'service', parent: 'heat-pump', en: '/heat-pump/heat-pump-installation/', es: '/es/bomba-de-calor/instalacion/', formService: 'Heat Pump' },

  { id: 'heating', type: 'parent', en: '/heating/', es: '/es/calefaccion/' },
  { id: 'heating-repair', type: 'service', parent: 'heating', en: '/heating/heating-repair/', es: '/es/calefaccion/reparacion/',
    old: { en: ['/heating-repair/', '/heating-repair-smithfield-nc/'], es: ['/es/reparacion-de-calefaccion/', '/es/reparacion-de-calefaccion-smithfield-nc/'] }, formService: 'Heating Repair' },
  { id: 'heating-installation', type: 'service', parent: 'heating', en: '/heating/heating-installation/', es: '/es/calefaccion/instalacion/', formService: 'Heating Installation' },

  // The Dec 8 URL /hvac-maintenance/ is live again as the final URL, so only the Dec 10 URL redirects.
  { id: 'hvac-maintenance', type: 'service', en: '/hvac-maintenance/', es: '/es/mantenimiento-hvac/',
    old: { en: ['/hvac-maintenance-smithfield-nc/'], es: ['/es/mantenimiento-de-aire-y-calefaccion/', '/es/mantenimiento-de-aire-y-calefaccion-smithfield-nc/'] }, formService: 'Maintenance / Tune Up' },

  { id: 'clayton', type: 'city', en: '/hvac-service-clayton-nc/', es: '/es/servicio-hvac-clayton-nc/',
    old: { en: ['/clayton-nc/'], es: ['/es/clayton-nc/', '/es/servicio-de-aire-acondicionado-y-calefaccion-clayton-nc/'] }, city: 'Clayton' },
  { id: 'smithfield', type: 'city', en: '/hvac-service-smithfield-nc/', es: '/es/servicio-hvac-smithfield-nc/',
    old: { en: ['/smithfield-nc/'], es: ['/es/smithfield-nc/', '/es/servicio-de-aire-acondicionado-y-calefaccion-smithfield-nc/'] }, city: 'Smithfield' },
  { id: 'garner', type: 'city', en: '/hvac-service-garner-nc/', es: '/es/servicio-hvac-garner-nc/',
    old: { en: ['/garner-nc/'], es: ['/es/garner-nc/', '/es/servicio-de-aire-acondicionado-y-calefaccion-garner-nc/'] }, city: 'Garner' },
];

// Top navigation and mobile menu: the parent services only, so the menu stays short.
export const SERVICE_IDS = ['air-conditioning', 'heat-pump', 'heating', 'hvac-maintenance'];
// Footer: every child service page, so visitors and crawlers reach them in one click from anywhere.
export const FOOTER_CHILD_IDS = ['ac-repair', 'ac-installation', 'heat-pump-repair', 'heat-pump-replacement', 'heat-pump-installation', 'heating-repair', 'heating-installation'];
// Service cards on each city page.
export const CITY_CARD_IDS = ['ac-repair', 'ac-installation', 'heat-pump', 'heating-repair', 'hvac-maintenance'];
export const CITY_IDS = ['smithfield', 'clayton', 'garner'];

// All towns the current site lists. Only three get their own page in this build.
export const TOWNS = ['Smithfield', 'Selma', 'Clayton', 'Garner', 'Raleigh', 'Goldsboro', 'Knightdale', 'Zebulon', 'Wilson', 'Four Oaks', 'Benson', 'Princeton'];
export const TOWN_PAGE = { Smithfield: 'smithfield', Clayton: 'clayton', Garner: 'garner' };
