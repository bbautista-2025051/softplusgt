export interface EquipmentCategory {
  code: string;
  slug: string;
  title: string;
  idealFor: string;
  description: string;
  specs: string[];
}

export interface ReadinessPillar {
  code: string;
  title: string;
  detail: string;
}

export const EQUIPMENT_HERO = {
  eyebrow: 'El equipaje · Hardware empresarial',
  title: 'El hardware que despega contigo.',
  lead: 'Vendemos equipo tecnológico de última generación, pero sobre todo lo dejamos listo para trabajar: configurado, licenciado, conectado y con los datos ya migrados.',
  brands: ['Lenovo', 'HP'],
};

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    code: '01',
    slug: 'portatiles-y-ultrabooks',
    title: 'Portátiles y ultrabooks',
    idealFor: 'Equipos directivos, comerciales, ingeniería y trabajo híbrido',
    description:
      'Equipos portátiles de línea empresarial (Lenovo, HP y gamas corporativas) seleccionados por durabilidad, autonomía real, seguridad física y desempeño sostenido.',
    specs: [
      'Configuración inicial de sistema operativo, políticas de seguridad y cifrado de disco',
      'Instalación de suite ofimática licenciada, correo corporativo y VPN',
      'Migración de archivos y perfiles desde el equipo anterior sin pérdida de tiempo',
    ],
  },
  {
    code: '02',
    slug: 'escritorio-y-estaciones',
    title: 'Escritorio y estaciones de trabajo',
    idealFor: 'Operación administrativa continua, finanzas, diseño, CAD y análisis',
    description:
      'Computadoras de escritorio compactas y workstations de alto rendimiento dimensionadas para jornadas intensivas, múltiples monitores y periféricos especializados.',
    specs: [
      'Dimensionamiento de procesador, RAM y almacenamiento NVMe según carga real del puesto',
      'Integración a dominio/red local, impresoras y carpetas compartidas',
      'Garantía empresarial y acompañamiento técnico local en Guatemala',
    ],
  },
  {
    code: '03',
    slug: 'servidores-e-infraestructura',
    title: 'Servidores e infraestructura',
    idealFor: 'Cargas locales, arquitecturas híbridas, respaldos en sitio y sucursales',
    description:
      'Servidores de torre o rack, almacenamiento redundante (RAID/NAS) y protección eléctrica (UPS) para operaciones que requieren presencia local o nube híbrida.',
    specs: [
      'Configuración de hipervisores, arreglos redundantes de discos y respaldos cruzados con la nube',
      'Endurecimiento de accesos, segmentación y monitoreo preventivo 24/7',
      'Puesta en marcha documentada con entrega completa de credenciales',
    ],
  },
  {
    code: '04',
    slug: 'redes-y-conectividad',
    title: 'Redes y conectividad',
    idealFor: 'Oficinas corporativas, bodegas, clínicas, planteles y múltiples sedes',
    description:
      'Firewalls, switches administrables, puntos de acceso Wi-Fi empresariales y enlaces VPN sitio-a-sitio para que la conectividad deje de ser un cuello de botella.',
    specs: [
      'Separación segura entre red operativa, invitados, telefonía y servidores (VLANs)',
      'Cobertura Wi-Fi empresarial estable sin zonas muertas ni caídas por saturación',
      'Enlaces seguros entre sucursales y tus servicios alojados en la nube',
    ],
  },
  {
    code: '05',
    slug: 'camaras-de-seguridad',
    title: 'Cámaras de seguridad',
    idealFor: 'Oficinas, bodegas, clínicas, comercios y proyectos residenciales',
    description:
      'Protege tus instalaciones con soluciones de videovigilancia confiables, escalables y de alto rendimiento, con monitoreo local o remoto.',
    specs: [
      'Venta e instalación de cámaras IP y analógicas',
      'Mantenimiento preventivo y correctivo de cámaras',
      'Soporte técnico y asesoría de cobertura',
    ],
  },
  {
    code: '06',
    slug: 'energia-y-ups',
    title: 'Energía y UPS',
    idealFor: 'Servidores, equipos críticos y continuidad operativa',
    description:
      'Garantiza continuidad operativa y protección ante fallas eléctricas con unidades de poder ininterrumpido (UPS) dimensionadas para tu carga real.',
    specs: [
      'Venta de UPS y respaldo eléctrico',
      'Instalación y configuración',
      'Mantenimiento preventivo y correctivo',
    ],
  },
];

export const EQUIPMENT_PILLARS: ReadinessPillar[] = [
  {
    code: '01',
    title: 'Configurado',
    detail: 'Cuentas, políticas de seguridad, actualizaciones e impresoras listas desde el minuto uno.',
  },
  {
    code: '02',
    title: 'Licenciado',
    detail: 'Software original y licenciamiento en regla para operar sin riesgos legales ni parches inseguros.',
  },
  {
    code: '03',
    title: 'Conectado',
    detail: 'Integrado a tu red corporativa, correo empresarial, VPN y almacenamiento en la nube.',
  },
  {
    code: '04',
    title: 'Datos migrados',
    detail: 'Trasladamos la información del equipo anterior para que tu colaborador simplemente abra sesión y trabaje.',
  },
];
