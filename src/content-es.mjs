// Spanish copy (US Spanish, usted form, "nosotros"). NEEDS Christopher's review before it goes live.
// Uses "estimado" for estimate and quote. No dashes or hyphens in visible copy.
export const UI = {
  spanishLine: 'Hablamos español: su llamada es en español.',
  lang: 'es', htmlLang: 'es', ogLocale: 'es_US', switchLabel: 'EN', switchTitle: 'View this page in English',
  skip: 'Saltar al contenido',
  brandSub: 'HVAC',
  navServices: 'Servicios', navAreas: 'Áreas de Servicio', navAbout: 'Nosotros', navEstimate: 'Estimado Gratis', navCall: 'Llámenos',
  menuLabel: 'Abrir menú', closeLabel: 'Cerrar menú',
  mmServices: 'Servicios', mmAreas: 'Áreas de Servicio', mmMore: 'Más',
  callLabel: 'Llame al (919) 351 5082', callShort: 'Llámenos',
  freeEstimate: 'Estimado Gratis', getEstimate: 'Solicite un Estimado Gratis',
  homeCrumb: 'Inicio',
  learnMore: 'Ver más',
  stepsTitle: 'Qué Puede Esperar',
  steps: [
    { h: 'Llame o envíe el formulario', p: 'Llame al (919) 351 5082 o llene el formulario de estimado en esta página.' },
    { h: 'Nos comunicamos con usted', p: 'Nos pondremos en contacto con usted dentro de 1 día hábil.' },
    { h: 'Recibe un estimado claro', p: 'Todos los estimados son gratis y todos los estimados son claros. Los estimados son válidos por 30 días.' },
  ],
  faqTitle: 'Preguntas Frecuentes',
  relatedServices: 'Otros servicios',
  relatedAreas: 'Pueblos donde trabajamos',
  servicesInTown: (c) => `Qué Incluye el Servicio de Aire Acondicionado y Calefacción en ${c}, NC`,
  otherTownsTitle: 'Otros Pueblos Donde Trabajamos',
  serveAll: 'También servimos a Selma, Raleigh, Goldsboro, Knightdale, Zebulon, Wilson, Four Oaks, Benson y Princeton.',
  form: {
    badge: 'Gratis &middot; Sin Compromiso', title: 'Solicite un Estimado Gratis',
    sub: 'Llene el formulario y nos comunicaremos pronto. <strong>Estimados válidos por 30 días.</strong>',
    first: 'Nombre', last: 'Apellido', phone: 'Teléfono', email: 'Correo Electrónico', city: 'Ciudad o Zona', service: 'Servicio Necesario', more: 'Cuéntenos Más (Opcional)',
    phPhone: 'Su número de teléfono', phFirst: 'Juan', phLast: 'Pérez', phEmail: 'juan@ejemplo.com', phCity: 'Smithfield, Clayton, etc.', phMore: '¿Qué está pasando? Cualquier detalle nos ayuda a llegar preparados.',
    select: 'Seleccione un servicio&hellip;',
    options: [['AC Installation', 'Instalación de Aire Acondicionado'], ['AC Repair', 'Reparación de Aire Acondicionado'], ['Heating Installation', 'Instalación de Calefacción'], ['Heating Repair', 'Reparación de Calefacción'], ['Maintenance / Tune Up', 'Mantenimiento'], ['Not Sure', 'No estoy seguro, necesito una evaluación'], ['Other', 'Otro']],
    submit: 'Enviar Mi Solicitud',
    note: 'Nos comunicaremos con usted dentro de 1 día hábil. Los estimados son válidos por 30 días.',
    okTitle: '¡Solicitud Enviada!', okText: 'Nos pondremos en contacto pronto. Si lo prefiere, llámenos directamente.',
    error: 'Algo salió mal. Por favor llámenos al (919) 351 5082.',
  },
  callBand: { h: 'No Se Preocupe.<em>Llame a Top Air.</em>', p: 'Smithfield, NC &middot; Sirviendo al Condado de Johnston y Áreas Cercanas' },
  footer: { copy: '&copy; 2026 Top Air HVAC &middot; Smithfield, NC', serving: 'Negocio local y propio &middot; Sirviendo al Condado de Johnston y Más', built: 'Diseñado por <a href="https://www.onstramarketing.com/" target="_blank" rel="noopener">Onstra</a>', servicesHead: 'Servicios', areasHead: 'Áreas' },
  nf: { title: 'Página No Encontrada', h1: 'No Encontramos Esa Página', p: 'Es posible que la página se haya movido. Puede volver al inicio, o llámenos y con gusto le ayudamos directamente.', home: 'Volver al Inicio' },
};

