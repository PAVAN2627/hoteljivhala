import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { bi, galleryImages } from '@/data/content';
import { useApp } from '@/context/AppContext';
import { PageHeader } from './PageHeader';

export function GalleryPage() {
  const { lang } = useApp();
  const [current, setCurrent] = useState<number | null>(null);

  const close = useCallback(() => setCurrent(null), []);
  const prev = useCallback(
    () => setCurrent((c) => (c === null ? null : (c + galleryImages.length - 1) % galleryImages.length)),
    []
  );
  const next = useCallback(
    () => setCurrent((c) => (c === null ? null : (c + 1) % galleryImages.length)),
    []
  );

  useEffect(() => {
    if (current === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [current, close, prev, next]);

  return (
    <>
      <PageHeader
        label="Gallery"
        titleMr="जिव्हाळ्याच्या आठवणी"
        titleEn="Moments at Jivhala"
        subtitleMr="आमच्या जेवणाचं, निसर्गरम्य अंगणाचं आणि आठवणींचं संपूर्ण दर्शन."
        subtitleEn="A full look at our food, our shady courtyard and our memories."
      />

      <section className="paper-grain bg-cream py-12 dark:bg-forest-dark sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {galleryImages.map((img, i) => (
              <button
                type="button"
                key={img.src}
                onClick={() => setCurrent(i)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-terra"
              >
                <img
                  src={img.src}
                  alt={bi(img.alt, lang)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-forest-dark/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="p-3 text-left text-xs font-medium text-cream sm:p-4 sm:text-sm">
                    {bi(img.alt, lang)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {current !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-dark/95 p-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-terra"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-terra sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-terra sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-full">
            <img
              src={galleryImages[current].src}
              alt={bi(galleryImages[current].alt, lang)}
              className="max-h-[80vh] w-auto max-w-full rounded-2xl shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm text-cream/80">
              {bi(galleryImages[current].alt, lang)} · {current + 1} / {galleryImages.length}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
