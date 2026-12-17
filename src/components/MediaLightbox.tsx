import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  X,
} from 'lucide-react';
import { CHANNEL_META, ReportItem } from '../data/posts';

interface MediaLightboxProps {
  items: ReportItem[];
  activeItem: ReportItem | null;
  onClose: () => void;
  onSelect: (item: ReportItem) => void;
}

export default function MediaLightbox({
  items,
  activeItem,
  onClose,
  onSelect,
}: MediaLightboxProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [activeItem?.id, activeItem?.imageUrl]);

  const currentIndex = activeItem
    ? items.findIndex((entry) => entry.id === activeItem.id)
    : -1;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < items.length - 1;

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasPrev) {
        onSelect(items[currentIndex - 1]);
      } else if (event.key === 'ArrowRight' && hasNext) {
        onSelect(items[currentIndex + 1]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, currentIndex, hasNext, hasPrev, items, onClose, onSelect]);

  if (!activeItem) return null;

  const meta = CHANNEL_META[activeItem.channel];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#111111]/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Vista ampliada: ${activeItem.title}`}
      onClick={onClose}
    >
      {/* Barra superior del modal */}
      <div
        className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`inline-flex shrink-0 items-center rounded px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider ${meta.badgeClasses}`}
          >
            {meta.label}
          </span>
          <span className="truncate text-xs text-neutral-300">
            {activeItem.month} · {activeItem.date}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {items.length > 1 && (
            <span className="text-xs font-medium text-neutral-400 tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            aria-label="Cerrar vista ampliada"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Área central de imagen */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
        onClick={onClose}
      >
        {hasPrev && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(items[currentIndex - 1]);
            }}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111111]/85 text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:left-6"
            aria-label="Pieza anterior"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div
          className="relative flex max-h-full max-w-5xl flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {activeItem.videoUrl ? (
            <video
              key={activeItem.videoUrl}
              src={activeItem.videoUrl}
              poster={activeItem.posterUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[72vh] w-auto max-w-full rounded-lg border border-white/10 bg-black shadow-2xl"
            />
          ) : activeItem.imageUrl && !imgError ? (
            <img
              src={activeItem.imageUrl}
              alt={activeItem.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-[70vh] w-auto max-w-full rounded-lg border border-white/10 bg-[#1F2937] object-contain shadow-2xl"
            />
          ) : (
            <div className="flex h-72 w-80 max-w-full flex-col items-center justify-center rounded-xl border border-white/15 bg-[#1F2937] p-6 text-center sm:w-96">
              <ImageOff
                className="mb-3 h-10 w-10 text-[#EF4444]"
                aria-hidden="true"
              />
              <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                Archivo no disponible aún
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                Ruta esperada:{' '}
                <code className="font-mono text-[#EF4444]">
                  {activeItem.imageUrl || activeItem.videoUrl || '/media/...'}
                </code>
              </p>
            </div>
          )}
        </div>

        {hasNext && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(items[currentIndex + 1]);
            }}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111111]/85 text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:right-6"
            aria-label="Siguiente pieza"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Pie descriptivo del modal */}
      <div
        className="border-t border-white/10 bg-[#111111] px-4 py-4 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto max-w-4xl">
          <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
            {activeItem.title}
          </h3>
          {activeItem.notes && (
            <p className="mt-1 text-sm leading-relaxed text-neutral-300">
              {activeItem.notes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
