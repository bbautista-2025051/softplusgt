export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface MetricItem {
  id: string;
  prefix?: string;
  target: number;
  suffix?: string;
  unitSingular?: string;
  unitPlural?: string;
  displayStatic?: string;
  label: string;
  description: string;
}

export interface OperationalBrake {
  code: string;
  problemTitle: string;
  problemDetail: string;
  antidoteTitle: string;
  antidoteDetail: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
}

export interface WorkStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface CompanyValue {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  legalName: 'Software Plus',
  brandName: 'SoftPlus GT',
  alternateNames: ['SoftPlus', 'Software Plus Guatemala'],
  foundedYear: 2024,
  slogan: 'Transformamos tu idea en tecnología.',
  siteUrl: 'https://softplusgt.com',
  description:
    'Software a la medida, infraestructura en la nube, aplicaciones web, ciberseguridad, hardware y soluciones tecnológicas listas para implementar en empresas de Guatemala y Centroamérica. Con Nimbo+ como copiloto.',
  priceRange: '$$',
  currenciesAccepted: 'GTQ, USD',
  contact: {
    phoneDisplay: '+502 3011 5830',
    phoneHref: 'tel:+50230115830',
    email: 'ventas@softplusgt.com',
    emailHref: 'mailto:ventas@softplusgt.com',
    whatsappUrl:
      'https://wa.me/50230115830?text=Hola%20SoftPlus%20GT%2C%20vengo%20del%20sitio%20web%20y%20quiero%20conversar%20sobre%20un%20proyecto.',
    whatsappBase: 'https://wa.me/50230115830',
    addressShort: 'Vía 4 1-00, Zona 4, Oficina 1003, Edificio TEC II',
    region: 'Guatemala, Centroamérica',
    mapsUrl:
      'https://maps.google.com/?q=V%C3%ADa+4+1-00+Zona+4+Oficina+1003+Edificio+TEC+II+Ciudad+de+Guatemala',
    coordinates: {
      latitude: 14.624,
      longitude: -90.5155,
    },
    schedule: 'Lunes a viernes, de 08:00 a 17:00 (GMT-6)',
    scheduleNote:
      'Los mensajes recibidos fuera de horario se responden a primera hora del siguiente día hábil. Solicitudes por correo se atienden en menos de 24 horas.',
  },
  copyright: '© 2026 Software Plus. Todos los derechos reservados. · Hecho en Guatemala',
} as const;

export const MAIN_NAV: NavItem[] = [
  {
    label: 'Servicios',
    href: '/servicios',
    description: 'Las 6 corrientes tecnológicas del suelo a la órbita',
  },
  {
    label: 'Tecnologías',
    href: '/tecnologias',
    description: 'Instrumental técnico: Web, Datos, Cloud y Móvil',
  },
  {
    label: 'Equipos',
    href: '/equipos',
    description: 'Hardware empresarial configurado y listo para operar',
  },
  {
    label: 'Nosotros',
    href: '/nosotros',
    description: 'Misión, valores, cifras reales y compromiso en Guatemala',
  },
  {
    label: 'Nimbo+',
    href: '/nimbo',
    description: 'Conoce a nuestro quetzal copiloto de la nube',
    badge: 'Copiloto',
  },
  {
    label: 'Contacto',
    href: '/contacto',
    description: 'Cotización por escrito sin compromiso en menos de 24 h',
  },
];

export const HERO_PHASES = [
  {
    id: 'despegue-inicial',
    code: 'ALT-01',
    eyebrow: 'Soluciones tecnológicas · Guatemala',
    altitude: '00 · Plataforma',
    title: 'Transformamos tu idea en tecnología.',
    lead: 'Software a la medida, infraestructura en la nube y equipo tecnológico. Todo con un solo socio, aquí en Guatemala.',
    telemetry: {
      status: 'Sistemas listos para despegue',
      sla: '99.9% Disponibilidad objetivo',
      response: '< 24h Respuesta técnica',
      location: 'Zona 4, Ciudad de Guatemala',
    },
  },
  {
    id: 'diagnostico-suelo',
    code: 'ALT-02',
    eyebrow: 'Despegue',
    altitude: '01 · Diagnóstico en tierra',
    title: 'Tu idea todavía está en el suelo.',
    lead: 'Igual que esta ciudad: llena de energía, pero atada a procesos manuales, servidores viejos y sistemas que no se hablan entre sí.',
    telemetry: {
      status: 'Detectando cuellos de botella',
      sla: '0 Amarre a licencias por usuario',
      response: 'Migración sin detener operación',
      location: 'Cobertura Guatemala y Centroamérica',
    },
  },
  {
    id: 'vuelo-orbita',
    code: 'ALT-03',
    eyebrow: 'Órbita',
    altitude: '02 · Vuelo autónomo',
    title: 'Nosotros la ponemos en vuelo.',
    lead: 'Y Nimbo+, nuestro quetzal de la nube, te guía por todo el camino desde la arquitectura inicial hasta el monitoreo 24/7.',
    telemetry: {
      status: 'Operación en velocidad crucero',
      sla: '100% Propiedad de tu código y datos',
      response: '24/7 Monitoreo y acompañamiento',
      location: 'AWS · Azure · Google Cloud · On-Prem',
    },
  },
] as const;

