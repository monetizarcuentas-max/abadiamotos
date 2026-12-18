export type Channel =
  | 'feed'
  | 'evento'
  | 'historia'
  | 'whatsapp'
  | 'impreso';

export type MonthName =
  | 'Enero'
  | 'Febrero'
  | 'Marzo'
  | 'Abril'
  | 'Mayo'
  | 'Junio'
  | 'Julio'
  | 'Agosto'
  | 'Septiembre'
  | 'Octubre'
  | 'Noviembre'
  | 'Diciembre';

export interface ReportItem {
  id: string;
  month: MonthName;
  date: string;
  channel: Channel;
  title: string;
  notes?: string;
  instagramUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
  posterUrl?: string;
}

export const REPORT_CONFIG = {
  dealership: 'Abadia Motos',
  brandSubtitle: 'Concesionario Oficial Honda',
  year: 2026,
  modelName: 'Honda Navi',
  logoPath: '/media/logo-abadia.webp',
  modelLogoPath: '/media/logo-navi.webp',
};

export const MONTHS_ORDER: MonthName[] = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export interface ChannelMeta {
  id: Channel;
  label: string;
  shortLabel: string;
  badgeClasses: string;
  accentHex: string;
}

export const CHANNEL_META: Record<Channel, ChannelMeta> = {
  feed: {
    id: 'feed',
    label: 'Feed IG',
    shortLabel: 'Feed IG',
    badgeClasses: 'bg-[#111111] text-white border border-[#111111]',
    accentHex: '#111111',
  },
  evento: {
    id: 'evento',
    label: 'Eventos Navi',
    shortLabel: 'Eventos',
    badgeClasses: 'bg-[#B91C1C] text-white border border-[#B91C1C]',
    accentHex: '#B91C1C',
  },
  historia: {
    id: 'historia',
    label: 'Historias',
    shortLabel: 'Historias',
    badgeClasses: 'bg-[#374151] text-white border border-[#DC2626]',
    accentHex: '#DC2626',
  },
  whatsapp: {
    id: 'whatsapp',
    label: 'WhatsApp',
    shortLabel: 'WhatsApp',
    badgeClasses: 'bg-[#16A34A] text-white border border-[#16A34A]',
    accentHex: '#16A34A',
  },
  impreso: {
    id: 'impreso',
    label: 'Impresos',
    shortLabel: 'Impresos',
    badgeClasses: 'bg-[#4B5563] text-white border border-[#1F2937]',
    accentHex: '#4B5563',
  },
};

export const CHANNELS_LIST: Channel[] = [
  'feed',
  'evento',
  'historia',
  'whatsapp',
  'impreso',
];

/**
 * Publicaciones reales del Reporte Anual 2026 — Honda Navi (Abadia Motos).
 */
