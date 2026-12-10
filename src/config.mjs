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

// Every page, with its English and Spanish URL path (clean folder URLs).
// `old` is the previous URL that must 301 to the new one (written to _redirects by the build).
export const PAGES = [
  { id: 'home', type: 'home', en: '/', es: '/es/' },
  { id: 'ac-repair', type: 'service', en: '/ac-repair-smithfield-nc/', es: '/es/reparacion-de-aire-acondicionado-smithfield-nc/', old: { en: '/ac-repair/', es: '/es/reparacion-de-aire-acondicionado/' }, formService: 'AC Repair' },
  { id: 'ac-installation', type: 'service', en: '/ac-installation-smithfield-nc/', es: '/es/instalacion-de-aire-acondicionado-smithfield-nc/', old: { en: '/ac-installation/', es: '/es/instalacion-de-aire-acondicionado/' }, formService: 'AC Installation' },
  { id: 'heating-repair', type: 'service', en: '/heating-repair-smithfield-nc/', es: '/es/reparacion-de-calefaccion-smithfield-nc/', old: { en: '/heating-repair/', es: '/es/reparacion-de-calefaccion/' }, formService: 'Heating Repair' },
  { id: 'hvac-maintenance', type: 'service', en: '/hvac-maintenance-smithfield-nc/', es: '/es/mantenimiento-de-aire-y-calefaccion-smithfield-nc/', old: { en: '/hvac-maintenance/', es: '/es/mantenimiento-de-aire-y-calefaccion/' }, formService: 'Maintenance / Tune Up' },
  { id: 'clayton', type: 'city', en: '/hvac-service-clayton-nc/', es: '/es/servicio-de-aire-acondicionado-y-calefaccion-clayton-nc/', old: { en: '/clayton-nc/', es: '/es/clayton-nc/' }, city: 'Clayton' },
  { id: 'smithfield', type: 'city', en: '/hvac-service-smithfield-nc/', es: '/es/servicio-de-aire-acondicionado-y-calefaccion-smithfield-nc/', old: { en: '/smithfield-nc/', es: '/es/smithfield-nc/' }, city: 'Smithfield' },
  { id: 'garner', type: 'city', en: '/hvac-service-garner-nc/', es: '/es/servicio-de-aire-acondicionado-y-calefaccion-garner-nc/', old: { en: '/garner-nc/', es: '/es/garner-nc/' }, city: 'Garner' },
];

export const SERVICE_IDS = ['ac-repair', 'ac-installation', 'heating-repair', 'hvac-maintenance'];
export const CITY_IDS = ['smithfield', 'clayton', 'garner'];

// All towns the current site lists. Only three get their own page in this build.
export const TOWNS = ['Smithfield', 'Selma', 'Clayton', 'Garner', 'Raleigh', 'Goldsboro', 'Knightdale', 'Zebulon', 'Wilson', 'Four Oaks', 'Benson', 'Princeton'];
export const TOWN_PAGE = { Smithfield: 'smithfield', Clayton: 'clayton', Garner: 'garner' };
