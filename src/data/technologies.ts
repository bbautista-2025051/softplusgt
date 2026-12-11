export interface TechItem {
  name: string;
  categoryCode: '01' | '02' | '03' | '04';
  role: string;
  highlight?: boolean;
}

export interface TechCategory {
  code: '01' | '02' | '03' | '04';
  slug: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface TechPartner {
  name: string;
  domain: 'Cloud & Infraestructura' | 'Contenedores' | 'Hardware Empresarial';
  detail: string;
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    code: '01',
    slug: 'plataforma-web',
    title: 'Plataforma Web',
    subtitle: 'Interfaces veloces y backends modulares',
    description:
      'Arquitecturas frontend y backend modernas para sistemas empresariales, APIs de alto rendimiento y sitios de carga instantánea.',
  },
  {
    code: '02',
    slug: 'base-de-datos',
    title: 'Base de Datos',
    subtitle: 'Integridad transaccional, analítica y baja latencia',
    description:
      'Motores relacionales, documentales y en memoria seleccionados según el volumen transaccional, consistencia y velocidad que exige cada negocio.',
  },
  {
    code: '03',
    slug: 'nube-y-devops',
    title: 'Nube y DevOps',
    subtitle: 'Infraestructura resiliente, segura y automatizada',
    description:
      'Despliegues reproducibles, servidores Linux endurecidos, contenedores y operación multi-cloud con monitoreo continuo.',
  },
  {
    code: '04',
    slug: 'aplicaciones-moviles',
    title: 'Aplicaciones Móviles',
    subtitle: 'Operación en campo e interfaces multiplataforma',
    description:
      'Aplicaciones móviles nativas y progresivas (PWA) conectadas en tiempo real con el núcleo operativo de tu empresa.',
  },
];

export const TECHNOLOGIES: TechItem[] = [
  // 01 Plataforma Web
  { name: 'React', categoryCode: '01', role: 'Interfaces interactivas y paneles complejos', highlight: true },
  { name: 'TypeScript', categoryCode: '01', role: 'Tipado estricto y mantenibilidad a largo plazo', highlight: true },
  { name: 'Astro', categoryCode: '01', role: 'Arquitectura web ultrarrápida orientada a rendimiento', highlight: true },
  { name: 'Node.js', categoryCode: '01', role: 'APIs escalables y servicios en tiempo real', highlight: true },
  { name: 'JavaScript', categoryCode: '01', role: 'Ecosistema estándar para la plataforma web moderna' },
  { name: 'Tailwind CSS', categoryCode: '01', role: 'Sistemas de diseño consistentes y ligeros' },
  { name: 'PHP', categoryCode: '01', role: 'Integración y evolución de plataformas web empresariales' },
  { name: 'Laravel', categoryCode: '01', role: 'Aplicaciones backend robustas y ciclos ágiles', highlight: true },
  { name: 'Python', categoryCode: '01', role: 'Automatización, procesamiento de datos y servicios backend', highlight: true },
  { name: 'WordPress', categoryCode: '01', role: 'Gestión editorial optimizada cuando el flujo lo amerita' },

  // 02 Base de Datos
  { name: 'PostgreSQL', categoryCode: '02', role: 'Motor relacional avanzado para cargas críticas', highlight: true },
  { name: 'MySQL', categoryCode: '02', role: 'Base relacional confiable de amplia compatibilidad' },
  { name: 'SQL Server', categoryCode: '02', role: 'Entornos corporativos e integración con ERPs existentes', highlight: true },
  { name: 'MongoDB', categoryCode: '02', role: 'Almacenamiento documental flexible de alta escritura' },
  { name: 'Redis', categoryCode: '02', role: 'Caché en memoria, colas de trabajo y sesiones ultrarrápidas', highlight: true },

  // 03 Nube y DevOps
  { name: 'AWS', categoryCode: '03', role: 'Infraestructura cloud global, cómputo, redes y almacenamiento', highlight: true },
  { name: 'Microsoft Azure', categoryCode: '03', role: 'Nube empresarial e integración con ecosistema Microsoft', highlight: true },
  { name: 'Google Cloud', categoryCode: '03', role: 'Plataforma cloud de alto rendimiento, datos y contenedores', highlight: true },
  { name: 'Docker', categoryCode: '03', role: 'Contenedorización reproducible entre desarrollo y producción', highlight: true },
  { name: 'Linux', categoryCode: '03', role: 'Sistemas operativos de servidor estables y endurecidos' },
  { name: 'Nginx', categoryCode: '03', role: 'Proxy inverso, balanceo de carga y terminación TLS veloz' },

  // 04 Aplicaciones Móviles
  { name: 'React Native', categoryCode: '04', role: 'Aplicaciones móviles iOS y Android con base compartida', highlight: true },
  { name: 'PWA', categoryCode: '04', role: 'Aplicaciones web instalables con soporte resiliente', highlight: true },
  { name: 'Expo', categoryCode: '04', role: 'Despliegue, compilación y actualización móvil ágil' },
];

export const TECH_PARTNERS: TechPartner[] = [
  {
    name: 'AWS',
    domain: 'Cloud & Infraestructura',
    detail: 'Arquitecturas EC2, RDS, S3, VPC, CloudFront y respaldos automatizados.',
  },
  {
    name: 'Microsoft Azure',
    domain: 'Cloud & Infraestructura',
    detail: 'Entornos corporativos, máquinas virtuales, redes híbridas y correo empresarial.',
  },
  {
    name: 'Google Cloud',
    domain: 'Cloud & Infraestructura',
    detail: 'Cómputo elástico, contenedores, almacenamiento distribuido y analítica.',
  },
  {
    name: 'Docker',
    domain: 'Contenedores',
    detail: 'Estandarización de entornos, despliegues sin fricción y aislamiento limpio.',
  },
  {
    name: 'Lenovo',
    domain: 'Hardware Empresarial',
    detail: 'Portátiles ThinkPad, estaciones de trabajo y servidores empresariales.',
  },
  {
    name: 'HP',
    domain: 'Hardware Empresarial',
    detail: 'Equipos corporativos ProBook/EliteBook, estaciones y soluciones de oficina.',
  },
];
