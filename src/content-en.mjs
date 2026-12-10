// English copy. Tokens like {{ac-repair|AC repair}} become internal links.
// No dashes or hyphens in visible copy. Only facts the current site already states.
export const UI = {
  spanishLine: 'Se habla español',
  lang: 'en', htmlLang: 'en', ogLocale: 'en_US', switchLabel: 'ES', switchTitle: 'Ver esta página en español',
  skip: 'Skip to content',
  brandSub: 'HVAC',
  navServices: 'Services', navAreas: 'Service Areas', navAbout: 'About', navEstimate: 'Free Estimate', navCall: 'Call Us',
  menuLabel: 'Open menu', closeLabel: 'Close menu',
  mmServices: 'Services', mmAreas: 'Service Areas', mmMore: 'More',
  callLabel: 'Call (919) 351 5082', callShort: 'Call Us',
  freeEstimate: 'Free Estimate', getEstimate: 'Get a Free Estimate',
  homeCrumb: 'Home',
  learnMore: 'Learn more',
  stepsTitle: 'What to Expect',
  steps: [
    { h: 'Call or send the form', p: 'Call (919) 351 5082 or fill out the estimate form on this page.' },
    { h: 'We reach out', p: 'We will get back to you within 1 business day.' },
    { h: 'You get a straight quote', p: 'Every estimate is free and every quote is straight. Quotes are valid for 30 days.' },
  ],
  faqTitle: 'Common Questions',
  relatedServices: 'Other services',
  relatedAreas: 'Towns we serve',
  servicesInTown: (c) => `What HVAC Service in ${c}, NC Includes`,
  otherTownsTitle: 'Other Towns We Serve',
  serveAll: 'We also serve Selma, Raleigh, Goldsboro, Knightdale, Zebulon, Wilson, Four Oaks, Benson and Princeton.',
  form: {
    badge: 'Free &middot; No Obligation', title: 'Request a Free Estimate',
    sub: 'Fill out the form and we\'ll reach out fast. <strong>Quotes valid for 30 days.</strong>',
    first: 'First Name', last: 'Last Name', phone: 'Phone Number', email: 'Email', city: 'City / Area', service: 'Service Needed', more: 'Tell Us More (Optional)',
    phPhone: 'Your phone number', phFirst: 'John', phLast: 'Smith', phEmail: 'john@example.com', phCity: 'Smithfield, Clayton, etc.', phMore: 'What\'s going on? Any details help us come prepared.',
    select: 'Select a service&hellip;',
    options: [['AC Installation', 'AC Installation'], ['AC Repair', 'AC Repair'], ['Heating Installation', 'Heating Installation'], ['Heating Repair', 'Heating Repair'], ['Maintenance / Tune Up', 'Maintenance and Tune Up'], ['Not Sure', 'Not sure, need an assessment'], ['Other', 'Other']],
    submit: 'Send My Request',
    note: 'We\'ll reach out within 1 business day. Quotes are valid for 30 days from issue.',
    okTitle: 'Request Sent!', okText: 'We\'ll be in touch soon. Feel free to call us directly in the meantime.',
    error: 'Something went wrong. Please call us at (919) 351 5082.',
  },
  callBand: { h: 'Don\'t Sweat It.<em>Call Top Air.</em>', p: 'Smithfield, NC &middot; Serving Johnston County and Surrounding Areas' },
  footer: { copy: '&copy; 2026 Top Air HVAC &middot; Smithfield, NC', serving: 'Locally owned and operated &middot; Serving Johnston County and Beyond', built: 'Built by <a href="https://www.onstramarketing.com/" target="_blank" rel="noopener">Onstra</a>', servicesHead: 'Services', areasHead: 'Areas' },
  nf: { title: 'Page Not Found', h1: 'We Could Not Find That Page', p: 'The page you wanted may have moved. You can head back to the home page, or call us and we will help you directly.', home: 'Back to Home' },
};

