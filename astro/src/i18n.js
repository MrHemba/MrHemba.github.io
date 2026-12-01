// Todo el texto del portafolio vive aquí, en español e inglés.
// Para cambiar algo, edita este archivo y vuelve a publicar con: npm run deploy

export const contact = {
  email: 'hembaanthony5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anthony-hemba',
  github: 'https://github.com/mrhemba',
  whatsapp: 'https://wa.me/593978846536',
};

export const stack = [
  { group: { es: 'Móvil', en: 'Mobile' }, items: ['Flutter', 'Dart', 'Android Studio'] },
  { group: { es: 'Web', en: 'Web' }, items: ['React', 'JavaScript', 'HTML / CSS', 'Astro'] },
  { group: { es: 'Backend y escritorio', en: 'Backend & desktop' }, items: ['Java', 'Python', 'C#', 'C / C++'] },
  { group: { es: 'Datos', en: 'Data' }, items: ['SQL', 'MySQL', 'SQL Server', 'SQLite', 'Supabase', 'Power BI'] },
  { group: { es: 'Herramientas', en: 'Tools' }, items: ['Git', 'GitHub', 'Excel avanzado'] },
];

export const projects = [
  {
    id: 'tricitrace',
    name: 'TriciTrace',
    tags: ['Flutter', 'React', 'Supabase', 'Geofencing'],
    images: ['/img/tricitrace-app.webp', '/img/tricitrace-logo.webp'],
    link: 'https://github.com/MrHemba/TriciTrace-Oficial',
    es: {
      kind: 'App móvil + panel web',
      desc: 'Plataforma tipo Uber para pedir tricimotos. App en Flutter para pasajeros y conductores, panel web en React con Supabase, ubicación en tiempo real, geofencing y zonas de servicio. Publicada en Google Play.',
    },
    en: {
      kind: 'Mobile app + web dashboard',
      desc: 'Uber-style platform to book tricycle taxis. Flutter app for riders and drivers, React + Supabase web dashboard, real-time location, geofencing and service zones. Published on Google Play.',
    },
  },
  {
    id: 'sge',
    name: 'SGE — Gestión de Tilapias',
    tags: ['Java', 'SQLite', 'Dashboard'],
    images: ['/img/sge-dashboard.webp'],
    link: 'https://github.com/mrhemba',
    es: {
      kind: 'App de escritorio',
      desc: 'Sistema de pedidos y entregas para un negocio de tilapia: clientes, pedidos, historial, contabilidad, usuarios y un dashboard con tasa de cobro, ventas por mes y mejores clientes.',
    },
    en: {
      kind: 'Desktop app',
      desc: 'Order and delivery system for a tilapia business: customers, orders, history, accounting, users and a dashboard with collection rate, monthly sales and top customers.',
    },
  },
  {
    id: 'facturgamer',
    name: 'FacturGamer',
    tags: ['ERP', { es: 'Facturación', en: 'Invoicing' }, { es: 'Inventario', en: 'Inventory' }],
    cover: { label: 'ERP', from: '#0ea5e9', to: '#22c55e' },
    link: 'https://github.com/mrhemba',
    es: {
      kind: 'ERP',
      desc: 'ERP de facturación e inventario que administra la tienda online ByteX Store: productos, ventas y facturación desde un solo sistema.',
    },
    en: {
      kind: 'ERP',
      desc: 'Invoicing and inventory ERP that runs the ByteX Store online shop: products, sales and billing in one system.',
    },
  },
  {
    id: 'worship',
    name: 'Bytex Worship',
    tags: [{ es: 'Proyección en vivo', en: 'Live projection' }, { es: 'Letras y Biblia', en: 'Lyrics & Bible' }],
    cover: { label: 'B', from: '#3b82f6', to: '#8b5cf6' },
    es: {
      kind: 'App de proyección',
      desc: 'App para proyectar en vivo letras de canciones y pasajes de la Biblia en iglesias, pensada para operar rápido durante el servicio.',
    },
    en: {
      kind: 'Live projection app',
      desc: 'App that projects song lyrics and Bible passages live in churches, built to be operated quickly during a service.',
    },
  },
  {
    id: 'dashboard',
    name: 'Dashboard de Datos',
    tags: ['Power BI', 'Excel', 'SQL Server'],
    cover: { label: 'BI', from: '#f59e0b', to: '#ef4444' },
    es: {
      kind: 'Análisis de datos',
      desc: 'Visualización para toma de decisiones: integración de varias fuentes de datos con reportes automatizados en Excel y Power BI.',
    },
    en: {
      kind: 'Data analytics',
      desc: 'Decision-making dashboards: several data sources combined into automated Excel and Power BI reports.',
    },
  },
];

