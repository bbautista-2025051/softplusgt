export type NimboPoseKey = 'vuela' | 'senala' | 'escudo' | 'piensa' | 'celebra' | 'saluda';

export interface NimboState {
  pose: NimboPoseKey;
  name: string;
  badge: string;
  context: string;
  description: string;
  quote: string;
}

export interface NimboAnatomyItem {
  code: string;
  part: string;
  meaning: string;
}

export const NIMBO_PROFILE = {
  name: 'Nimbo+',
  species: 'Quetzal de la nube · Copiloto tecnológico',
  origin: 'Ciudad de Guatemala · Nacido entre infraestructura cloud e identidad chapina',
  intro:
    'Nimbo+ es el copiloto oficial de SoftPlus GT: un quetzal formado por nubes de alta disponibilidad, sensores ópticos cian y el emblema "+" en el pecho. Su misión es traducir decisiones complejas de software, servidores y seguridad a un lenguaje claro, humano y accionable.',
  philosophy:
    'La tecnología empresarial no tiene por qué sentirse fría ni críptica. Nimbo+ acompaña cada etapa del vuelo —desde el primer diagnóstico en tierra hasta la operación 24/7 en órbita— señalando riesgos reales, celebrando entregas limpias y manteniendo el rumbo.',
};

export const NIMBO_ANATOMY: NimboAnatomyItem[] = [
  {
    code: '01',
    part: 'Cresta y plumaje cumulus',
    meaning: 'Representa elasticidad en la nube: infraestructura ligera que escala cuando la operación lo exige.',
  },
  {
    code: '02',
    part: 'Visores ópticos cian (#06F0FF)',
    meaning: 'Observabilidad 24/7: monitoreo activo de latencia, disponibilidad y seguridad antes de que ocurra un incidente.',
  },
  {
    code: '03',
    part: 'Núcleo "+" en el pecho',
    meaning: 'El sello de Software Plus: sumar valor medible al negocio, código propio y cero fricción innecesaria.',
  },
  {
    code: '04',
    part: 'Estela caudal de quetzal',
    meaning: 'Orgullo e ingeniería hecha en Guatemala para empresas de toda la región centroamericana.',
  },
];

export const NIMBO_STATES: NimboState[] = [
  {
    pose: 'vuela',
    name: 'En vuelo',
    badge: 'Despegue & Nube',
    context: 'Migraciones cloud y puesta en órbita',
    description:
      'Aparece cuando la operación deja atrás servidores físicos frágiles y despega hacia infraestructura redundante con 99.9% de disponibilidad objetivo.',
    quote: 'Sincronizamos en paralelo y despegamos de madrugada: cero días con tu empresa apagada.',
  },
  {
    pose: 'piensa',
    name: 'Analizando',
    badge: 'Arquitectura & Diagnóstico',
    context: 'Descubrimiento técnico y optimización',
    description:
      'Evalúa cuellos de botella, hojas de cálculo críticas, consultas lentas y costos sobredimensionados antes de escribir la primera línea de código.',
    quote: 'Primero medimos dónde está el freno real; después diseñamos la arquitectura exacta.',
  },
  {
    pose: 'senala',
    name: 'Guiando ruta',
    badge: 'Navegación & Plan de vuelo',
    context: 'Hoja de ruta y selección de stack',
    description:
      'Marca con claridad los pasos del proyecto, los entregables quincenales y la tecnología adecuada para cada capa.',
    quote: 'Cada dos semanas ves software funcionando de verdad, no promesas en diapositivas.',
  },
  {
    pose: 'escudo',
    name: 'Modo TechGuard',
    badge: 'Ciberseguridad & Auditoría',
    context: 'Protección perimetral, respaldos y remediación',
    description:
      'Se activa en auditorías TI y endurecimiento de servidores para identificar vulnerabilidades P0–P3 con evidencia verificable y cerrarlas.',
    quote: 'Un respaldo no existe hasta que probamos su restauración. Aquí verificamos cada puerta.',
  },
  {
    pose: 'celebra',
    name: 'Misión en órbita',
    badge: 'Despliegue & Resultados',
    context: 'Paso a producción y primeras victorias',
    description:
      'Celebra entregas limpias, reducción de tiempos manuales, mejoras de velocidad y transferencia del 100% del código al cliente.',
    quote: 'Repositorio entregado, métricas en verde y tu equipo operando a velocidad crucero.',
  },
  {
    pose: 'saluda',
    name: 'Torre de control',
    badge: 'Bienvenida & Contacto',
    context: 'Primer contacto y soporte cercano',
    description:
      'Te recibe en la torre de control en Zona 10 o por canales digitales para conversar directamente con ingeniería en menos de 24 horas.',
    quote: 'Cuéntanos qué quieres construir; te respondemos con una propuesta clara y por escrito.',
  },
];

