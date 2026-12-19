import { ArrowRight } from 'lucide-react';
import { bi, menuCategories, site, type MenuItem } from '@/data/content';
import { useApp } from '@/context/AppContext';
import { WhatsAppButton } from './WhatsAppButton';

function MenuCard({ item, categoryLabel }: { item: MenuItem; categoryLabel: string }) {
  const { lang } = useApp();
  return (
    <article className="group flex flex-row overflow-hidden rounded-2xl border border-cream/15 bg-forest-light/35 transition-colors hover:bg-forest-light/55 sm:flex-col">
      <div className="relative w-28 shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-full">
        <img
          src={item.image}
          alt={bi(item.name, lang)}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.tag && (
          <span className="absolute left-2 top-2 rounded-full bg-terra px-2.5 py-0.5 text-[10px] font-semibold text-white sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
            {bi(item.tag, lang)}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-brass-light sm:text-[11px]">
            {categoryLabel}
          </span>
          <div className="mt-0.5 flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-bold text-cream sm:text-lg">{bi(item.name, lang)}</h3>
            {item.price && (
              <span className="shrink-0 font-display text-sm font-bold text-brass-light sm:text-base">
                {item.price}
              </span>
            )}
          </div>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-cream/75 sm:mt-2 sm:line-clamp-none sm:text-sm">
            {bi(item.description, lang)}
          </p>
        </div>
      </div>
    </article>
  );
}

const featuredItems = menuCategories
  .filter((cat) => cat.id === 'thali')
  .flatMap((cat) => cat.items.slice(0, 4).map((item) => ({ cat, item })));

export function MenuPreview() {
  const { lang } = useApp();

  return (
    <section id="menu" className="bg-forest py-16 text-cream sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
            {lang === 'mr' ? 'मेनू' : 'Our Menu'}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-cream text-balance sm:text-4xl">
            {lang === 'mr' ? 'आमचा खास मेनू' : 'Our Signature Menu'}
          </h2>
          <p className="mt-2 text-sm text-cream/75 sm:text-base">
            {bi(site.specialNote, lang)}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {featuredItems.map(({ cat, item }) => (
            <MenuCard key={`${cat.id}-${item.name.en}`} item={item} categoryLabel={bi(cat.label, lang)} />
          ))}
        </div>

        <div className="reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="/menu"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-terra px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terra-dark sm:w-auto sm:text-base"
          >
            {lang === 'mr' ? 'सर्व मेनू पहा' : 'View All Menu'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <WhatsAppButton
            lang={lang}
            showLabel
            className="w-full justify-center border border-cream/25 bg-transparent text-cream hover:bg-cream/10 sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
