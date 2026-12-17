import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import MediaCard from './components/MediaCard';
import MediaLightbox from './components/MediaLightbox';
import {
  CHANNEL_META,
  CHANNELS_LIST,
  Channel,
  MONTHS_ORDER,
  POSTS_DATA,
  REPORT_CONFIG,
  ReportItem,
} from './data/posts';

type FilterValue = 'all' | Channel;

const FILTER_OPTIONS: { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'Todo' },
  { id: 'feed', label: 'Feed' },
  { id: 'reel', label: 'Reels' },
  { id: 'historia', label: 'Historias' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'impreso', label: 'Impresos' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [logoError, setLogoError] = useState(false);
  const [modelLogoError, setModelLogoError] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<ReportItem | null>(null);

  const channelCounts = useMemo(() => {
    const counts: Record<Channel, number> = {
      feed: 0,
      reel: 0,
      historia: 0,
      whatsapp: 0,
      impreso: 0,
    };
    for (const item of POSTS_DATA) {
      counts[item.channel] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return POSTS_DATA;
    return POSTS_DATA.filter((item) => item.channel === activeFilter);
  }, [activeFilter]);

  const groupedByMonth = useMemo(() => {
    return MONTHS_ORDER.map((month) => ({
      month,
      items: filteredItems.filter((item) => item.month === month),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  const lightboxGalleryItems = useMemo(
    () =>
      filteredItems.filter(
        (item) =>
          item.channel === 'historia' ||
          item.channel === 'whatsapp' ||
          item.channel === 'impreso'
      ),
    [filteredItems]
  );

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111111] flex flex-col">
      {/* Header Premium Oscuro — Rojo, Blanco y Gris Oscuro (único amarillo: logo Abadia Motos) */}
      <header className="bg-[#111111] text-white border-b-4 border-[#DC2626]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {/* Logo de Abadia Motos (único elemento amarillo de identidad) */}
              <div className="relative flex h-20 w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#1F2937] px-3 py-2 shadow-lg sm:h-24 sm:w-48">
                {!logoError ? (
                  <img
                    src={REPORT_CONFIG.logoPath}
                    alt={`${REPORT_CONFIG.dealership} — ${REPORT_CONFIG.brandSubtitle}`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-center text-[#FFE600]">
                    <span className="font-display text-2xl font-extrabold leading-none tracking-tight">
                      ABADIA
                    </span>
                    <span className="mt-0.5 font-display text-xs font-bold tracking-[0.2em]">
                      MOTOS
                    </span>
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wide text-neutral-300 sm:text-sm">
                  {REPORT_CONFIG.dealership} · {REPORT_CONFIG.brandSubtitle}
                </p>
                <h1 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-wide text-white text-balance sm:text-4xl lg:text-5xl">
                  REPORTE ANUAL{' '}
                  <span className="text-[#EF4444]">{REPORT_CONFIG.year}</span> —{' '}
                  {REPORT_CONFIG.modelName}
                </h1>
              </div>
            </div>

            {/* Logo oficial del modelo Honda Navi */}
            {!modelLogoError && (
              <div className="flex shrink-0 items-center self-start rounded-xl border border-white/15 bg-white px-4 py-2.5 shadow-md lg:self-center">
                <img
                  src={REPORT_CONFIG.modelLogoPath}
                  alt={`Logo oficial ${REPORT_CONFIG.modelName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setModelLogoError(true)}
                  className="h-9 w-auto max-w-[160px] object-contain sm:h-11"
                />
              </div>
            )}
          </div>

          {/* Tarjetas de resumen numérico automático por canal */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                activeFilter === 'all'
                  ? 'border-[#DC2626] bg-[#1F2937] shadow-md'
                  : 'border-white/10 bg-[#1F2937]/70 hover:border-white/25 hover:bg-[#1F2937]'
              }`}
            >
              <span className="font-display text-xs font-bold uppercase tracking-wider text-neutral-300">
                Total Piezas
              </span>
              <span className="mt-2 font-display text-3xl font-extrabold text-[#EF4444] tabular-nums">
                {POSTS_DATA.length}
              </span>
            </button>

            {CHANNELS_LIST.map((channel) => {
              const meta = CHANNEL_META[channel];
              const isSelected = activeFilter === channel;
              return (
                <button
                  key={channel}
                  type="button"
                  onClick={() => setActiveFilter(channel)}
                  className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                    isSelected
                      ? 'border-[#DC2626] bg-[#1F2937] shadow-md'
                      : 'border-white/10 bg-[#1F2937]/70 hover:border-white/25 hover:bg-[#1F2937]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-neutral-300">
                      {meta.label}
                    </span>
                    <span
                      className="h-2 w-4 rounded-sm"
                      style={{ backgroundColor: meta.accentHex }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-2 font-display text-3xl font-extrabold text-white tabular-nums">
                    {channelCounts[channel]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Barra de Filtros Pegajosa (Sticky) */}
      <div className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Filtrar contenidos por canal"
            className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isActive}
                  className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:text-sm ${
                    isActive
                      ? 'bg-[#DC2626] text-white shadow-xs'
                      : 'bg-[#F3F4F6] text-[#1F2937] hover:bg-[#E5E7EB]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </nav>

          <p className="hidden text-xs font-medium text-[#4B5563] tabular-nums md:block">
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'pieza publicada' : 'piezas publicadas'}{' '}
            · {groupedByMonth.length}{' '}
            {groupedByMonth.length === 1 ? 'mes' : 'meses'}
          </p>
        </div>
      </div>

      {/* Línea de Tiempo Vertical Agrupada por Mes */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {groupedByMonth.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-xl border border-[#E5E7EB] bg-white p-10 text-center shadow-sm">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#111111]">
              Sin piezas en este canal
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Aún no hay publicaciones cargadas para la categoría seleccionada en el
              reporte {REPORT_CONFIG.year}.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Mostrar todo el reporte</span>
            </button>
          </div>
        ) : (
          <div className="relative">
            {/* Riel vertical de la línea de tiempo */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[15px] top-4 w-0.5 bg-[#D1D5DB] sm:left-[19px]"
            />

            <div className="space-y-12">
              {groupedByMonth.map(({ month, items }) => (
                <section
                  key={month}
                  aria-labelledby={`month-${month}`}
                  className="relative pl-10 sm:pl-14"
                >
                  {/* Nodo rojo Honda de la línea de tiempo */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#F3F4F6] bg-[#DC2626] shadow-xs sm:h-10 sm:w-10"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-white" />
                  </div>

                  {/* Encabezado del Mes */}
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                    <h2
                      id={`month-${month}`}
                      className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#111111] sm:text-3xl"
                    >
                      {month} {REPORT_CONFIG.year}
                    </h2>
                    <span className="text-xs font-semibold text-[#4B5563] tabular-nums sm:text-sm">
                      {items.length}{' '}
                      {items.length === 1 ? 'contenido' : 'contenidos'}
                    </span>
                  </div>

                  {/* Grilla responsive: 1 columna en móvil, 2 columnas en desktop */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {items.map((item) => (
                      <MediaCard
                        key={item.id}
                        item={item}
                        activeFilter={activeFilter}
                        onOpenLightbox={setLightboxItem}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer limpio */}
      <footer className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-[#4B5563] sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium text-[#111111]">
            {REPORT_CONFIG.dealership} · {REPORT_CONFIG.brandSubtitle}
          </p>
          <p>
            Reporte Anual de Contenidos {REPORT_CONFIG.year} ·{' '}
            {REPORT_CONFIG.modelName}
          </p>
        </div>
      </footer>

      {/* Modal Lightbox para Historias, WhatsApp e Impresos */}
      <MediaLightbox
        items={lightboxGalleryItems}
        activeItem={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onSelect={setLightboxItem}
      />
    </div>
  );
}