export const OPERATIONAL_BRAKES: OperationalBrake[] = [
  {
    code: '01',
    problemTitle: 'Tu operación depende de una hoja de cálculo',
    problemDetail:
      'Y de la persona que sabe usarla. Si se va, se va el proceso completo, junto con la trazabilidad del negocio.',
    antidoteTitle: 'Software centralizado hecho para tu flujo',
    antidoteDetail:
      'Construimos el sistema a la medida de tu operación con roles, respaldos, auditoría y 100% propiedad del código.',
    relatedServiceSlug: 'software-a-medida',
    relatedServiceLabel: 'Software a medida',
  },
  {
    code: '02',
    problemTitle: 'El servidor vive debajo de un escritorio',
    problemDetail:
      'Nadie recuerda cuándo fue el último respaldo verificado, cuánto cuesta una caída ni quién tiene la contraseña maestra.',
    antidoteTitle: 'Migración a la nube sin apagar tu empresa',
    antidoteDetail:
      'Llevamos tus cargas a infraestructura cloud segura con 99.9% de disponibilidad objetivo, respaldos automáticos y monitoreo 24/7.',
    relatedServiceSlug: 'nube',
    relatedServiceLabel: 'Creación y migración a la nube',
  },
  {
    code: '03',
    problemTitle: 'La web se ve bien, pero no vende',
    problemDetail:
      'Recibe visitas, no contactos comerciales. Informa de manera estática, pero no convierte a nadie en cliente real.',
    antidoteTitle: 'Aplicaciones web veloces orientadas a conversión',
    antidoteDetail:
      'Diseñamos portales y sitios con métricas 90+, arquitectura SEO técnica y recorridos pensados para generar oportunidades.',
    relatedServiceSlug: 'aplicaciones-web',
    relatedServiceLabel: 'Aplicaciones web',
  },
];

export const COMPANY_METRICS: MetricItem[] = [
  {
    id: 'clientes',
    prefix: '+',
    target: 60,
    label: 'Clientes atendidos',
    description: 'Empresas y equipos que ya trabajaron con nosotros',
  },
  {
    id: 'trayectoria',
    target: 2,
    unitSingular: ' año',
    unitPlural: ' años',
    label: 'Operando en Guatemala',
    description: 'Creciendo por recomendación, no por publicidad',
  },
  {
    id: 'tecnologias',
    target: 50,
    suffix: '+',
    label: 'Tecnologías dominadas',
    description: 'Del front-end al datacenter, sin intermediarios',
  },
  {
    id: 'soporte',
    target: 24,
    displayStatic: '24/7',
    label: 'Soporte técnico',
    description: 'Acompañamiento real después de la entrega',
  },
];

export const WORK_PROCESS: WorkStep[] = [
  {
    number: '01',
    title: 'Comparte tus ideas',
    description:
      'Nos cuentas qué problema operativo quieres resolver, qué tienes funcionando hoy y hacia dónde quieres llevar tu empresa.',
    deliverable: 'Sesión inicial de entendimiento',
  },
  {
    number: '02',
    title: 'Discútelo con nuestros expertos',
    description:
      'Aterrizamos requerimientos directamente con ingeniería —sin vendedores intermediarios— para definir la arquitectura correcta.',
    deliverable: 'Diagnóstico y alcance técnico',
  },
  {
    number: '03',
    title: 'Obtén una cotización gratis',
    description:
      'Recibes una propuesta clara por escrito con fases, tiempos estimados, entregables verificables e inversión sin compromiso.',
    deliverable: 'Propuesta formal por escrito',
  },
  {
    number: '04',
    title: 'Inicia el proyecto',
    description:
      'Arrancamos con entregas iterativas, visibilidad constante del avance, transferencia de código y soporte continuo post-lanzamiento.',
    deliverable: 'Despliegue y operación acompañada',
  },
];

export const COMPANY_MISSION =
  'Potenciar el éxito de nuestros clientes mediante el desarrollo de soluciones de software innovadoras y personalizadas. Nos comprometemos a ofrecer productos de alta calidad y un servicio excepcional, adaptándonos continuamente a las necesidades del mercado.';

export const COMPANY_ABOUT_INTRO =
  'En Software Plus transformamos ideas en soluciones tecnológicas. Desarrollamos aplicaciones web a la medida, migramos y operamos infraestructura en la nube y equipamos a empresas guatemaltecas con tecnología de última generación.';

export const COMPANY_VALUES: CompanyValue[] = [
  {
    number: '01',
    title: 'Innovación continua',
    description:
      'Adoptamos las últimas tecnologías para mantener a nuestros clientes a la vanguardia, no para presumirlas.',
  },
  {
    number: '02',
    title: 'Excelencia en servicio',
    description:
      'Cada proyecto se trata con el máximo nivel de profesionalismo y dedicación, del primer correo al soporte.',
  },
  {
    number: '03',
    title: 'Compromiso local',
    description:
      'Orgullosamente guatemaltecos, impulsando el crecimiento tecnológico nacional con talento de aquí.',
  },
];

export const CONFIDENTIALITY_SECTORS = {
  policy:
    'Hemos trabajado en salud, banca y finanzas, industria, telecomunicaciones, retail y educación. No publicamos los nombres de nuestros clientes: cada proyecto es confidencial salvo que ellos mismos autoricen lo contrario.',
  sectors: [
    { name: 'Salud', detail: 'Trazabilidad clínica, portales de atención e infraestructura protegida.' },
    { name: 'Banca y finanzas', detail: 'Integraciones seguras, auditoría TI y cumplimiento técnico.' },
    { name: 'Industria', detail: 'Digitalización de planta, inventarios y automatización operativa.' },
    { name: 'Telecomunicaciones', detail: 'Sistemas de alta disponibilidad, redes y monitoreo continuo.' },
    { name: 'Retail', detail: 'Comercio digital veloz, sincronización ERP y facturación.' },
    { name: 'Educación', detail: 'Plataformas académicas escalables, portales y gestión en la nube.' },
  ],
};