export const NIMBO_ROUTE_TIPS: Record<string, { pose: NimboPoseKey; title: string; message: string; ctaLabel: string; ctaHref: string }> = {
  '/': {
    pose: 'vuela',
    title: 'Copiloto Nimbo+ en línea',
    message: 'Explora nuestras 6 corrientes tecnológicas o cotiza tu proyecto directo con ingeniería en Guatemala.',
    ctaLabel: 'Cotizar proyecto',
    ctaHref: '/contacto',
  },
  '/servicios': {
    pose: 'senala',
    title: '6 corrientes del suelo a la órbita',
    message: 'Selecciona cualquier servicio para ver sus 4 módulos técnicos, plan de vuelo e indicadores reales.',
    ctaLabel: 'Hablar con un especialista',
    ctaHref: '/contacto',
  },
  '/servicios/nube': {
    pose: 'vuela',
    title: 'Migración sin detener tu empresa',
    message: 'Trabajamos en paralelo y ejecutamos el corte en ventana controlada con rollback verificado.',
    ctaLabel: 'Cotizar migración cloud',
    ctaHref: '/contacto?servicio=nube',
  },
  '/servicios/software-a-medida': {
    pose: 'piensa',
    title: '100% propiedad de tu código',
    message: 'Entregas funcionales cada 2 semanas, cero licencias por usuario y repositorio completo a tu nombre.',
    ctaLabel: 'Cotizar software a medida',
    ctaHref: '/contacto?servicio=software-a-medida',
  },
  '/servicios/gestion-cloud': {
    pose: 'senala',
    title: 'Rendimiento alto, factura bajo control',
    message: 'Auditamos sobredimensionamiento, aplicamos caché y configuramos escalado elástico para picos.',
    ctaLabel: 'Optimizar mi nube',
    ctaHref: '/contacto?servicio=gestion-cloud',
  },
  '/servicios/auditoria-ti': {
    pose: 'escudo',
    title: 'Modo TechGuard activado',
    message: 'Recibes dos informes (dirección y técnico) con 100% de hallazgos respaldados por evidencia.',
    ctaLabel: 'Solicitar auditoría TI',
    ctaHref: '/contacto?servicio=auditoria-ti',
  },
  '/servicios/aplicaciones-web': {
    pose: 'celebra',
    title: 'Velocidad 90+ que sí convierte',
    message: 'Diseñamos aplicaciones y portales rápidos, responsivos y con base SEO técnica completa.',
    ctaLabel: 'Cotizar aplicación web',
    ctaHref: '/contacto?servicio=aplicaciones-web',
  },
  '/servicios/transformacion-digital': {
    pose: 'senala',
    title: 'Primera victoria en 90 días',
    message: 'Empezamos por el proceso manual que más horas consume para liberar capacidad real en tu equipo.',
    ctaLabel: 'Iniciar diagnóstico',
    ctaHref: '/contacto?servicio=transformacion-digital',
  },
  '/tecnologias': {
    pose: 'piensa',
    title: '+50 tecnologías sin intermediarios',
    message: 'Filtra nuestro stack por capa o usa Ctrl+K para buscar cualquier tecnología específica.',
    ctaLabel: 'Consultar arquitectura',
    ctaHref: '/contacto',
  },
  '/equipos': {
    pose: 'celebra',
    title: 'Desempacar, encender y trabajar',
    message: 'Entregamos tu hardware Lenovo o HP configurado, licenciado, en red y con los datos ya migrados.',
    ctaLabel: 'Cotizar equipamiento',
    ctaHref: '/contacto?servicio=equipos',
  },
  '/nosotros': {
    pose: 'saluda',
    title: 'Ingeniería hecha en Guatemala',
    message: 'Más de 60 clientes atendidos bajo estricta confidencialidad y soporte real después de cada entrega.',
    ctaLabel: 'Conocer cómo trabajamos',
    ctaHref: '/contacto',
  },
  '/nimbo': {
    pose: 'saluda',
    title: '¡Hola! Soy Nimbo+',
    message: 'Prueba cambiar mis estados en esta página para ver cómo acompaño cada fase de ingeniería.',
    ctaLabel: 'Despegar un proyecto',
    ctaHref: '/contacto',
  },
  '/contacto': {
    pose: 'saluda',
    title: 'Torre de control Zona 10',
    message: 'Respondemos en menos de 24 h por escrito, o de inmediato por WhatsApp en horario hábil (GMT-6).',
    ctaLabel: 'WhatsApp directo',
    ctaHref: 'https://wa.me/50230115830?text=Hola%20SoftPlus%20GT%2C%20vengo%20del%20sitio%20web%20y%20quiero%20conversar%20sobre%20un%20proyecto.',
  },
};
