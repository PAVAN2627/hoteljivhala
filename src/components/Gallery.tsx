import { ArrowRight } from 'lucide-react';
import { bi, galleryImages } from '@/data/content';
import { useApp } from '@/context/AppContext';

export function GalleryPreview() {
  const { lang } = useApp();
  const preview = galleryImages.slice(0, 6);

  return (
    <section id="gallery" className="bg-cream py-16 dark:bg-forest-dark sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra dark:text-terra-light">
              {lang === 'mr' ? 'झलक' : 'Gallery'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
              {lang === 'mr' ? 'जिव्हाळ्याच्या आठवणी' : 'Moments at Jivhala'}
            </h2>
            <p className="mt-2 text-sm text-forest/70 dark:text-cream/70 sm:text-base">
              {lang === 'mr'
                ? 'आमच्या जेवणाचं, निसर्गरम्य अंगणाचं आणि पंगतीचं एक दर्शन.'
                : 'A glimpse of our kitchen, shady courtyard and homestyle plates.'}
            </p>
          </div>
          <a
            href="/gallery"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-terra dark:text-cream dark:hover:text-terra-light"
          >
            {lang === 'mr' ? 'सर्व फोटो पहा' : 'View all photos'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {preview.map((img) => (
            <a
              key={img.src}
              href="/gallery"
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <img
                src={img.src}
                alt={bi(img.alt, lang)}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-forest-dark/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span aria-hidden="true" className="p-3 text-left text-xs font-medium text-cream sm:p-4 sm:text-sm">
                  {bi(img.alt, lang)}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
