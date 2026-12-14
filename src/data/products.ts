export interface ProductSolution {
  code: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  iconKey: 'cart' | 'headset' | 'receipt' | 'ticket' | 'building' | 'clock';
  features: string[];
  accentColor: string;
}

/**
 * Catálogo de soluciones tecnológicas listas para implementar.
 * Fuente: Presentación institucional y Presentación empresarial SoftPlus GT.
 */
export const PRODUCT_SOLUTIONS: ProductSolution[] = [
  {
    code: '01',
    slug: 'e-commerce',
    title: 'E-Commerce Completo',
    tagline: 'Vende en línea sin límites',
    description:
      'Tienda online con todas las funcionalidades para vender en línea y administrar tu operación comercial desde un solo panel.',
    iconKey: 'cart',
    accentColor: '#2563EB',
    features: [
      'Catálogo de productos ilimitado',
      'Carrito de compras avanzado',
      'Múltiples métodos de pago',
      'Gestión de inventarios',
      'Panel de administración',
      'Integración con redes sociales',
    ],
  },
  {
    code: '02',
    slug: 'call-center',
    title: 'Sistema Call Center',
    tagline: 'Atención al cliente que no pierde llamadas',
    description:
      'Plataforma completa para gestión de llamadas y atención al cliente con visibilidad total de tu operación.',
    iconKey: 'headset',
    accentColor: '#0EA5E9',
    features: [
      'Gestión de llamadas entrantes',
      'Sistema de colas inteligentes',
      'Grabación de llamadas',
      'Reportes de productividad',
      'Integración con CRM',
      'Dashboard en tiempo real',
    ],
  },
  {
    code: '03',
    slug: 'solicitudes-de-compra',
    title: 'Solicitudes de Compra',
    tagline: 'Compras ordenadas y bajo control',
    description:
      'Automatiza y controla todas las solicitudes de compra de tu empresa con flujos claros, presupuesto y trazabilidad.',
    iconKey: 'receipt',
    accentColor: '#4F46E5',
    features: [
      'Flujo de aprobaciones configurable',
      'Control presupuestario',
      'Historial de solicitudes',
      'Notificaciones automáticas',
      'Reportes de gastos',
      'Integración con contabilidad',
    ],
  },
  {
    code: '04',
    slug: 'sistema-de-tickets',
    title: 'Sistema de Tickets',
    tagline: 'Incidencias resueltas a tiempo',
    description:
      'Gestiona eficientemente todas las solicitudes e incidencias con prioridades, SLA y autoservicio para tus usuarios.',
    iconKey: 'ticket',
    accentColor: '#059669',
    features: [
      'Creación automática de tickets',
      'Sistema de prioridades',
      'Asignación automática',
      'SLA y métricas de tiempo',
      'Portal de autoservicio',
      'Notificación por email',
    ],
  },
  {
    code: '05',
    slug: 'gestion-residencial',
    title: 'Gestión Residencial',
    tagline: 'Edificios conectados con sus residentes',
    description:
      'Plataforma para administración de edificios, control de pagos y comunicación directa con los residentes.',
    iconKey: 'building',
    accentColor: '#D97706',
    features: [
      'Portal para residentes',
      'Comunicados y noticias',
      'Reserva de áreas comunes',
      'Control de pagos de mantenimiento',
      'Directorio de residentes',
      'Aplicación móvil incluida',
    ],
  },
  {
    code: '06',
    slug: 'control-de-asistencia',
    title: 'Control de Asistencia',
    tagline: 'Horas, asistencia y nómina sin errores',
    description:
      'Sistema avanzado para registro de horas y control de asistencia laboral con geolocalización y cálculo automático.',
    iconKey: 'clock',
    accentColor: '#E11D48',
    features: [
      'Check-in/out con geolocalización',
      'Registro de horas trabajadas',
      'Cálculo automático de salarios',
      'Reportes de asistencia',
      'Control de horas extras',
      'Integración con nómina',
    ],
  },
];