export const PAGE_NAMES = {
  home: 'Inicio', 'ac-repair': 'Reparación de Aire Acondicionado', 'ac-installation': 'Instalación de Aire Acondicionado', 'heating-repair': 'Reparación de Calefacción', 'hvac-maintenance': 'Mantenimiento de Aire y Calefacción',
  clayton: 'Clayton, NC', smithfield: 'Smithfield, NC', garner: 'Garner, NC',
};
export const SERVICE_BLURB = {
  'ac-repair': '¿No enfría? ¿Sale aire caliente? Diagnosticamos rápido y le devolvemos la comodidad sin complicaciones.',
  'ac-installation': 'Instalaciones nuevas hechas bien desde la primera vez. Equipos eficientes del tamaño correcto para su casa o negocio.',
  'heating-repair': 'Hornos, bombas de calor y todo lo demás. Instalación, reparación y reemplazo hechos con cuidado.',
  'hvac-maintenance': 'Mantenga su sistema funcionando de forma eficiente y evite averías inesperadas con mantenimiento preventivo regular.',
};
export const SERVICE_CARD_TITLE = { 'ac-repair': 'Reparación de Aire Acondicionado', 'ac-installation': 'Instalación de Aire Acondicionado', 'heating-repair': 'Sistemas de Calefacción', 'hvac-maintenance': 'Mantenimiento' };

const areaFaq = {
  q: '¿En qué áreas trabajan?',
  a: 'Tenemos nuestra base en Smithfield y servimos al Condado de Johnston y la región cercana, incluyendo {{clayton|Clayton}}, {{garner|Garner}}, {{smithfield|Smithfield}}, Selma, Raleigh, Goldsboro, Knightdale, Zebulon, Wilson, Four Oaks, Benson y Princeton.',
};