export const t = {
  es: {
    lang: 'es',
    title: 'Anthony Hemba — Desarrollador de Software Full-Stack',
    description: 'Desarrollador full-stack en Ecuador. Apps web, móviles y de escritorio. Disponible para trabajo remoto y freelance.',
    nav: { about: 'Sobre mí', stack: 'Stack', projects: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    switchLabel: 'EN',
    switchHref: '/en/',
    available: 'Disponible para trabajo remoto y freelance',
    role: 'Desarrollador de Software Full-Stack',
    tagline: 'Construyo aplicaciones web, móviles y de escritorio desde la idea hasta la publicación. Fundador de H&G Systems.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contáctame',
    location: 'Buena Fe, Ecuador · Trabajo remoto',
    aboutTitle: 'Sobre mí',
    about: [
      'Soy Anthony Josué Hemba González, desarrollador de software full-stack y estudiante de Ingeniería de Software en la Universidad Técnica Estatal de Quevedo (UTEQ).',
      'Con mi firma H&G Systems desarrollo software a medida para negocios y emprendedores: apps móviles en Flutter, paneles web en React y sistemas de gestión y facturación en Java y SQL. Me encargo de todo el ciclo: diseño, desarrollo, base de datos y publicación.',
      'También tengo formación en datos e inteligencia artificial, lo que me ayuda a construir sistemas que no solo funcionan, sino que muestran la información que el negocio necesita para decidir.',
    ],
    stats: [
      { n: '5+', l: 'proyectos reales' },
      { n: '3', l: 'certificaciones' },
      { n: 'Web · Móvil · Escritorio', l: 'plataformas' },
    ],
    stackTitle: 'Stack y herramientas',
    projectsTitle: 'Proyectos',
    projectsIntro: 'Software construido para clientes reales y productos propios.',
    viewCode: 'Ver en GitHub',
    expTitle: 'Experiencia',
    experience: [
      { role: 'Fundador y Desarrollador de Software', org: 'H&G Systems · Autónomo · Remoto', date: 'abr. 2025 – actualidad', points: ['Apps móviles, web y de escritorio a medida para clientes y proyectos propios.', 'Diseño y desarrollo de TriciTrace, plataforma de transporte bajo demanda con geofencing.', 'Sistemas de facturación, inventario y gestión para pequeños negocios.'] },
      { role: 'Gerente asistente', org: 'Sociedad Civil Max S.C. · Buena Fe', date: 'may. 2022 – ene. 2024', points: ['Apoyo en la gestión operativa y administrativa del negocio.'] },
    ],
    certTitle: 'Formación y certificaciones',
    certs: [
      'Ingeniería de Software — UTEQ (en curso)',
      'Python e Inteligencia Artificial — Samsung Innovation Campus',
      'Data-Driven Decisions Specialist — Coding Bootcamp ESPOL',
      'Microsoft Office Specialist: Excel Associate — Microsoft',
    ],
    contactTitle: '¿Trabajamos juntos?',
    contactText: '¿Tienes un proyecto, una idea o un equipo que necesita un desarrollador? Escríbeme y te respondo pronto.',
    footer: 'Hecho con Astro desde Buena Fe, Ecuador.',
  },
  en: {
    lang: 'en',
    title: 'Anthony Hemba — Full-Stack Software Developer',
    description: 'Full-stack developer based in Ecuador. Web, mobile and desktop apps. Open to remote and freelance work.',
    nav: { about: 'About', stack: 'Stack', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    switchLabel: 'ES',
    switchHref: '/',
    available: 'Open to remote & freelance work',
    role: 'Full-Stack Software Developer',
    tagline: 'I build web, mobile and desktop applications from idea to release. Founder of H&G Systems.',
    ctaProjects: 'See projects',
    ctaContact: 'Contact me',
    location: 'Ecuador (UTC-5) · Remote',
    aboutTitle: 'About me',
    about: [
      "I'm Anthony Josué Hemba González, a full-stack software developer and Software Engineering student at Universidad Técnica Estatal de Quevedo (UTEQ), Ecuador.",
      'Through my studio H&G Systems I build custom software for businesses and entrepreneurs: Flutter mobile apps, React web dashboards, and management and invoicing systems in Java and SQL. I handle the full cycle: design, development, database and release.',
      'I also have training in data and AI, which helps me build systems that not only work but surface the information a business needs to make decisions.',
    ],
    stats: [
      { n: '5+', l: 'real projects' },
      { n: '3', l: 'certifications' },
      { n: 'Web · Mobile · Desktop', l: 'platforms' },
    ],
    stackTitle: 'Stack & tools',
    projectsTitle: 'Projects',
    projectsIntro: 'Software built for real clients and my own products.',
    viewCode: 'View on GitHub',
    expTitle: 'Experience',
    experience: [
      { role: 'Founder & Software Developer', org: 'H&G Systems · Self-employed · Remote', date: 'Apr 2025 – present', points: ['Custom mobile, web and desktop apps for clients and in-house products.', 'Designed and built TriciTrace, an on-demand ride platform with geofencing.', 'Invoicing, inventory and management systems for small businesses.'] },
      { role: 'Assistant Manager', org: 'Sociedad Civil Max S.C. · Ecuador', date: 'May 2022 – Jan 2024', points: ['Supported day-to-day operations and administration of the business.'] },
    ],
    certTitle: 'Education & certifications',
    certs: [
      'B.Sc. Software Engineering — UTEQ (in progress)',
      'Python & Artificial Intelligence — Samsung Innovation Campus',
      'Data-Driven Decisions Specialist — Coding Bootcamp ESPOL',
      'Microsoft Office Specialist: Excel Associate — Microsoft',
    ],
    contactTitle: "Let's work together",
    contactText: 'Have a project, an idea or a team that needs a developer? Send me a message and I will get back to you soon.',
    footer: 'Built with Astro in Buena Fe, Ecuador.',
  },
};
