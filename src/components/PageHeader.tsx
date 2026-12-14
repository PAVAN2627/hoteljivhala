import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';

export function PageHeader({
  titleMr,
  titleEn,
  subtitleMr,
  subtitleEn,
  label,
}: {
  titleMr: string;
  titleEn: string;
  subtitleMr?: string;
  subtitleEn?: string;
  label: string;
}) {
  const { lang } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <section className="bg-forest pb-12 pt-28 sm:pb-16 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">{label}</span>
        <h1 className="mt-2 font-display text-3xl font-bold text-cream text-balance sm:text-5xl">
          {lang === 'mr' ? titleMr : titleEn}
        </h1>
        {(subtitleMr || subtitleEn) && (
          <p className="mx-auto mt-3 max-w-2xl text-sm text-cream/75 sm:text-base">
            {lang === 'mr' ? subtitleMr : subtitleEn}
          </p>
        )}
        <nav aria-label="Breadcrumb" className="mt-5 text-xs text-cream/60 sm:text-sm">
          <a href="#/" className="transition-colors hover:text-brass-light">
            {lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'}
          </a>
          <span className="mx-2">/</span>
          <span className="text-cream/90">{lang === 'mr' ? titleMr : titleEn}</span>
        </nav>
      </div>
    </section>
  );
}