export const PAGES_ES = {
  home: {
    title: 'Top Air HVAC | Aire Acondicionado y Calefacción en Smithfield, NC',
    desc: 'Empresa local de aire acondicionado y calefacción en Smithfield, NC. Reparación, instalación y mantenimiento en Clayton, Garner y alrededores. Estimados gratis.',
    h1: 'Calefacción y Aire Acondicionado en Smithfield, NC y Alrededores',
    tagline: 'Su comodidad es nuestra prioridad. <strong>Llame a Top Air.</strong>',
    trust: ['Estimados Gratis', 'Negocio Local', 'Precios Honestos', 'Estimados Claros'],
    servicesLabel: 'Lo Que Hacemos',
    cards: [
      { id: 'ac-installation', t: 'Instalación de Aire Acondicionado' },
      { id: 'ac-repair', t: 'Reparación de Aire Acondicionado' },
      { id: 'heating-repair', t: 'Sistemas de Calefacción' },
      { id: 'hvac-maintenance', t: 'Mantenimiento' },
      { t: 'Residencial', p: 'Desde casas pequeñas hasta propiedades grandes, hacemos cualquier trabajo de aire y calefacción residencial en el Condado de Johnston y más allá.' },
      { t: 'Comercial', p: 'Servicios de aire acondicionado y calefacción comercial ligera para negocios locales. Trabajamos para mantener el tiempo de inactividad al mínimo.' },
    ],
    aboutLabel: 'Quiénes Somos',
    about: [
      'Top Air HVAC es una empresa local de calefacción y aire acondicionado, de propiedad y operación local, con base aquí en Smithfield, NC. Comenzamos este negocio porque creemos que los dueños de casas y negocios del Condado de Johnston merecen un servicio de aire y calefacción honesto y confiable, sin trucos para venderle de más y sin complicaciones.',
      'Vivimos y trabajamos en esta comunidad. Cuando llegamos a su puerta, recibe a un vecino que se preocupa por el trabajo, no a alguien enviado desde un centro de llamadas. Todos los estimados son gratis, todos los estimados son claros y cada trabajo se hace bien.',
    ],
    stats: [['100', '%', 'Local y Propio'], ['30', '', 'Días de Validez'], ['0', '$', 'Costo del Estimado'], ['12', '', 'Pueblos Servidos']],
    areaLabel: 'Dónde Trabajamos',
    areaH2: 'Sirviendo a la Zona del Triangle y Más',
    areaP: 'Con base en Smithfield, cubrimos el Condado de Johnston y toda la región cercana. Sin viajes largos y sin excusas. Si usted está cerca, vamos para allá.',
    areaNote: 'Toque Clayton, Smithfield o Garner para ver el servicio en ese pueblo.',
  },

  'ac-repair': {
    title: 'Reparación de Aire Acondicionado en Smithfield, NC | Top Air HVAC',
    desc: '¿Su aire acondicionado no enfría? Reparamos aire acondicionado en Smithfield, Clayton, Garner y alrededores. Llame al (919) 351 5082 o pida un estimado gratis.',
    h1: 'Reparación de Aire Acondicionado en Smithfield, NC y Alrededores',
    logoAlt: 'Logotipo de Top Air HVAC, reparación de aire acondicionado en Smithfield, NC',
    eyebrow: 'Reparación de Aire Acondicionado',
    lede: 'Top Air HVAC ofrece reparación de aire acondicionado en Smithfield, NC y alrededores. ¿No enfría? ¿Sale aire caliente? Diagnosticamos el problema y le devolvemos la comodidad sin complicaciones.',
    intro: [
      'Un aire acondicionado descompuesto en el verano de Carolina del Norte no es algo que se pueda dejar para después. Si su sistema no enfría, trabaja sin parar o hace un ruido que antes no hacía, podemos revisarlo y explicarle qué está pasando.',
      'Llámenos o envíe el formulario de estimado. Todos los estimados son gratis y todos los estimados son claros, para que conozca sus opciones antes de decidir.',
    ],
    signsTitle: 'Señales de Que Necesita Reparación de Aire Acondicionado en Smithfield, NC',
    signs: ['El aire que sale por las rejillas está tibio o es débil', 'El sistema funciona pero la casa no se enfría', 'Ruidos fuertes de roce o chirridos', 'El sistema se prende y se apaga muy seguido', 'Agua o hielo alrededor de la unidad interior o exterior', 'La cuenta de electricidad sube y nada más cambió'],
    note: '<strong>Revisiones rápidas antes de llamar.</strong> Asegúrese de que el termostato esté en modo de enfriar y a una temperatura más baja que la del cuarto. Revise que el filtro de aire no esté tapado. Mire el panel eléctrico por si se bajó un interruptor. Si nada de eso ayuda, llámenos. No siga usando un sistema que se está congelando o que hace ruidos de roce, porque puede causar más daño.',
    doTitle: 'Lo Que Reparamos',
    doList: ['Sistemas centrales de aire acondicionado', 'Bombas de calor con problemas en la temporada de calor', 'Casas y edificios comerciales ligeros'],
    faq: [
      { q: '¿Cuánto cuesta reparar un aire acondicionado?', a: 'Depende de lo que esté fallando y del equipo. No podemos darle una cifra honesta sin saber más del problema. Pida un estimado gratis y revisaremos sus opciones con usted.' },
      { q: '¿Debo reparar o reemplazar mi aire acondicionado?', a: 'Depende de la edad del sistema, de la reparación que necesita y de cómo ha estado funcionando. Si una reparación no tiene sentido, se lo diremos, y podemos hablar del reemplazo. Vea {{ac-installation|instalación de aire acondicionado}}.' },
      areaFaq,
    ],
    related: ['ac-installation', 'hvac-maintenance', 'heating-repair'],
  },

  'ac-installation': {
    title: 'Instalación de Aire Acondicionado en Smithfield, NC | Top Air HVAC',
    desc: 'Instalación y reemplazo de aire acondicionado en Smithfield, Clayton, Garner y alrededores. Equipos del tamaño correcto para su casa o negocio. Estimado gratis.',
    h1: 'Instalación de Aire Acondicionado en Smithfield, NC y Alrededores',
    logoAlt: 'Logotipo de Top Air HVAC, instalación de aire acondicionado en Smithfield, NC',
    eyebrow: 'Sistemas Nuevos y de Reemplazo',
    lede: 'Top Air HVAC hace instalación de aire acondicionado en Smithfield, NC y alrededores. Instalaciones nuevas hechas bien desde la primera vez, con equipos eficientes del tamaño correcto para su casa o negocio.',
    intro: [
      'Cambiar un aire acondicionado es una decisión importante. Le ayudamos a ver qué tamaño y tipo de sistema le conviene para su casa, y le damos un estimado claro para que pueda comparar sus opciones.',
      'El tamaño importa. Un sistema demasiado grande o demasiado pequeño no mantiene su casa cómoda y puede desgastarse más rápido. Por eso la meta es un equipo del tamaño correcto para su espacio, no una adivinanza.',
    ],
    signsTitle: 'Cuándo Pensar en la Instalación de Aire Acondicionado en Smithfield, NC',
    signs: ['Las reparaciones se van acumulando', 'Algunos cuartos están muy calientes y otros bien', 'El sistema no da abasto en el verano', 'Las cuentas de enfriamiento siguen subiendo', 'Está terminando una remodelación o ampliación', 'Su sistema viejo dejó de funcionar por completo'],
    note: '<strong>Ayúdenos a ayudarle.</strong> Cuando llame, cuéntenos qué cuartos están muy calientes o muy fríos, y la edad y la marca de su sistema actual si las sabe. Así su estimado le servirá más.',
    doTitle: 'Lo Que Instalamos',
    doList: ['Sistemas centrales de aire acondicionado', 'Bombas de calor', 'Reemplazo de sistemas existentes', 'Sistemas para casas y edificios comerciales ligeros'],
    faq: [
      { q: '¿Cómo sé qué tamaño de sistema necesito?', a: 'El tamaño depende de su casa, no solo de los pies cuadrados. El aislamiento, las ventanas, los ductos y cómo usa el espacio también importan. Tomamos todo eso en cuenta cuando preparamos su estimado.' },
      { q: '¿Es mejor reemplazar que reparar?', a: 'No siempre. Si su sistema es bastante nuevo y el problema es pequeño, una reparación puede ser la mejor opción. Vea {{ac-repair|reparación de aire acondicionado}}. Si las reparaciones se acumulan, el reemplazo puede tener más sentido. Le diremos con honestidad hacia dónde nos inclinamos.' },
      { q: '¿También instalan sistemas de calefacción?', a: 'Sí. Hacemos instalación y reemplazo de hornos y bombas de calor, además de reparación. Vea {{heating-repair|reparación de calefacción}} para más información.' },
    ],
    related: ['ac-repair', 'hvac-maintenance', 'heating-repair'],
  },

  'heating-repair': {
    title: 'Reparación de Calefacción en Smithfield, NC | Top Air HVAC',
    desc: '¿Su horno o bomba de calor no calienta? Reparamos calefacción en Smithfield, Clayton, Garner y alrededores. Pida un estimado gratis o llame al (919) 351 5082.',
    h1: 'Reparación de Calefacción en Smithfield, NC y Alrededores',
    logoAlt: 'Logotipo de Top Air HVAC, reparación de calefacción en Smithfield, NC',
    eyebrow: 'Hornos y Bombas de Calor',
    lede: 'Top Air HVAC ofrece reparación de calefacción en Smithfield, NC y alrededores. Hornos, bombas de calor y todo lo demás. Instalación, reparación y reemplazo hechos con cuidado.',
    intro: [
      'Un sistema de calefacción que no da abasto es más que una molestia en una noche fría de Carolina del Norte. Ya sea que tenga un horno o una bomba de calor, llámenos y cuéntenos qué está pasando.',
      'Todos los estimados son gratis y todos los estimados son claros. Si una reparación no tiene sentido para su sistema, se lo diremos y hablaremos del reemplazo con usted.',
    ],
    signsTitle: 'Señales de Que Necesita Reparación de Calefacción en Smithfield, NC',
    signs: ['Sale poco calor o nada de calor por las rejillas', 'El sistema funciona pero la casa sigue fría', 'Ruidos extraños al arrancar o mientras funciona', 'Un olor a quemado que no se quita', 'El sistema se prende y se apaga muy seguido', 'La cuenta de calefacción sube sin otro cambio'],
    safety: '<strong>La seguridad primero.</strong> Si huele a gas, salga de la casa de inmediato y llame al 911 o a su compañía de gas desde afuera. No use interruptores de luz ni nada que pueda hacer chispa. Si cree que puede haber un problema de monóxido de carbono, saque a todos afuera y llame al 911.',
    note: '<strong>Las bombas de calor trabajan todo el año.</strong> Una bomba de calor calienta y enfría su casa, así que un problema puede aparecer en verano o en invierno. Si su bomba de calor tiene dificultades en cualquier temporada, podemos revisarla.',
    doTitle: 'En Qué Trabajamos',
    doList: ['Hornos', 'Bombas de calor', 'Instalación y reemplazo de sistemas de calefacción', 'Casas y edificios comerciales ligeros'],
    faq: [
      { q: '¿Cómo sé si tengo un horno o una bomba de calor?', a: 'Una bomba de calor se ve como una unidad de aire acondicionado afuera de su casa y tanto calienta como enfría. Un horno quema combustible, como gas, o usa resistencias eléctricas para producir calor. Si no está seguro, cuéntenos lo que ve y le ayudamos a aclararlo.' },
      { q: '¿Pueden reemplazar mi sistema de calefacción?', a: 'Sí. Hacemos instalación y reemplazo de calefacción, además de reparación. Llámenos o envíe el formulario de estimado y cuéntenos sobre su sistema actual.' },
      areaFaq,
    ],
    related: ['hvac-maintenance', 'ac-installation', 'ac-repair'],
  },

  'hvac-maintenance': {
    title: 'Mantenimiento de Aire y Calefacción en Smithfield, NC | Top Air HVAC',
    desc: 'Mantenimiento de aire acondicionado y calefacción en Smithfield, Clayton, Garner y alrededores. Ayuda a evitar averías inesperadas. Pida un estimado gratis.',
    h1: 'Mantenimiento de Aire y Calefacción en Smithfield, NC y Alrededores',
    logoAlt: 'Logotipo de Top Air HVAC, mantenimiento de aire y calefacción en Smithfield, NC',
    eyebrow: 'Revisiones y Cuidado Preventivo',
    lede: 'Top Air HVAC ofrece mantenimiento de aire y calefacción en Smithfield, NC y alrededores. Mantenga su sistema funcionando de forma eficiente y evite averías inesperadas con mantenimiento preventivo regular.',
    intro: [
      'Su sistema de calefacción y aire acondicionado trabaja duro en Carolina del Norte. Enfría durante veranos largos y húmedos y calienta durante los días fríos. Una revisión ayuda a detectar problemas pequeños antes de que se conviertan en una avería en el día más caluroso o más frío del año.',
      'Damos mantenimiento tanto a sistemas de aire acondicionado como de calefacción. Llámenos o envíe el formulario de estimado y cuéntenos sobre su sistema.',
    ],
    signsTitle: 'Por Qué Importa el Mantenimiento de Aire y Calefacción en Smithfield, NC',
    signs: ['Detectar problemas pequeños a tiempo', 'Ayudar a que su sistema funcione de forma eficiente', 'Ayudar a evitar averías inesperadas', 'Estar al tanto de la edad y la condición de su equipo'],
    note: '<strong>Lo que usted mismo puede hacer.</strong> Cambie o limpie el filtro de aire con regularidad. Mantenga la unidad exterior libre de hojas, hierba y escombros. Mantenga despejadas las rejillas de entrada y salida de aire. Estas cosas pequeñas ayudan a cualquier sistema.',
    doTitle: 'A Qué Damos Mantenimiento',
    doList: ['Sistemas de aire acondicionado', 'Hornos y bombas de calor', 'Casas y edificios comerciales ligeros'],
    faq: [
      { q: '¿Con qué frecuencia debo revisar mi sistema?', a: 'Muchos dueños de casa programan una revisión antes de la temporada de calor y otra antes de la temporada de frío. Llámenos y hablamos de lo que tiene sentido para su sistema.' },
      { q: '¿Qué pasa si encuentran un problema?', a: 'Le diremos lo que encontramos y le daremos un estimado claro. Usted decide qué hacer. Vea {{ac-repair|reparación de aire acondicionado}} y {{heating-repair|reparación de calefacción}}.' },
      areaFaq,
    ],
    related: ['ac-repair', 'heating-repair', 'ac-installation'],
  },

  smithfield: {
    title: 'Servicio de Aire y Calefacción en Smithfield, NC | Top Air HVAC',
    desc: 'Top Air HVAC tiene su base en Smithfield, NC. Reparación e instalación de aire acondicionado, calefacción y mantenimiento. Llame al (919) 351 5082.',
    h1: 'Servicio de Aire Acondicionado y Calefacción en Smithfield, NC',
    logoAlt: 'Logotipo de Top Air HVAC, servicio de aire acondicionado y calefacción en Smithfield, NC',
    eyebrow: 'Nuestra Base',
    lede: 'Para servicio de aire acondicionado y calefacción en Smithfield, NC, llame a Top Air, una empresa de propiedad y operación local con base aquí mismo en el pueblo.',
    intro: [
      'Vivimos y trabajamos en esta comunidad. Cuando usted llama a Top Air desde Smithfield, llama a un vecino, no a un centro de llamadas.',
      'Hacemos trabajos de aire y calefacción residencial y servicios comerciales ligeros para negocios locales. Todos los estimados son gratis y todos los estimados son claros.',
    ],
    blocks: {
      'ac-repair': '¿Su aire no enfría en Smithfield? Diagnosticamos el problema y le explicamos sus opciones.',
      'ac-installation': '¿Va a reemplazar o agregar un aire acondicionado? Buscamos el tamaño correcto para su espacio.',
      'heating-repair': '¿Su horno o bomba de calor no da abasto? Llámenos y cuéntenos qué pasa.',
      'hvac-maintenance': 'Una revisión puede ayudarle a evitar averías inesperadas.',
    },
    nearby: ['clayton', 'garner'],
    faq: [
      { q: '¿Dónde tiene su base Top Air?', a: 'Tenemos nuestra base en Smithfield, Carolina del Norte, y servimos al Condado de Johnston y la región cercana. Llame al (919) 351 5082 para comunicarse con nosotros.' },
      { q: '¿Trabajan en negocios además de casas?', a: 'Sí. Hacemos trabajos residenciales y servicios comerciales ligeros para negocios locales.' },
      { q: '¿Cómo obtengo un estimado?', a: 'Todos los estimados son gratis. Llame al (919) 351 5082 o use el formulario de esta página, y nos comunicaremos con usted dentro de 1 día hábil.' },
    ],
  },

  clayton: {
    title: 'Servicio de Aire y Calefacción en Clayton, NC | Top Air HVAC',
    desc: 'Reparación e instalación de aire acondicionado, calefacción y mantenimiento en Clayton, NC con Top Air HVAC. Llame al (919) 351 5082 o pida un estimado.',
    h1: 'Servicio de Aire Acondicionado y Calefacción en Clayton, NC',
    logoAlt: 'Logotipo de Top Air HVAC, servicio de aire acondicionado y calefacción en Clayton, NC',
    eyebrow: 'Sirviendo a Clayton y al Condado de Johnston',
    lede: 'Top Air ofrece servicio de aire acondicionado y calefacción en Clayton, NC y en el resto del Condado de Johnston desde nuestra base en Smithfield.',
    intro: [
      'Si su aire acondicionado deja de funcionar o su calefacción no da abasto, llámenos. Clayton es parte de nuestra área de servicio en el Condado de Johnston, y estamos cerca, en Smithfield.',
      'Sin viajes largos y sin excusas. Si usted está cerca, vamos para allá. Todos los estimados son gratis y todos los estimados son claros.',
    ],
    blocks: {
      'ac-repair': '¿Su aire sopla aire caliente en Clayton? Diagnosticamos el problema y le explicamos sus opciones.',
      'ac-installation': '¿Es hora de un sistema nuevo? Lo dimensionamos para su casa o negocio.',
      'heating-repair': '¿Problemas con su horno o bomba de calor? Cuéntenos qué pasa.',
      'hvac-maintenance': 'Revisiones para ayudarle a evitar averías inesperadas.',
    },
    nearby: ['smithfield', 'garner'],
    faq: [
      { q: '¿Trabajan en Clayton, NC?', a: 'Sí. Clayton es parte de nuestra área de servicio en el Condado de Johnston. Tenemos nuestra base en Smithfield.' },
      { q: '¿Qué servicios ofrecen en Clayton?', a: 'Ofrecemos {{ac-repair|reparación de aire acondicionado}}, {{ac-installation|instalación de aire acondicionado}}, {{heating-repair|reparación de calefacción}} y {{hvac-maintenance|mantenimiento de aire y calefacción}} para casas y edificios comerciales ligeros.' },
      { q: '¿Cómo obtengo un estimado?', a: 'Todos los estimados son gratis. Llame al (919) 351 5082 o use el formulario de esta página, y nos comunicaremos con usted dentro de 1 día hábil.' },
    ],
  },

  garner: {
    title: 'Servicio de Aire y Calefacción en Garner, NC | Top Air HVAC',
    desc: 'Reparación e instalación de aire acondicionado, calefacción y mantenimiento en Garner, NC con Top Air HVAC. Llame al (919) 351 5082 o pida un estimado.',
    h1: 'Servicio de Aire Acondicionado y Calefacción en Garner, NC',
    logoAlt: 'Logotipo de Top Air HVAC, servicio de aire acondicionado y calefacción en Garner, NC',
    eyebrow: 'Sirviendo a Garner y al Condado de Wake',
    lede: 'Top Air ofrece servicio de aire acondicionado y calefacción en Garner, NC y la región cercana desde nuestra base en Smithfield.',
    intro: [
      'Garner es parte de la región más amplia que cubrimos más allá del Condado de Johnston. Si su aire acondicionado o su calefacción le está dando problemas, llámenos y cuéntenos qué está pasando.',
      'Todos los estimados son gratis y todos los estimados son claros. Somos una empresa local y tratamos cada trabajo como el trabajo de un vecino.',
    ],
    blocks: {
      'ac-repair': '¿Su aire no enfría en Garner? Llámenos y lo revisamos.',
      'ac-installation': '¿Piensa reemplazar su sistema? Le ayudamos a elegir el tamaño correcto.',
      'heating-repair': '¿La calefacción no funciona bien? Trabajamos con hornos y bombas de calor.',
      'hvac-maintenance': 'Mantenimiento preventivo para su aire acondicionado y su calefacción.',
    },
    nearby: ['clayton', 'smithfield'],
    faq: [
      { q: '¿Trabajan en Garner, NC?', a: 'Sí. Garner es parte del área que cubrimos. Tenemos nuestra base en Smithfield y servimos al Condado de Johnston y la región cercana.' },
      { q: '¿Qué servicios ofrecen en Garner?', a: 'Ofrecemos {{ac-repair|reparación de aire acondicionado}}, {{ac-installation|instalación de aire acondicionado}}, {{heating-repair|reparación de calefacción}} y {{hvac-maintenance|mantenimiento de aire y calefacción}} para casas y edificios comerciales ligeros.' },
      { q: '¿Cómo obtengo un estimado?', a: 'Todos los estimados son gratis. Llame al (919) 351 5082 o use el formulario de esta página, y nos comunicaremos con usted dentro de 1 día hábil.' },
    ],
  },
};
