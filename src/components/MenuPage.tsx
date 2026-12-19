import { useState } from 'react';
import { bi, menuCategories, type MenuItem } from '@/data/content';
import { useApp } from '@/context/AppContext';
import { PageHeader } from './PageHeader';
import { WhatsAppButton } from './WhatsAppButton';

function MenuCard({ item, categoryLabel }: { item: MenuItem; categoryLabel: string }) {
  const { lang } = useApp();
  return (
    <article className="group flex flex-row overflow-hidden rounded-2xl border border-forest/10 bg-cream-dark/50 transition-shadow duration-300 hover:shadow-md dark:border-cream/10 dark:bg-forest sm:flex-col">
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
          <span className="text-[10px] font-semibold uppercase tracking-wider text-olive dark:text-olive-light sm:text-[11px]">
            {categoryLabel}
          </span>
          <div className="mt-0.5 flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-bold text-forest dark:text-cream sm:text-lg">
              {bi(item.name, lang)}
            </h3>
            {item.price && (
              <span className="shrink-0 font-display text-sm font-bold text-terra dark:text-terra-light">
                {item.price}
              </span>
            )}
          </div>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-forest/75 dark:text-cream/70 sm:mt-2 sm:line-clamp-none sm:text-sm">
            {bi(item.description, lang)}
          </p>
        </div>
      </div>
    </article>
  );
}

export function MenuPage() {
  const { lang } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? menuCategories
      : menuCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <>
      <PageHeader
        label="Our Menu"
        titleMr="आमचा खास मेनू"
        titleEn="Our Special Menu"
        subtitleMr="प्रत्येक पदार्थात अस्सल चव आणि घरगुती जिव्हाळा."
        subtitleEn="Authentic taste and homestyle warmth in every dish."
      />

      <section className="paper-grain bg-cream py-10 dark:bg-forest-dark sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter (wraps cleanly on mobile without horizontal scrolling) */}
          <div
            role="tablist"
            aria-label={lang === 'mr' ? 'मेनू विभाग फिल्टर' : 'Filter menu by category'}
            className="mb-10 flex flex-wrap justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                selectedCategory === 'all'
                  ? 'bg-terra text-white'
                  : 'border border-forest/20 text-forest/80 hover:border-terra hover:text-terra dark:border-cream/20 dark:text-cream/80'
              }`}
            >
              {lang === 'mr' ? 'सर्व पदार्थ' : 'All Dishes'}
            </button>
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  selectedCategory === cat.id
                    ? 'bg-terra text-white'
                    : 'border border-forest/20 text-forest/80 hover:border-terra hover:text-terra dark:border-cream/20 dark:text-cream/80'
                }`}
              >
                {bi(cat.label, lang)}
              </button>
            ))}
          </div>

          {visibleCategories.map((cat, ci) => (
            <div key={cat.id} className={ci > 0 ? 'mt-12 sm:mt-16' : ''}>
              <div className="reveal flex items-center gap-4">
                <h2 className="font-display text-xl font-bold text-forest dark:text-cream sm:text-3xl">
                  {bi(cat.label, lang)}
                </h2>
                <span className="h-px flex-1 bg-forest/15 dark:bg-cream/15" />
              </div>
              <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {cat.items.map((item) => (
                  <MenuCard key={`${cat.id}-${item.name.en}`} item={item} categoryLabel={bi(cat.label, lang)} />
                ))}
              </div>
            </div>
          ))}

          <div className="reveal mt-14 flex flex-col items-center gap-4 rounded-2xl bg-forest p-7 text-center sm:p-10">
            <p className="max-w-xl font-display text-lg text-cream sm:text-2xl">
              {lang === 'mr'
                ? 'काहीतरी खास जेवायचं आहे? आम्हाला WhatsApp वर सांगा – आमची थाळी तुमच्या आवडीनुसार बनवू!'
                : 'Craving something special? Message us on WhatsApp – we will prepare your thali just the way you like!'}
            </p>
            <WhatsAppButton lang={lang} showLabel className="mt-1" />
          </div>
        </div>
      </section>
    </>
  );
}
