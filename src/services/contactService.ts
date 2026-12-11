export interface ContactPayload {
  nombre: string;
  empresa?: string;
  telefono?: string;
  email: string;
  servicio: string;
  mensaje: string;
  consentimiento: boolean;
  websiteHoneypot?: string;
}

export interface ValidationErrors {
  nombre?: string;
  email?: string;
  telefono?: string;
  mensaje?: string;
  consentimiento?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  mode: 'api' | 'prepared-handoff';
  message: string;
  whatsappHandoffUrl?: string;
  mailtoHandoffUrl?: string;
  errors?: ValidationErrors;
}

export const SERVICE_OPTIONS = [
  { value: 'no-definido', slug: '', label: 'Aún no lo tengo claro' },
  { value: 'Creación y migración a la nube', slug: 'nube', label: '01 · Creación y migración a la nube' },
  { value: 'Desarrollo de software personalizado', slug: 'software-a-medida', label: '02 · Desarrollo de software personalizado' },
  { value: 'Gestión optimizada de la nube', slug: 'gestion-cloud', label: '03 · Gestión optimizada de la nube' },
  { value: 'Servicios de auditoría y consultoría de TI', slug: 'auditoria-ti', label: '04 · Servicios de auditoría y consultoría de TI' },
  { value: 'Diseño y desarrollo de aplicaciones web', slug: 'aplicaciones-web', label: '05 · Diseño y desarrollo de aplicaciones web' },
  { value: 'Consultoría de transformación digital', slug: 'transformacion-digital', label: '06 · Consultoría de transformación digital' },
  { value: 'Equipo tecnológico', slug: 'equipos', label: 'Equipo tecnológico empresarial' },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()-]{7,22}$/;

export function validateContactPayload(payload: ContactPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!payload.nombre || payload.nombre.trim().length < 2) {
    errors.nombre = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
  }

  if (!payload.email || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido (ejemplo: tu@empresa.com).';
  }

  if (payload.telefono && payload.telefono.trim().length > 0 && !PHONE_REGEX.test(payload.telefono.trim())) {
    errors.telefono = 'Verifica el formato del teléfono (ejemplo: +502 3011 5830).';
  }

  if (!payload.mensaje || payload.mensaje.trim().length < 15) {
    errors.mensaje = 'Cuéntanos un poco más sobre tu proyecto (mínimo 15 caracteres).';
  }

  if (!payload.consentimiento) {
    errors.consentimiento = 'Debes aceptar ser contactado por el equipo de SoftPlus GT.';
  }

  return errors;
}

export function buildHandoffLinks(payload: ContactPayload) {
  const lines = [
    `Hola SoftPlus GT, envío solicitud desde el sitio web:`,
    `• Nombre: ${payload.nombre.trim()}`,
    payload.empresa?.trim() ? `• Empresa: ${payload.empresa.trim()}` : '',
    payload.telefono?.trim() ? `• Teléfono: ${payload.telefono.trim()}` : '',
    `• Correo: ${payload.email.trim()}`,
    `• Servicio de interés: ${payload.servicio}`,
    `• Proyecto: ${payload.mensaje.trim()}`,
  ].filter(Boolean);

  const summaryText = lines.join('\n');
  const whatsappHandoffUrl = `https://wa.me/50230115830?text=${encodeURIComponent(summaryText)}`;
  const subject = `Cotización Web SoftPlus GT — ${payload.servicio} (${payload.empresa?.trim() || payload.nombre.trim()})`;
  const mailtoHandoffUrl = `mailto:ventas@softplusgt.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;

  return { whatsappHandoffUrl, mailtoHandoffUrl };
}

/**
 * Envía la solicitud al endpoint configurado (PUBLIC_CONTACT_API_URL).
 * Si el backend privado aún no está conectado en este entorno estático,
 * NO simula un envío falso: informa con transparencia y entrega enlaces directos
 * prellenados a los canales oficiales verificados (WhatsApp +502 3011 5830 y ventas@softplusgt.com).
 */
export async function submitContactRequest(
  payload: ContactPayload,
  apiEndpoint?: string
): Promise<ContactSubmissionResult> {
  // Honeypot anti-spam silencioso
  if (payload.websiteHoneypot && payload.websiteHoneypot.trim().length > 0) {
    return {
      ok: true,
      mode: 'prepared-handoff',
      message: 'Solicitud procesada.',
    };
  }

  const errors = validateContactPayload(payload);
  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      mode: 'prepared-handoff',
      message: 'Por favor revisa los campos marcados antes de continuar.',
      errors,
    };
  }

  const { whatsappHandoffUrl, mailtoHandoffUrl } = buildHandoffLinks(payload);

  if (apiEndpoint && apiEndpoint.trim().length > 0) {
    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nombre: payload.nombre.trim(),
          empresa: payload.empresa?.trim() || null,
          telefono: payload.telefono?.trim() || null,
          email: payload.email.trim(),
          servicio: payload.servicio,
          mensaje: payload.mensaje.trim(),
          consentimiento: payload.consentimiento,
          origen: 'softplusgt-web-v2',
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return {
        ok: true,
        mode: 'api',
        message: '¡Recibimos tu solicitud! Nuestro equipo de ingeniería te responderá en menos de 24 horas.',
        whatsappHandoffUrl,
        mailtoHandoffUrl,
      };
    } catch {
      return {
        ok: true,
        mode: 'prepared-handoff',
        message:
          'Validamos tu solicitud correctamente. El servidor de recepción (/api/contact) no respondió en este entorno; envía tu resumen validado con un clic por WhatsApp o correo directo a ventas@softplusgt.com.',
        whatsappHandoffUrl,
        mailtoHandoffUrl,
      };
    }
  }

  return {
    ok: true,
    mode: 'prepared-handoff',
    message:
      'Tu resumen de proyecto está validado y listo. En este entorno estático (pendiente de conectar el endpoint privado /api/contact), puedes despacharlo al instante con un clic a nuestro WhatsApp oficial o a ventas@softplusgt.com con todos tus datos ya cargados.',
    whatsappHandoffUrl,
    mailtoHandoffUrl,
  };
}
