import { useEffect, useMemo, useRef } from 'react';
import { ExternalLink, Instagram } from 'lucide-react';

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: (target?: HTMLElement | null) => void;
      };
    };
  }
}

interface InstagramEmbedProps {
  url: string;
  title: string;
  filterKey: string;
  isReel?: boolean;
}

const INSTAGRAM_SCRIPT_ID = 'instagram-embed-sdk';

function normalizeInstagramUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    // Conserva el pathname limpio y garantiza la barra final '/' requerida por embed.js
    const cleanPath = parsed.pathname.endsWith('/')
      ? parsed.pathname
      : `${parsed.pathname}/`;
    return `${parsed.origin}${cleanPath}`;
  } catch {
    const withoutQuery = trimmed.split('?')[0].split('#')[0];
    return withoutQuery.endsWith('/') ? withoutQuery : `${withoutQuery}/`;
  }
}

export default function InstagramEmbed({
  url,
  title,
  filterKey,
  isReel = false,
}: InstagramEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const normalizedUrl = useMemo(() => normalizeInstagramUrl(url), [url]);

  useEffect(() => {
    if (!normalizedUrl) return;

    const processEmbeds = () => {
      if (window.instgrm?.Embeds) {
        window.instgrm.Embeds.process(containerRef.current);
      }
    };

    const existingScript = document.getElementById(
      INSTAGRAM_SCRIPT_ID
    ) as HTMLScriptElement | null;

    if (!existingScript && !window.instgrm) {
      const script = document.createElement('script');
      script.id = INSTAGRAM_SCRIPT_ID;
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      script.onload = processEmbeds;
      document.body.appendChild(script);
    }

    // Procesa en el siguiente frame tras el montaje o cambio de filtros
    const rafId = window.requestAnimationFrame(() => {
      processEmbeds();
    });

    // Respaldo por si el script de index.html termina de cargar milisegundos después
    const timerId = window.setTimeout(processEmbeds, 250);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [normalizedUrl, filterKey]);

  if (!normalizedUrl) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D1D5DB] bg-[#F9FAFB] p-8 text-center">
        <Instagram className="mb-2 h-6 w-6 text-[#6B7280]" aria-hidden="true" />
        <p className="text-sm font-medium text-[#374151]">
          Enlace de Instagram pendiente
        </p>
        <p className="mt-1 text-xs text-[#6B7280]">
          Agrega una URL válida en <code className="font-mono">src/data/posts.ts</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={containerRef}
        key={`${normalizedUrl}-${filterKey}`}
        className="instagram-embed-wrapper overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-2"
      >
        <blockquote
          className="instagram-media"
          data-instgrm-captioned
          data-instgrm-permalink={normalizedUrl}
          data-instgrm-version="14"
          style={{
            background: '#FFFFFF',
            border: 0,
            borderRadius: '8px',
            margin: '0 auto',
            maxWidth: '540px',
            minWidth: '280px',
            padding: 0,
            width: '100%',
          }}
        >
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#111111] text-[#EF4444]">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#111111]">
                {isReel ? 'Reel de Instagram' : 'Publicación de Instagram'}
              </p>
              <p className="max-w-xs text-xs text-[#6B7280]">{title}</p>
            </div>
            <a
              href={normalizedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              <span>Ver en Instagram</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </blockquote>
      </div>

      <div className="flex items-center justify-between px-1 text-xs text-[#6B7280]">
        <span className="truncate font-mono text-[11px]">{normalizedUrl}</span>
        <a
          href={normalizedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-3 inline-flex shrink-0 items-center gap-1 font-medium text-[#111111] underline decoration-[#DC2626] decoration-2 underline-offset-4 transition-colors hover:text-[#DC2626]"
        >
          <span>Abrir enlace</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