export const PAGE_NAMES = {
  home: 'Home', 'ac-repair': 'AC Repair', 'ac-installation': 'AC Installation', 'heating-repair': 'Heating Repair', 'hvac-maintenance': 'HVAC Maintenance',
  clayton: 'Clayton, NC', smithfield: 'Smithfield, NC', garner: 'Garner, NC',
};
export const SERVICE_BLURB = {
  'ac-repair': 'Not cooling? Blowing warm air? We diagnose fast and get you back to comfortable without the runaround.',
  'ac-installation': 'New system installs done right the first time. Energy efficient units sized correctly for your home or business.',
  'heating-repair': 'Furnaces, heat pumps, and everything in between. Installation, repair and replacement handled with care.',
  'hvac-maintenance': 'Keep your system running efficiently and avoid surprise breakdowns with regular preventive maintenance.',
};
export const SERVICE_CARD_TITLE = { 'ac-repair': 'AC Repair', 'ac-installation': 'AC Installation', 'heating-repair': 'Heating Systems', 'hvac-maintenance': 'Maintenance and Tune Ups' };

const areaFaq = {
  q: 'What areas do you serve?',
  a: 'We are based in Smithfield and serve Johnston County and the surrounding region, including {{clayton|Clayton}}, {{garner|Garner}}, {{smithfield|Smithfield}}, Selma, Raleigh, Goldsboro, Knightdale, Zebulon, Wilson, Four Oaks, Benson and Princeton.',
};

