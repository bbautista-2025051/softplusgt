export interface ServiceModule {
  code: string;
  title: string;
  description: string;
}

export interface FlightStage {
  code: string;
  title: string;
  description: string;
}

export interface ServiceOutcome {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  shortTitle: string;
  title: string;
  altitude: string;
  altitudeLevel: number;
  promise: string;
  summary: string;
  accentColor: string;
  iconKey: 'cloud' | 'code' | 'gauge' | 'shield' | 'globe' | 'orbit';
  modules: ServiceModule[];
  flightPlan: FlightStage[];
  outcomes: ServiceOutcome[];
  faqs: ServiceFaq[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'nube',
    shortTitle: 'Nube',
    title: 'Creación y migración a la nube',
    altitude: 'Despegue',
    altitudeLevel: 18,
    promise: 'Tu operación deja el cuarto de servidores y empieza a volar.',
    summary:
      'Diseñamos, aprovisionamos y migramos tus sistemas, bases de datos y correos empresariales a infraestructura cloud segura, rápida y respaldada, sin detener tu negocio.',
    accentColor: '#38BDF8',
    iconKey: 'cloud',
    modules: [
      {
        code: '01',
        title: 'Alojamiento web ultra',
        description:
          'Hosting empresarial con almacenamiento SSD NVMe de baja latencia, certificados SSL automatizados, respaldos diarios y paneles de control claros.',
      },
      {
        code: '02',
        title: 'Servidores VPS y Cloud',
        description:
          'Instancias dedicadas y virtuales en AWS, Microsoft Azure o Google Cloud con capacidad de escalado vertical y horizontal bajo demanda.',
      },
      {
        code: '03',
        title: 'Servicios y seguridad',
        description:
          'Firewall perimetral, cifrado en tránsito y en reposo, control de accesos por menor privilegio, respaldos verificados y plan de recuperación ante desastres.',
      },
      {
        code: '04',
        title: 'Correos empresariales',
        description:
          'Correo corporativo profesional con dominio propio, filtrado antispam avanzado, migración de historial y políticas de autenticación SPF, DKIM y DMARC.',
      },
    ],
    flightPlan: [
      {
        code: '01',
        title: 'Inventario',
        description: 'Mapeamos servidores actuales, dependencias, volúmenes de datos, dominios y ventanas críticas de operación.',
      },
      {
        code: '02',
        title: 'Arquitectura',
        description: 'Definimos dimensionamiento exacto, redes privadas, políticas de respaldo y costos mensuales transparentes.',
      },
      {
        code: '03',
        title: 'Migración',
        description: 'Sincronizamos entornos en paralelo y ejecutamos el corte final en horario de baja demanda con plan de rollback.',
      },
      {
        code: '04',
        title: 'Operación',
        description: 'Activamos monitoreo continuo, alertas tempranas, pruebas de restauración y acompañamiento 24/7.',
      },
    ],
    outcomes: [
      { value: '99.9%', label: 'Disponibilidad objetivo', detail: 'Infraestructura redundante y vigilada' },
      { value: '0', label: 'Días de operación detenida', detail: 'Migración paralela con corte controlado' },
      { value: '24/7', label: 'Monitoreo y soporte', detail: 'Respuesta directa de ingeniería' },
    ],
    faqs: [
      {
        question: '¿Mi empresa tiene que detener operaciones durante la migración?',
        answer:
          'No. Preparamos y probamos la nueva infraestructura en paralelo mientras tu sistema actual sigue operando. El corte definitivo se agenda de madrugada o en ventana de baja actividad, con plan de reversión inmediata (rollback) verificado.',
      },
      {
        question: '¿Pueden trabajar con el proveedor cloud que ya tenemos o migrar desde servidores físicos?',
        answer:
          'Sí. Trabajamos sobre AWS, Microsoft Azure, Google Cloud o infraestructura propia en oficina. Auditamos lo que ya tienes y migramos hacia la arquitectura que mejor equilibre rendimiento, seguridad y costo mensual.',
      },
      {
        question: '¿Qué pasa con nuestros correos corporativos, historial y dominio?',
        answer:
          'Conservas tu dominio, todas tus cuentas y el historial de mensajes. Configuramos además los registros SPF, DKIM y DMARC para proteger tu reputación de envío y evitar que tus correos caigan en spam.',
      },
    ],
  },
  {
    number: '02',
    slug: 'software-a-medida',
    shortTitle: 'Software a medida',
    title: 'Desarrollo de software personalizado',
    altitude: 'Ascenso',
    altitudeLevel: 34,
    promise: 'El sistema se adapta a tu negocio, no tu negocio al sistema.',
    summary:
      'Construimos aplicaciones empresariales, motores operativos e integraciones diseñadas exactamente para tus reglas de negocio, entregándote el 100% de la propiedad del código.',
    accentColor: '#06F0FF',
    iconKey: 'code',
    modules: [
      {
        code: '01',
        title: 'Diseño de arquitectura de software',
        description:
          'Modelado modular, seguro y mantenible preparado para crecer en usuarios, sucursales y transacciones sin reescrituras costosas.',
      },
      {
        code: '02',
        title: 'Servicios de integración de sistemas',
        description:
          'Conexión fluida entre tu ERP, facturación electrónica, CRM, pasarelas bancarias y servicios externos mediante APIs confiables.',
      },
      {
        code: '03',
        title: 'Servicios de migración de datos',
        description:
          'Extracción, limpieza, validación y traslado íntegro de información histórica desde hojas de cálculo o bases de datos legadas.',
      },
      {
        code: '04',
        title: 'Modernización de aplicaciones',
        description:
          'Actualización progresiva de sistemas antiguos hacia tecnologías web modernas, mejorando velocidad, seguridad y experiencia de uso.',
      },
    ],
    flightPlan: [
      {
        code: '01',
        title: 'Descubrimiento',
        description: 'Documentamos flujos reales con quienes operan el día a día para atacar el problema exacto.',
      },
      {
        code: '02',
        title: 'Prototipo',
        description: 'Validamos pantallas, permisos y reglas clave antes de comprometer meses de construcción.',
      },
      {
        code: '03',
        title: 'Construcción',
        description: 'Entregas funcionales cada dos semanas para que veas y pruebes avances reales desde el inicio.',
      },
      {
        code: '04',
        title: 'Adopción',
        description: 'Capacitación a tu equipo, entrega de repositorio y documentación, y soporte post-lanzamiento.',
      },
    ],
    outcomes: [
      { value: '2 sem', label: 'Ciclo de entrega', detail: 'Avances demostrables y continuos' },
      { value: '100%', label: 'Propiedad del código', detail: 'Repositorio, credenciales y documentación tuyos' },
      { value: '0', label: 'Licencias por usuario', detail: 'Crece tu equipo sin penalización mensual' },
    ],
    faqs: [
      {
        question: '¿El código fuente y la base de datos quedan a nombre de nuestra empresa?',
        answer:
          'Sí, por completo. Al finalizar entregamos el repositorio de código fuente, documentación técnica y todas las credenciales de infraestructura. No cobramos licencias por usuario ni te atamos a un proveedor único.',
      },
      {
        question: '¿En cuánto tiempo podemos tener un primer módulo funcionando?',
        answer:
          'Dependiendo del alcance, entregamos un primer módulo operativo útil entre 6 y 12 semanas, trabajando con demostraciones funcionales cada 2 semanas para validar el rumbo contigo.',
      },
      {
        question: '¿Se puede conectar con el ERP, facturador o sistema contable que ya usamos?',
        answer:
          'Sí. Integramos mediante APIs REST/GraphQL, webhooks, conexión controlada a bases de datos o intercambio automatizado de archivos estructurados para eliminar la doble digitación.',
      },
    ],
  },
  {
    number: '03',
    slug: 'gestion-cloud',
    shortTitle: 'Gestión cloud',
    title: 'Gestión optimizada de la nube',
    altitude: 'Velocidad crucero',
    altitudeLevel: 52,
    promise: 'Que aguante el pico de demanda sin que te cueste el doble.',
    summary:
      'Afinamos el rendimiento, la disponibilidad y el gasto mensual de tu infraestructura en la nube mediante balanceo de carga, caché, contenedores y gobierno financiero (FinOps).',
    accentColor: '#3B82F6',
    iconKey: 'gauge',
    modules: [
      {
        code: '01',
        title: 'Equilibrio de carga',
        description:
          'Distribución inteligente de tráfico entre múltiples instancias con chequeos de salud automáticos para evitar puntos únicos de falla.',
      },
      {
        code: '02',
        title: 'Redes de distribución de contenidos (CDN)',
        description:
          'Entrega acelerada de activos estáticos y dinámicos desde nodos cercanos al usuario final con protección ante picos abruptos.',
      },
      {
        code: '03',
        title: 'Almacenamiento en caché',
        description:
          'Capas en memoria con Redis y optimización de consultas para reducir drásticamente la carga sobre tus bases de datos principales.',
      },
      {
        code: '04',
        title: 'Tecnologías de contenedorización',
        description:
          'Empaquetado reproducible con Docker y orquestación automatizada para despliegues limpios, rápidos y predecibles.',
      },
    ],
    flightPlan: [
      {
        code: '01',
        title: 'Medición',
        description: 'Instrumentamos métricas reales de CPU, memoria, latencia, consultas lentas y facturación cloud.',
      },
      {
        code: '02',
        title: 'Optimización',
        description: 'Eliminamos recursos ociosos o sobredimensionados e implementamos caché y compresión.',
      },
      {
        code: '03',
        title: 'Escalado',
        description: 'Configuramos reglas de autoescalado y balanceo para absorber campañas o cierres de mes sin caídas.',
      },
      {
        code: '04',
        title: 'Gobierno',
        description: 'Entregamos visibilidad continua en un tablero de costo real y revisiones periódicas de capacidad.',
      },
    ],
    outcomes: [
      { value: '−40%', label: 'Tiempo de carga típico', detail: 'Menos latencia en rutas críticas' },
      { value: '×3', label: 'Capacidad en picos', detail: 'Escalado elástico ante alta concurrencia' },
      { value: '1', label: 'Tablero de costo real', detail: 'Control claro de cada dólar en la nube' },
    ],
    faqs: [
      {
        question: '¿Necesitamos contenedores y orquestación compleja para cualquier sistema?',
        answer:
          'No siempre. En operaciones pequeñas o medianas una arquitectura simple bien afinada suele ser más rápida, económica y fácil de mantener. Aplicamos contenedores cuando el ritmo de despliegue o la escala realmente lo justifican.',
      },
      {
        question: '¿Realmente se puede bajar la factura mensual de AWS, Azure o Google Cloud?',
        answer:
          'En la mayoría de auditorías encontramos instancias sobredimensionadas, discos huérfanos, entornos de prueba encendidos 24/7 y tráfico sin caché. Corregir esto suele reducir la factura desde el primer ciclo.',
      },
      {
        question: '¿Con qué frecuencia revisan el rendimiento y los costos?',
        answer:
          'El monitoreo técnico y las alertas de presupuesto corren 24/7, y realizamos una revisión ejecutiva mensual de capacidad, latencia y consumo para anticipar ajustes.',
      },
    ],
  },
  {
    number: '04',
    slug: 'auditoria-ti',
    shortTitle: 'Auditoría y ciberseguridad',
    title: 'Servicios de auditoría y consultoría de TI',
    altitude: 'Escudo',
    altitudeLevel: 68,
    promise: 'Saber exactamente por dónde te pueden entrar. Y cerrarlo.',
    summary:
      'Evaluamos tu postura real de ciberseguridad, infraestructura, accesos y continuidad operativa con evidencia técnica verificable y un plan de remediación priorizado por riesgo.',
    accentColor: '#10B981',
    iconKey: 'shield',
    modules: [
      {
        code: '01',
        title: 'Auditoría TechGuard',
        description:
          'Revisión integral de arquitectura, servidores, respaldos, licenciamiento, redes y controles operativos críticos.',
      },
      {
        code: '02',
        title: 'Auditoría de ciberseguridad',
        description:
          'Detección de vulnerabilidades expuestas, configuraciones inseguras, gestión de credenciales y superficie de ataque externa e interna.',
      },
      {
        code: '03',
        title: 'Consultoría de TI especializada',
        description:
          'Acompañamiento imparcial para decisiones de inversión tecnológica, selección de proveedores y gobierno de TI.',
      },
      {
        code: '04',
        title: 'Análisis de seguridad integral',
        description:
          'Evaluación de políticas de respaldo, recuperación ante desastres (DRP), permisos de usuarios y cumplimiento técnico.',
      },
    ],
    flightPlan: [
      {
        code: '01',
        title: 'Alcance',
        description: 'Definimos activos, entornos, reglas de confidencialidad y ventanas autorizadas por escrito.',
      },
      {
        code: '02',
        title: 'Evaluación',
        description: 'Ejecutamos inspección técnica controlada sobre redes, aplicaciones, servidores y controles de acceso.',
      },
      {
        code: '03',
        title: 'Informe',
        description: 'Entregamos resumen ejecutivo para gerencia e informe técnico detallado con evidencia reproducible.',
      },
      {
        code: '04',
        title: 'Remediación',
        description: 'Cerramos las brechas junto a tu equipo o las ejecutamos directamente y re-verificamos cada cierre.',
      },
    ],
    outcomes: [
      { value: '2', label: 'Informes: dirección y técnico', detail: 'Claridad ejecutiva y precisión de ingeniería' },
      { value: '100%', label: 'Hallazgos con evidencia', detail: 'Sin reportes genéricos de escáner automático' },
      { value: 'P0-P3', label: 'Priorización por riesgo', detail: 'Hoja de acción ordenada por impacto real' },
    ],
    faqs: [
      {
        question: '¿La auditoría puede interrumpir o ralentizar nuestra operación diaria?',
        answer:
          'No. El levantamiento y análisis pasivo no afecta tus sistemas. Cualquier prueba activa o intrusiva se ejecuta únicamente bajo agenda acordada y autorización expresa por escrito.',
      },
      {
        question: '¿Qué entregables concretos recibimos al finalizar?',
        answer:
          'Recibes dos documentos complementarios: un informe ejecutivo claro para junta directiva o gerencia, y un informe técnico con evidencia paso a paso y plan de remediación clasificado de P0 (crítico) a P3.',
      },
      {
        question: '¿Solo señalan los problemas o también ayudan a corregirlos?',
        answer:
          'Hacemos ambos. Podemos ejecutar directamente las correcciones técnicas o acompañar a tu equipo interno de TI y realizar la prueba de re-verificación al concluir.',
      },
    ],
  },
  {
    number: '05',
    slug: 'aplicaciones-web',
    shortTitle: 'Aplicaciones web',
    title: 'Diseño y desarrollo de aplicaciones web',
    altitude: 'Superficie visible',
    altitudeLevel: 84,
    promise: 'Una web que carga rápido, se ve impecable y sí vende.',
    summary:
      'Creamos sitios corporativos de alto impacto, portales transaccionales y aplicaciones web progresivas optimizadas para velocidad, conversión comercial, SEO técnico y accesibilidad.',
    accentColor: '#818CF8',
    iconKey: 'globe',
    modules: [
      {
        code: '01',
        title: 'Desarrollo de aplicaciones web',
        description:
          'Plataformas interactivas rápidas y seguras con React, TypeScript, Astro y backends escalables en Node.js, Laravel o Python.',
      },
      {
        code: '02',
        title: 'Servicios de desarrollo de portales',
        description:
          'Portales de autogestión para clientes, proveedores o colaboradores con autenticación robusta, paneles y reportería.',
      },
      {
        code: '03',
        title: 'Desarrollo de sitios web',
        description:
          'Presencia digital corporativa diseñada a medida (sin plantillas genéricas lentas), lista para posicionar y convertir visitas en contactos.',
      },
      {
        code: '04',
        title: 'Desarrollo web offshore',
        description:
          'Células e ingeniería dedicada en zona horaria GMT-6 para ampliar la capacidad de entrega de equipos regionales e internacionales.',
      },
    ],
    flightPlan: [
      {
        code: '01',
        title: 'Estrategia',
        description: 'Alineamos objetivos comerciales, arquitectura de información y recorridos de conversión.',
      },
      {
        code: '02',
        title: 'Diseño',
        description: 'Prototipamos interfaces modernas, legibles y responsivas adaptadas a la identidad de tu marca.',
      },
      {
        code: '03',
        title: 'Desarrollo',
        description: 'Código limpio, semántico, accesible (meta WCAG AA) y optimizado en Core Web Vitals.',
      },
      {
        code: '04',
        title: 'Medición',
        description: 'Publicación con SEO técnico, datos estructurados, sitemap y analítica de conversión lista.',
      },
    ],
    outcomes: [
      { value: '90+', label: 'Objetivo en métricas web', detail: 'Rendimiento, SEO y buenas prácticas' },
      { value: '100%', label: 'Responsivo real', detail: 'Fluido en móvil, tablet y escritorio' },
      { value: 'AA', label: 'Meta de accesibilidad', detail: 'Contraste, teclado y semántica cuidada' },
    ],
    faqs: [
      {
        question: '¿Podremos actualizar textos, noticias o catálogo nosotros mismos?',
        answer:
          'Sí. Cuando el proyecto requiere actualización frecuente integramos un gestor de contenidos (CMS) limpio y a medida para que tu equipo edite sin depender de soporte técnico.',
      },
      {
        question: '¿El desarrollo incluye optimización SEO para buscadores?',
        answer:
          'Incluimos toda la base de SEO técnico: HTML semántico, metadatos por página, Open Graph, datos estructurados JSON-LD, sitemap automático y alta velocidad de carga. La estrategia editorial continua puede contratarse como complemento.',
      },
      {
        question: '¿Pueden trabajar sobre diseños en Figma que ya hizo nuestra agencia o diseñan desde cero?',
        answer:
          'Ambas modalidades. Podemos encargarnos del diseño UI/UX completo desde cero o implementar con precisión quirúrgica los diseños en Figma de tu equipo creativo.',
      },
    ],
  },
  {
    number: '06',
    slug: 'transformacion-digital',
    shortTitle: 'Transformación digital',
    title: 'Consultoría de transformación digital',
    altitude: 'Órbita',
    altitudeLevel: 100,
    promise: 'Menos trabajo manual, más decisiones con datos.',
    summary:
      'Acompañamos a dirección y operaciones a eliminar cuellos de botella manuales, conectar fuentes de información dispersas y adoptar automatización con impacto medible en 90 días.',
    accentColor: '#22D3EE',
    iconKey: 'orbit',
    modules: [
      {
        code: '01',
        title: 'Automatización de procesos',
        description:
          'Sustitución de tareas repetitivas, aprobaciones por correo y recaptura manual por flujos digitales trazables.',
      },
      {
        code: '02',
        title: 'Estrategia digital',
        description:
          'Hoja de ruta tecnológica priorizada por retorno de inversión para invertir primero donde más duele y más rinde.',
      },
      {
        code: '03',
        title: 'Gestión del cambio cultural',
        description:
          'Acompañamiento práctico y capacitación por rol para que las nuevas herramientas realmente se adopten sin fricción.',
      },
      {
        code: '04',
        title: 'Análisis de datos avanzado',
        description:
          'Consolidación de indicadores operativos y comerciales en tableros confiables con una sola versión de la verdad.',
      },
    ],
    flightPlan: [
      {
        code: '01',
        title: 'Diagnóstico',
        description: 'Identificamos pérdidas de tiempo, reprocesos y silos de datos en la operación real.',
      },
      {
        code: '02',
        title: 'Hoja de ruta',
        description: 'Priorizamos iniciativas por impacto rápido vs. esfuerzo técnico y presupuesto.',
      },
      {
        code: '03',
        title: 'Implementación',
        description: 'Desplegamos automatizaciones y tableros en ciclos cortos junto a los líderes de área.',
      },
      {
        code: '04',
        title: 'Medición',
        description: 'Comparamos horas ahorradas, tasa de error y velocidad de respuesta antes y después.',
      },
    ],
    outcomes: [
      { value: '−60%', label: 'Tareas manuales típicas', detail: 'Tiempo liberado para trabajo de valor' },
      { value: '1', label: 'Versión única de la verdad', detail: 'Datos consolidados sin hojas contradictorias' },
      { value: '90 días', label: 'A la primera victoria', detail: 'Resultados tangibles desde el primer trimestre' },
    ],
    faqs: [
      {
        question: '¿Por dónde conviene empezar cuando hay muchos procesos manuales?',
        answer:
          'Siempre empezamos por el proceso que consume más horas repetitivas y aporta menos valor estratégico. Lograr una primera victoria visible en menos de 90 días financia e impulsa el resto de la hoja de ruta.',
      },
      {
        question: '¿Automatizar busca reemplazar al personal actual?',
        answer:
          'Automatizar reemplaza tareas mecánicas, no el criterio de tu gente. Libera a tu equipo de copiar y pegar datos para que pueda enfocarse en atención al cliente, ventas, control y mejora del negocio.',
      },
      {
        question: '¿La transformación digital aplica también para empresas pequeñas o medianas?',
        answer:
          'Especialmente para ellas. En un equipo de 10 o 30 personas, automatizar facturación, inventario o seguimiento comercial libera un porcentaje enorme de capacidad operativa sin inflar la planilla.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
