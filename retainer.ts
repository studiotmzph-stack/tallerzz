/**
 * Sistema Mensual: business logic and application utilities for TALLER.ZZ.
 */

export const CAL_SPRINT_URL =
  'https://cal.com/tomas-zapata-oszs2j/15min?utm_source=ig&utm_medium=dm&utm_content=ESPACIO';
export const CAL_SYSTEM_URL =
  'https://cal.com/tomas-zapata-oszs2j/15min?utm_source=ig&utm_medium=dm&utm_content=SISTEMA';

export interface ApplicationRecord {
  id: string;
  clientInfo: string;
  sector: string;
  investment?: string;
  status: 'recibida' | 'en_revision' | 'aprobada';
  submittedAt: string;
  estimatedReviewMinutes: number;
  allocatedDeliverables: {
    photos: number;
    videos: number;
    sessionHours: number;
    turnaroundDays: number;
  };
}

export interface VaultItem {
  id: string;
  title: string;
  sector: 'arquitectura' | 'nautico' | 'automotriz';
  categoryLabel: string;
  imageUrl: string;
  deliverablesText: string;
  specs: {
    camera: string;
    aspectRatio: string;
    lighting: string;
    resolution: string;
  };
  clientType: string;
  tag: string;
}

export interface SessionBlock {
  title: string;
  durationMinutes: number;
  objective: string;
}

export function validateApplication(nameAndContact: string): { valid: boolean; error?: string } {
  const trimmed = nameAndContact.trim();
  if (!trimmed) {
    return { valid: false, error: 'Por favor, ingresa tu nombre y número de WhatsApp.' };
  }
  if (trimmed.length < 5) {
    return { valid: false, error: 'Por favor, ingresa un nombre y datos de contacto válidos.' };
  }
  return { valid: true };
}

export function createApplicationTicket(
  clientInfo: string,
  sector: string,
  idOverride?: string,
  investment?: string
): ApplicationRecord {
  const id = idOverride || `TZ-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    id,
    clientInfo: clientInfo.trim(),
    sector,
    investment,
    status: 'en_revision',
    submittedAt: new Date().toISOString(),
    estimatedReviewMinutes: 120, // < 2 hours
    allocatedDeliverables: {
      photos: 20,
      videos: 8,
      sessionHours: 3,
      turnaroundDays: 14,
    },
  };
}

export const DEFAULT_WHATSAPP_NUMBER = '5491158380925';
export const DEFAULT_WHATSAPP_DISPLAY = '+54 9 11 5838-0925';

export function formatWhatsAppPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  // If user provided 1158380925 (10 digits starting with 11 for Argentina)
  if (digits.length === 10 && digits.startsWith('11')) {
    return `549${digits}`;
  }
  return digits;
}

export function generateWhatsAppUrl(
  clientInfo: string,
  sector: string,
  phoneNumber: string = DEFAULT_WHATSAPP_NUMBER,
  investment?: string
): string {
  const investmentLine = investment ? ` Inversión actual en contenido: ${investment}.` : '';
  const baseMessage = `Hola TALLER.ZZ! Mi nombre es ${clientInfo.trim()} (Sector: ${sector}).${investmentLine} Vengo por el Sprint Imagen con proceso (fundadores $750, 2 cupos).`;
  const encoded = encodeURIComponent(baseMessage);
  const targetPhone = formatWhatsAppPhone(phoneNumber);
  return `https://wa.me/${targetPhone}?text=${encoded}`;
}

export function calculateSessionPlan(totalMinutes = 180): SessionBlock[] {
  return [
    {
      title: 'Bloque 01: Plan Maestro & Ángulos Hero',
      durationMinutes: Math.round(totalMinutes * 0.25),
      objective: 'Captura de tomas angulares clave de escala, geometría y entorno.',
    },
    {
      title: 'Bloque 02: Detalles Táctiles & Macro Materialidad',
      durationMinutes: Math.round(totalMinutes * 0.35),
      objective: 'Texturas, metales, vetas, cueros, acabados de ingeniería y acabados finos.',
    },
    {
      title: 'Bloque 03: Reels & Movimiento Cinematográfico',
      durationMinutes: Math.round(totalMinutes * 0.25),
      objective: 'Gimbal 4K 60fps vertical para Reels, Instagram y LinkedIn high-status.',
    },
    {
      title: 'Bloque 04: Retrato de Autoridad & Cierre',
      durationMinutes: Math.round(totalMinutes * 0.15),
      objective: 'Retrato editorial del socio fundador / creador en su hábitat de diseño.',
    },
  ];
}

export function filterVaultAssets(items: VaultItem[], sectorFilter: string): VaultItem[] {
  if (sectorFilter === 'all') return items;
  return items.filter((item) => item.sector === sectorFilter);
}
