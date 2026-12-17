import { useState } from 'react';
import {
  Camera,
  Clapperboard,
  Image as ImageIcon,
  Maximize2,
  MessageCircle,
  Printer,
  Smartphone,
} from 'lucide-react';
import { CHANNEL_META, Channel, ReportItem } from '../data/posts';
import InstagramEmbed from './InstagramEmbed';

interface MediaCardProps {
  item: ReportItem;
  activeFilter: string;
  onOpenLightbox: (item: ReportItem) => void;
}

function getChannelIcon(channel: Channel) {
  switch (channel) {
    case 'feed':
      return Camera;
    case 'reel':
      return Clapperboard;
    case 'historia':
      return Smartphone;
    case 'whatsapp':
      return MessageCircle;
    case 'impreso':
      return Printer;
  }
}

export default function MediaCard({
  item,
  activeFilter,
  onOpenLightbox,
}: MediaCardProps) {
  const [imgError, setImgError] = useState(false);
  const meta = CHANNEL_META[item.channel];
  const ChannelIcon = getChannelIcon(item.channel);
  const isInstagram = item.channel === 'feed' || item.channel === 'reel';

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Cabecera de la tarjeta */}
      <div className="flex flex-col gap-3 border-b border-[#E5E7EB] p-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider ${meta.badgeClasses}`}
          >
            <ChannelIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{meta.label}</span>
          </span>

          <time className="text-xs font-medium text-[#4B5563] tabular-nums">
            {item.date}
          </time>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#111111] leading-tight">
            {item.title}
          </h3>
          {item.notes && (
            <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
              {item.notes}
            </p>
          )}
        </div>
      </div>

      {/* Contenido visual / Embed */}
      <div className="flex-1 bg-white p-5">
        {isInstagram ? (
          <InstagramEmbed
            url={item.instagramUrl || ''}
            title={item.title}
            filterKey={activeFilter}
            isReel={item.channel === 'reel'}
          />
        ) : (
          <button
            type="button"
            onClick={() => onOpenLightbox(item)}
            className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] text-left transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-zoom-in"
            aria-label={`Ampliar diseño: ${item.title}`}
          >
            {item.imageUrl && !imgError ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1F2937]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] text-white/85">
                    {item.imageUrl}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#DC2626] px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ampliar</span>
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#1F2937] to-[#111111] p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/10 text-[#EF4444]">
                  <ImageIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-base font-bold uppercase tracking-wide text-white">
                    {meta.label} · Vista previa local
                  </p>
                  <p className="mt-1 text-xs text-neutral-300">
                    Coloca el archivo en{' '}
                    <code className="font-mono text-[#EF4444]">
                      public{item.imageUrl || '/media/archivo.jpg'}
                    </code>
                  </p>
                </div>
              </div>
            )}
          </button>
        )}
      </div>
    </article>
  );
}
