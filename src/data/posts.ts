export type Channel = 'feed' | 'reel' | 'historia' | 'whatsapp' | 'impreso';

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
}

export const REPORT_CONFIG = {
  dealership: 'Abadia Motos',
  brandSubtitle: 'Concesionario Oficial Honda',
  year: 2026,
  modelName: 'Honda Navi',
  logoPath: '/assets/aistudio/logo.png_c2178675.png',
  modelLogoPath: '/assets/aistudio/logo_navi_8a5f291f.jpg',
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
    label: 'Feed',
    shortLabel: 'Feed',
    badgeClasses: 'bg-[#111111] text-white border border-[#111111]',
    accentHex: '#111111',
  },
  reel: {
    id: 'reel',
    label: 'Reels',
    shortLabel: 'Reels',
    badgeClasses: 'bg-[#DC2626] text-white border border-[#DC2626]',
    accentHex: '#DC2626',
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
  'reel',
  'historia',
  'whatsapp',
  'impreso',
];

/**
 * Publicaciones reales del Reporte Anual 2026 — Honda Navi (Abadia Motos).
 */
export const POSTS_DATA: ReportItem[] = [
  {
    id: 'ig-01',
    month: 'Enero',
    date: '13 Ene 2026',
    channel: 'feed',
    title: 'Publicación Feed — Honda Navi',
    instagramUrl: 'https://www.instagram.com/p/DTdMIFKFSKt/',
  },
  {
    id: 'ig-02',
    month: 'Febrero',
    date: '13 Feb 2026',
    channel: 'feed',
    title: 'Publicación Feed — Honda Navi',
    instagramUrl: 'https://www.instagram.com/p/DUq1lRfktir/',
  },
  {
    id: 'ig-03',
    month: 'Febrero',
    date: '20 Feb 2026',
    channel: 'reel',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/DU-ejGygC9B/',
  },
  {
    id: 'ig-04',
    month: 'Marzo',
    date: '19 Mar 2026',
    channel: 'feed',
    title: 'Publicación Feed — Honda Navi',
    instagramUrl: 'https://www.instagram.com/p/DWFQbQrFVsA/',
  },
  {
    id: 'ig-05',
    month: 'Septiembre',
    date: '08 Sep 2026',
    channel: 'reel',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/DdB3vx9gBZe/',
  },
  {
    id: 'ig-06',
    month: 'Noviembre',
    date: '18 Nov 2026',
    channel: 'reel',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/Df5h40Ch0-g/',
  },
  {
    id: 'ig-07',
    month: 'Noviembre',
    date: '27 Nov 2026',
    channel: 'reel',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/DgQr4mBBQCy/',
  },
  {
    id: 'ig-08',
    month: 'Diciembre',
    date: '05 Dic 2026',
    channel: 'reel',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/DgkcbTahUcF/',
  },
  {
    id: 'ig-09',
    month: 'Diciembre',
    date: '11 Dic 2026',
    channel: 'reel',
    title: 'Reel — Honda Navi',
    instagramUrl: 'https://www.instagram.com/reel/Dgz8l0Uht6F/',
  },
];
