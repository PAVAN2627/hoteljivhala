import { bi, facilities, highlights } from '@/data/content';
import { useApp } from '@/context/AppContext';

export function Facilities() {
  const { lang } = useApp();
  return (
    <section id="facilities" className="paper-grain bg-cream-dark py-16 dark:bg-forest sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra dark:text-terra-light">
            {lang === 'mr' ? 'निसर्ग आणि सोयी' : 'Courtyard & Care'}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
            {lang === 'mr' ? 'तुमच्या सोयीसाठी खास सुविधा' : 'Real Comfort & Facilities'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-forest/75 dark:text-cream/75 sm:text-base">
            {lang === 'mr'
              ? 'प्रशस्त पार्किंग, स्वच्छ प्रसाधनगृह, मोकळी बैठक व्यवस्था, संध्याकाळी शेकोटी आणि चुलीवरच्या जेवणाची अस्सल सोय.'
              : 'Spacious parking, hygienic washrooms, indoor & open-air seating, evening bonfire, and authentic chulha cooking.'}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f, idx) => (
            <article
              key={f.title.en}
              className="reveal group overflow-hidden rounded-2xl border border-forest/10 bg-cream transition-shadow duration-300 hover:shadow-md dark:border-cream/10 dark:bg-forest-dark"
            >
              {f.image && (
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={f.image}
                    alt={bi(f.title, lang)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-4 sm:p-5">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-xs font-bold text-terra dark:text-terra-light">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-base font-semibold text-forest dark:text-cream sm:text-lg">
                    {bi(f.title, lang)}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-forest/75 dark:text-cream/70 sm:text-sm">
                  {bi(f.text, lang)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  const { lang } = useApp();
  return (
    <section className="bg-earth py-14 text-cream sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
            {lang === 'mr' ? 'आमचे वचन' : 'Our Promise'}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-cream text-balance sm:text-3xl">
            {lang === 'mr' ? 'जिव्हाळा, जो प्रत्येक घासात जाणवतो!' : 'Jivhala, felt in every bite!'}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 border-t border-cream/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <div key={h.title.en} className="reveal">
              <span className="font-display text-xs font-bold text-brass-light">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-cream">{bi(h.title, lang)}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-cream/75 sm:text-sm">{bi(h.text, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