export const POSTS_DATA: ReportItem[] = [
  // --- FEED IG ---
  {
    id: 'ig-01',
    month: 'Enero',
    date: '13 Ene 2026',
    channel: 'feed',
    title: 'Publicación Feed — Honda Navi',
    instagramUrl: 'https://www.instagram.com/p/DTdMIFKFSKt/',
  },
  {
    id: 'ig-05',
    month: 'Septiembre',
    date: '08 Sep 2026',
    channel: 'feed',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/DdB3vx9gBZe/',
  },
  {
    id: 'ig-06',
    month: 'Noviembre',
    date: '18 Nov 2026',
    channel: 'feed',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/Df5h40Ch0-g/',
  },
  {
    id: 'ig-07',
    month: 'Noviembre',
    date: '27 Nov 2026',
    channel: 'feed',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/DgQr4mBBQCy/',
  },
  {
    id: 'ig-08',
    month: 'Diciembre',
    date: '05 Dic 2026',
    channel: 'feed',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/DgkcbTahUcF/',
  },
  {
    id: 'ig-09',
    month: 'Diciembre',
    date: '11 Dic 2026',
    channel: 'feed',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/Dgz8l0Uht6F/',
  },

  // --- EVENTOS NAVI ---
  {
    id: 'ig-02',
    month: 'Febrero',
    date: '13 Feb 2026',
    channel: 'evento',
    title: '1er Evento Cápsula Honda Navi — Convocatoria',
    notes: 'Publicación inicial del primer Evento Cápsula Honda Navi (13 de febrero).',
    instagramUrl: 'https://www.instagram.com/p/DUq1lRfktir/',
  },
  {
    id: 'ig-03',
    month: 'Febrero',
    date: '20 Feb 2026',
    channel: 'evento',
    title: '1er Evento Cápsula Honda Navi — Reel',
    notes: 'Reel del primer Evento Cápsula Honda Navi (20 de febrero).',
    instagramUrl: 'https://www.instagram.com/reel/DU-ejGygC9B/',
  },
  {
    id: 'ev-04',
    month: 'Febrero',
    date: '24 Feb 2026',
    channel: 'evento',
    title: '1er Evento Cápsula Honda Navi — Concesionario',
    notes: 'Foto grupal frente al salón de Abadia Motos junto a participantes y equipo Honda.',
    imageUrl: '/media/evento4_dce66581.webp',
  },
  {
    id: 'ig-04',
    month: 'Marzo',
    date: '19 Mar 2026',
    channel: 'evento',
    title: 'Evento Navi — 19 de Marzo',
    instagramUrl: 'https://www.instagram.com/p/DWFQbQrFVsA/',
  },
  {
    id: 'ev-03',
    month: 'Marzo',
    date: '26 Mar 2026',
    channel: 'evento',
    title: '2do Evento Cápsula Honda Navi — Portada',
    notes: 'Historia destacada de convocatoria e inicio del segundo Evento Cápsula.',
    imageUrl: '/media/evento3_7b12325a.webp',
  },
  {
    id: 'ev-01',
    month: 'Marzo',
    date: '26 Mar 2026',
    channel: 'evento',
    title: '2do Evento Cápsula — Charla Técnica en Taller',
    notes: 'Capacitación y demostración práctica sobre mantenimiento y cuidados de la unidad.',
    imageUrl: '/media/evento1_f79e8b5c.webp',
  },
  {
    id: 'ev-02',
    month: 'Marzo',
    date: '26 Mar 2026',
    channel: 'evento',
    title: '2do Evento Cápsula — Detalle Honda Navi',
    notes: 'Exhibición de Honda Navi personalizada en boxes durante la jornada.',
    imageUrl: '/media/evento2_9e584405.webp',
  },
  {
    id: 'ev-video-01',
    month: 'Marzo',
    date: 'Año 2026 · Eventos Navi',
    channel: 'evento',
    title: 'Honda Navi Ploteada — Edición Especial Abadia Motos',
    notes:
      'Presentación en salón de unidad customizada con gráfica oficial Abadia Motos / HRC #347 y escape deportivo Yoshimura.',
    videoUrl: '/media/motoabadia_evento.mp4',
    posterUrl: '/media/motoabadia_evento_poster.webp',
  },

  // --- HISTORIAS ---
  {
    id: 'hist-09',
    month: 'Febrero',
    date: '13 Feb 2026',
    channel: 'historia',
    title: 'Enamorate de tu Navi — Gama de Colores',
    notes: 'Placa especial San Valentín mostrando todas las variantes y configuraciones disponibles.',
    imageUrl: '/media/historia9_a2d13cab.webp',
  },
  {
    id: 'hist-08',
    month: 'Agosto',
    date: '04 Ago 2026',
    channel: 'historia',
    title: 'Disponibilidad de Colores en Salón',
    notes: 'Exhibición en vidriera con unidades en distintos colores listas para entrega.',
    imageUrl: '/media/historia8_82064a29.webp',
  },
  {
    id: 'hist-06',
    month: 'Agosto',
    date: '04 Ago 2026',
    channel: 'historia',
    title: 'Guantera con 15 Lts de Capacidad',
    notes: 'Destacado de almacenamiento integrado en Honda Navi blanca.',
    imageUrl: '/media/historia6_50ab8526.webp',
  },
  {
    id: 'hist-05',
    month: 'Agosto',
    date: '04 Ago 2026',
    channel: 'historia',
    title: 'Honda Navi Rosa en Vidriera',
    notes: 'Presentación visual de la versión magenta en exhibición.',
    imageUrl: '/media/historia5_d9502c8c.webp',
  },
  {
    id: 'hist-04',
    month: 'Agosto',
    date: '04 Ago 2026',
    channel: 'historia',
    title: 'Kit Adventure Disponibles',
    notes: 'Honda Navi verde equipada con parabrisas, cubrepuños y gráfica Adventure.',
    imageUrl: '/media/historia4_cc29f5b0.webp',
  },
  {
    id: 'hist-07',
    month: 'Agosto',
    date: '04 Ago 2026',
    channel: 'historia',
    title: 'Honda Navi Roja con Casco Honda',
    notes: 'Unidad exhibida en salón junto a casco integral oficial.',
    imageUrl: '/media/historia7_60ee7283.webp',
  },
  {
    id: 'hist-03',
    month: 'Agosto',
    date: '16 Ago 2026',
    channel: 'historia',
    title: 'En La Rural — Descuento Exclusivo',
    notes: 'Historia destacada invitando al stand de Abadia Motos en la exposición rural.',
    imageUrl: '/media/historia3_22c0420b.webp',
  },
  {
    id: 'hist-02',
    month: 'Septiembre',
    date: '01 Sep 2026',
    channel: 'historia',
    title: 'Entrega 0km — @patricia.brisa5',
    notes: 'Registro de entrega de Honda Navi blanca frente a la vidriera del concesionario.',
    imageUrl: '/media/historia2_f98b1d9b.webp',
  },
  {
    id: 'hist-01',
    month: 'Diciembre',
    date: '01 Dic 2026',
    channel: 'historia',
    title: 'Quiero mi Navi — Honda Navi Blanca',
    notes: 'Historia con enlace directo de consulta comercial.',
    imageUrl: '/media/historia_48d99970.webp',
  },
  {
    id: 'hist-10',
    month: 'Diciembre',
    date: '16 Dic 2026',
    channel: 'historia',
    title: 'Cuotas Sin Interés con Mercado Pago',
    notes: 'Promoción de financiación en 2 o 3 cuotas sin interés con tarjeta de crédito.',
    imageUrl: '/media/historia10_9b311ae2.webp',
  },

  // --- WHATSAPP ---
  {
    id: 'wa-01',
    month: 'Febrero',
    date: '25 Feb 2026',
    channel: 'whatsapp',
    title: 'Service Gratuito Express — 25 de Febrero',
    notes: 'Flyer de difusión con revisión gratuita y 1L de aceite Honda sin cargo (8 a 12:30 y 17 a 20:30hs).',
    imageUrl: '/media/whatsapp_561c9646.webp',
  },
  {
    id: 'wa-03',
    month: 'Mayo',
    date: '18 May 2026',
    channel: 'whatsapp',
    title: 'Test Drive Honda Navi — 18 de Mayo',
    notes: 'Convocatoria por WhatsApp para reservar turno y probar la Honda Navi.',
    imageUrl: '/media/whatsapp3_454db146.webp',
  },
  {
    id: 'wa-02',
    month: 'Julio',
    date: '22 Jul 2026',
    channel: 'whatsapp',
    title: 'Service Gratuito Express — 22 de Julio',
    notes: 'Nueva edición de service gratuito y entrega de 1L de aceite Honda (8:30 a 12 y 16 a 19:30hs).',
    imageUrl: '/media/whatsapp2_85d6e40f.webp',
  },

  // --- IMPRESOS ---
  {
    id: 'imp-01',
    month: 'Febrero',
    date: 'Año 2026 · Eventos Navi',
    channel: 'impreso',
    title: 'Voucher Impreso: Service 50% OFF — Eventos Navi',
    notes:
      'Voucher entregado a los asistentes de cada Evento Navi para acceder a un service al 50% OFF en el Taller Oficial Honda (Casey 601, Venado Tuerto).',
    imageUrl: '/media/impresos_6ef8df81.webp',
  },
];