export const PAGES_EN = {
  home: {
    title: 'Top Air HVAC | AC and Heating in Smithfield, NC',
    desc: 'Locally owned AC and heating company in Smithfield, NC. AC repair, installation, heating repair and maintenance in Clayton, Garner and nearby. Free estimates.',
    h1: 'Heating and Cooling in Smithfield, NC and Nearby',
    tagline: 'Your comfort is our obsession. <strong>Call Top Air.</strong>',
    trust: ['Free Estimates', 'Locally Owned', 'Honest Pricing', 'Straight Quotes'],
    servicesLabel: 'What We Do',
    cards: [
      { id: 'ac-installation', t: 'AC Installation' },
      { id: 'ac-repair', t: 'AC Repair' },
      { id: 'heating-repair', t: 'Heating Systems' },
      { id: 'hvac-maintenance', t: 'Maintenance and Tune Ups' },
      { t: 'Residential', p: 'From starter homes to large properties, we handle any residential HVAC job across Johnston County and beyond.' },
      { t: 'Commercial', p: 'Light commercial HVAC services for local businesses. We work to keep downtime low.' },
    ],
    aboutLabel: 'About Us',
    about: [
      'Top Air HVAC is a locally owned and operated heating and cooling company based right here in Smithfield, NC. We started this business because we believe homeowners and businesses in Johnston County deserve honest, reliable HVAC service without the upsell games or the runaround.',
      'We live and work in this community. When we show up at your door, you\'re getting a neighbor who cares about the job, not a call center dispatch sending out whoever is closest. Every estimate is free, every quote is straight, and every job gets done right.',
    ],
    stats: [['100', '%', 'Local and Owned'], ['30', '', 'Day Quotes'], ['0', '$', 'Cost to Estimate'], ['12', '', 'Towns Served']],
    areaLabel: 'Where We Work',
    areaH2: 'Serving the Triangle and Beyond',
    areaP: 'Based in Smithfield, we cover Johnston County and the whole surrounding region. No long drives, no excuses. If you\'re nearby, we\'re on the way.',
    areaNote: 'Tap Clayton, Smithfield or Garner to read about service in that town.',
  },

  'ac-repair': {
    title: 'AC Repair in Smithfield, NC | Top Air HVAC',
    desc: 'AC not cooling? Top Air HVAC repairs air conditioners in Smithfield, Clayton, Garner and nearby NC. Call (919) 351 5082 or request a free estimate.',
    h1: 'AC Repair in Smithfield, NC and Nearby',
    logoAlt: 'Top Air HVAC logo, AC repair in Smithfield, NC',
    eyebrow: 'Air Conditioning Repair',
    lede: 'Top Air HVAC provides AC repair in Smithfield, NC and nearby. Not cooling? Blowing warm air? We diagnose the problem and get you back to comfortable without the runaround.',
    intro: [
      'A broken air conditioner in a North Carolina summer is not something you want to put off. If your system is not cooling, runs all the time, or makes a noise it never made before, we can take a look and tell you what is going on.',
      'Call us or send the estimate form. Every estimate is free, and every quote is straight, so you know your options before you decide.',
    ],
    signsTitle: 'Signs You Need AC Repair in Smithfield, NC',
    signs: ['Air from the vents is warm or weak', 'The system runs but the house will not cool down', 'Loud grinding or squealing noises', 'The system turns on and off often', 'Water or ice around the indoor or outdoor unit', 'Your electric bill goes up and nothing else changed'],
    note: '<strong>Quick checks before you call.</strong> Make sure the thermostat is set to cool and set below the room temperature. Check that your air filter is not clogged. Look at your breaker panel for a tripped breaker. If none of that helps, give us a call. Do not keep running a system that is freezing up or grinding, because that can cause more damage.',
    doTitle: 'What We Repair',
    doList: ['Central air conditioning systems', 'Heat pumps that are struggling in cooling season', 'Homes and light commercial buildings'],
    faq: [
      { q: 'How much does AC repair cost?', a: 'It depends on what is wrong and on the equipment. We cannot give an honest number without hearing more about the problem. Request a free estimate and we will go over your options with you.' },
      { q: 'Should I repair or replace my AC?', a: 'It depends on the age of the system, the repair needed and how it has been running. If a repair does not make sense, we will tell you, and we can talk about replacement. See {{ac-installation|AC installation}}.' },
      areaFaq,
    ],
    related: ['ac-installation', 'hvac-maintenance', 'heating-repair'],
  },

  'ac-installation': {
    title: 'AC Installation in Smithfield, NC | Top Air HVAC',
    desc: 'New AC installation and replacement in Smithfield, Clayton, Garner and nearby NC. Systems sized for your home or business. Request a free estimate.',
    h1: 'AC Installation in Smithfield, NC and Nearby',
    logoAlt: 'Top Air HVAC logo, AC installation in Smithfield, NC',
    eyebrow: 'New and Replacement Systems',
    lede: 'Top Air HVAC handles AC installation in Smithfield, NC and nearby. New system installs done right the first time, with energy efficient units sized correctly for your home or business.',
    intro: [
      'Replacing an air conditioner is a big decision. We help you work out what size and type of system fits your home, and we give you a straight quote so you can compare your options.',
      'Size matters. A system that is too big or too small will not keep your home comfortable and can wear out sooner. That is why the goal is a unit sized correctly for your space, not a guess.',
    ],
    signsTitle: 'When to Think About AC Installation in Smithfield, NC',
    signs: ['Repairs keep adding up', 'Some rooms stay too hot while others are fine', 'The system struggles to keep up in summer', 'Your cooling bills keep climbing', 'You are finishing a renovation or addition', 'Your old system has stopped working for good'],
    note: '<strong>Help us help you.</strong> When you call, tell us about any rooms that run too hot or too cold, and the age and brand of your current system if you know them. That makes your estimate more useful.',
    doTitle: 'What We Install',
    doList: ['Central air conditioning systems', 'Heat pumps', 'Replacements for existing systems', 'Systems for homes and light commercial buildings'],
    faq: [
      { q: 'How do I know what size system I need?', a: 'Size depends on your home, not only its square footage. Insulation, windows, ductwork and how you use the space all matter. We take that into account when we put together your estimate.' },
      { q: 'Is replacing better than repairing?', a: 'Not always. If your system is fairly new and the problem is small, a repair may be the better choice. See {{ac-repair|AC repair}}. If repairs keep adding up, replacement may make more sense. We will tell you honestly which way we lean.' },
      { q: 'Do you install heating systems too?', a: 'Yes. We handle installation and replacement of furnaces and heat pumps as well as repair. See {{heating-repair|heating repair}} for more.' },
    ],
    related: ['ac-repair', 'hvac-maintenance', 'heating-repair'],
  },

  'heating-repair': {
    title: 'Heating Repair in Smithfield, NC | Top Air HVAC',
    desc: 'Furnace or heat pump not heating? Top Air HVAC handles heating repair in Smithfield, Clayton, Garner and nearby NC. Request a free estimate.',
    h1: 'Heating Repair in Smithfield, NC and Nearby',
    logoAlt: 'Top Air HVAC logo, heating repair in Smithfield, NC',
    eyebrow: 'Furnaces and Heat Pumps',
    lede: 'Top Air HVAC handles heating repair in Smithfield, NC and nearby. Furnaces, heat pumps, and everything in between. Installation, repair and replacement handled with care.',
    intro: [
      'A heating system that cannot keep up is more than an annoyance on a cold North Carolina night. Whether you have a furnace or a heat pump, call us and tell us what is happening.',
      'Every estimate is free and every quote is straight. If a repair does not make sense for your system, we will say so and talk through replacement with you.',
    ],
    signsTitle: 'Signs You Need Heating Repair in Smithfield, NC',
    signs: ['Little or no heat from the vents', 'The system runs but the house stays cold', 'Strange noises when it starts up or runs', 'A burning smell that does not go away', 'The system turns on and off often', 'Your heating bill goes up with no other change'],
    safety: '<strong>Safety first.</strong> If you smell gas, leave the house right away and call 911 or your gas company from outside. Do not use light switches or anything that could spark. If you think there may be a carbon monoxide problem, get everyone outside and call 911.',
    note: '<strong>Heat pumps work year round.</strong> A heat pump both heats and cools your home, so a problem can show up in summer or in winter. If your heat pump is struggling in either season, we can take a look.',
    doTitle: 'What We Work On',
    doList: ['Furnaces', 'Heat pumps', 'Heating system replacement and installation', 'Homes and light commercial buildings'],
    faq: [
      { q: 'How do I know if I have a furnace or a heat pump?', a: 'A heat pump looks like an AC unit outside your home and both heats and cools. A furnace burns fuel such as gas, or uses electric heating elements, to make heat. If you are not sure, tell us what you see and we can help you sort it out.' },
      { q: 'Can you replace my heating system?', a: 'Yes. We handle heating installation and replacement as well as repair. Call us or send the estimate form and tell us about your current system.' },
      areaFaq,
    ],
    related: ['hvac-maintenance', 'ac-installation', 'ac-repair'],
  },

  'hvac-maintenance': {
    title: 'HVAC Maintenance in Smithfield, NC | Top Air HVAC',
    desc: 'AC and heating tune ups in Smithfield, Clayton, Garner and nearby NC. Preventive maintenance to help avoid surprise breakdowns. Request a free estimate.',
    h1: 'HVAC Maintenance in Smithfield, NC and Nearby',
    logoAlt: 'Top Air HVAC logo, HVAC maintenance in Smithfield, NC',
    eyebrow: 'Tune Ups and Preventive Care',
    lede: 'Top Air HVAC offers HVAC maintenance in Smithfield, NC and nearby. Keep your system running efficiently and avoid surprise breakdowns with regular preventive maintenance.',
    intro: [
      'Your heating and cooling system works hard in North Carolina. It cools through long humid summers and heats through cold snaps. A tune up helps catch small problems before they turn into a breakdown on the hottest or coldest day of the year.',
      'We maintain both air conditioning and heating systems. Call us or send the estimate form and tell us about your system.',
    ],
    signsTitle: 'Why HVAC Maintenance in Smithfield, NC Matters',
    signs: ['Catch small problems early', 'Help your system run efficiently', 'Help avoid surprise breakdowns', 'Keep an eye on the age and condition of your equipment'],
    note: '<strong>What you can do yourself.</strong> Change or clean your air filter on a regular schedule. Keep the outdoor unit clear of leaves, grass and debris. Keep supply and return vents unblocked. These small things help any system.',
    doTitle: 'What We Maintain',
    doList: ['Air conditioning systems', 'Furnaces and heat pumps', 'Homes and light commercial buildings'],
    faq: [
      { q: 'How often should my system be serviced?', a: 'Many homeowners schedule a check before cooling season and another before heating season. Call us and we can talk about what makes sense for your system.' },
      { q: 'What happens if you find a problem?', a: 'We will tell you what we found and give you a straight quote. You decide what to do. See {{ac-repair|AC repair}} and {{heating-repair|heating repair}}.' },
      areaFaq,
    ],
    related: ['ac-repair', 'heating-repair', 'ac-installation'],
  },

  smithfield: {
    title: 'HVAC Service in Smithfield, NC | Top Air HVAC',
    desc: 'Top Air HVAC is based in Smithfield, NC. AC repair, AC installation, heating repair and maintenance for homes and businesses. Call (919) 351 5082.',
    h1: 'HVAC Service in Smithfield, NC',
    logoAlt: 'Top Air HVAC logo, HVAC service in Smithfield, NC',
    eyebrow: 'Our Home Base',
    lede: 'For HVAC service in Smithfield, NC, call Top Air, a locally owned and operated heating and cooling company based right here in town.',
    intro: [
      'We live and work in this community. When you call Top Air from Smithfield, you are calling a neighbor, not a call center.',
      'We handle residential HVAC work and light commercial jobs for local businesses. Every estimate is free and every quote is straight.',
    ],
    blocks: {
      'ac-repair': 'AC not cooling in Smithfield? We diagnose the problem and tell you your options.',
      'ac-installation': 'Replacing or adding an air conditioner? We size the system to your space.',
      'heating-repair': 'Furnace or heat pump not keeping up? Call us and tell us what is happening.',
      'hvac-maintenance': 'A tune up can help you avoid surprise breakdowns.',
    },
    nearby: ['clayton', 'garner'],
    faq: [
      { q: 'Where is Top Air based?', a: 'We are based in Smithfield, North Carolina, and we serve Johnston County and the surrounding region. Call (919) 351 5082 to reach us.' },
      { q: 'Do you work on businesses as well as homes?', a: 'Yes. We handle residential HVAC jobs and light commercial HVAC services for local businesses.' },
      { q: 'How do I get an estimate?', a: 'Every estimate is free. Call (919) 351 5082 or use the form on this page, and we will get back to you within 1 business day.' },
    ],
  },

  clayton: {
    title: 'HVAC Service in Clayton, NC | Top Air HVAC',
    desc: 'AC repair, AC installation, heating repair and maintenance in Clayton, NC from Top Air HVAC. Call (919) 351 5082 or request a free estimate.',
    h1: 'HVAC Service in Clayton, NC',
    logoAlt: 'Top Air HVAC logo, HVAC service in Clayton, NC',
    eyebrow: 'Serving Clayton and Johnston County',
    lede: 'Top Air provides HVAC service in Clayton, NC and the rest of Johnston County from our base in Smithfield.',
    intro: [
      'If your AC quits or your heat is not keeping up, call us. Clayton is part of our Johnston County service area, and we are close by in Smithfield.',
      'No long drives, no excuses. If you are nearby, we are on the way. Every estimate is free, and every quote is straight.',
    ],
    blocks: {
      'ac-repair': 'AC blowing warm air in Clayton? We diagnose the problem and tell you your options.',
      'ac-installation': 'Time for a new system? We size it to your home or business.',
      'heating-repair': 'Furnace or heat pump trouble? Tell us what is going on.',
      'hvac-maintenance': 'Tune ups to help you avoid surprise breakdowns.',
    },
    nearby: ['smithfield', 'garner'],
    faq: [
      { q: 'Do you serve Clayton, NC?', a: 'Yes. Clayton is part of our service area in Johnston County. We are based in Smithfield.' },
      { q: 'What HVAC services do you offer in Clayton?', a: 'We offer {{ac-repair|AC repair}}, {{ac-installation|AC installation}}, {{heating-repair|heating repair}} and {{hvac-maintenance|HVAC maintenance}} for homes and light commercial buildings.' },
      { q: 'How do I get an estimate?', a: 'Every estimate is free. Call (919) 351 5082 or use the form on this page, and we will get back to you within 1 business day.' },
    ],
  },

  garner: {
    title: 'HVAC Service in Garner, NC | Top Air HVAC',
    desc: 'AC repair, AC installation, heating repair and maintenance in Garner, NC from Top Air HVAC. Call (919) 351 5082 or request a free estimate.',
    h1: 'HVAC Service in Garner, NC',
    logoAlt: 'Top Air HVAC logo, HVAC service in Garner, NC',
    eyebrow: 'Serving Garner and Wake County',
    lede: 'Top Air provides HVAC service in Garner, NC and the surrounding region from our base in Smithfield.',
    intro: [
      'Garner is part of the wider region we cover beyond Johnston County. If your air conditioning or heating is giving you trouble, call us and tell us what is happening.',
      'Every estimate is free, and every quote is straight. We are a local company, and we treat every job like a neighbor\'s job.',
    ],
    blocks: {
      'ac-repair': 'AC not cooling in Garner? Call us and we will look at it.',
      'ac-installation': 'Planning a replacement? We help you size the right system.',
      'heating-repair': 'Heat not working right? We handle furnaces and heat pumps.',
      'hvac-maintenance': 'Preventive maintenance for your AC and heating.',
    },
    nearby: ['clayton', 'smithfield'],
    faq: [
      { q: 'Do you serve Garner, NC?', a: 'Yes. Garner is part of the area we cover. We are based in Smithfield and serve Johnston County and the surrounding region.' },
      { q: 'What HVAC services do you offer in Garner?', a: 'We offer {{ac-repair|AC repair}}, {{ac-installation|AC installation}}, {{heating-repair|heating repair}} and {{hvac-maintenance|HVAC maintenance}} for homes and light commercial buildings.' },
      { q: 'How do I get an estimate?', a: 'Every estimate is free. Call (919) 351 5082 or use the form on this page, and we will get back to you within 1 business day.' },
    ],
  },
};
