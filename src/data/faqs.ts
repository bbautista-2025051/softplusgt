import { SERVICES } from './services';

export interface GeneralFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: GeneralFaq[] = [
  {
    id: 'que-hace-softplus',
    category: 'Empresa',
    question: '¿Qué hace exactamente Software Plus?',
    answer:
      'Somos una empresa guatemalteca de ingeniería tecnológica (SoftPlus GT). Desarrollamos software y aplicaciones web a la medida, diseñamos y migramos infraestructura a la nube, ejecutamos auditorías de TI y ciberseguridad, acompañamos procesos de transformación digital y proveemos equipo tecnológico empresarial ya configurado, licenciado y con datos migrados.',
  },
  {
    id: 'ubicacion-y-cobertura',
    category: 'Cobertura',
    question: '¿Dónde están y a quién atienden?',
    answer:
      'Operamos desde Vía 4 1-00, Zona 4, Edificio TEC II, en Ciudad de Guatemala, y atendemos a empresas en toda Guatemala y Centroamérica, combinando sesiones presenciales cuando el proyecto lo requiere con operación y soporte remoto continuo.',
  },
  {
    id: 'costo-sistema-medida',
    category: 'Inversión y tiempos',
    question: '¿Cuánto cuesta un sistema a la medida?',
    answer:
      'La inversión depende del alcance funcional e integraciones requeridas. Entregamos módulos operativos útiles entre 6 y 12 semanas, y antes de iniciar elaboramos siempre una cotización formal por escrito con alcance, cronograma y precios claros, sin costo ni compromiso.',
  },
  {
    id: 'tiempo-respuesta',
    category: 'Contacto',
    question: '¿Cuánto tardan en responder una solicitud?',
    answer:
      'Respondemos en menos de 24 horas hábiles a toda consulta enviada al formulario o a ventas@softplusgt.com, y de forma inmediata vía WhatsApp o llamada telefónica al +502 3011 5830 de lunes a viernes en horario de oficina (08:00 a 17:00, GMT-6).',
  },
  {
    id: 'tecnologias-trabajo',
    category: 'Stack técnico',
    question: '¿Con qué tecnologías trabajan?',
    answer:
      'En desarrollo trabajamos con React, TypeScript, Astro, Node.js, PHP con Laravel y Python; en datos con PostgreSQL, MySQL, SQL Server, MongoDB y Redis; en infraestructura con AWS, Microsoft Azure, Google Cloud, Docker, Linux y Nginx; y en móvil con React Native, PWA y Expo.',
  },
  {
    id: 'propiedad-codigo-datos',
    category: 'Propiedad intelectual',
    question: '¿El código y los datos quedan míos?',
    answer:
      'Sí. Tu empresa conserva la titularidad del código desarrollado a medida y de todos sus datos. Entregamos repositorio fuente, documentación técnica y credenciales administrativas, sin cobros de licencias por usuario ni amarre artificial a un proveedor único.',
  },
];

export function getAllSearchableFaqs() {
  return SERVICES.flatMap((service) =>
    service.faqs.map((faq, idx) => ({
      id: `${service.slug}-faq-${idx + 1}`,
      category: service.shortTitle,
      question: faq.question,
      answer: faq.answer,
      href: `/servicios/${service.slug}#preguntas`,
    }))
  );
}
