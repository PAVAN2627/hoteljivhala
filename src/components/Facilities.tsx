import { bi, facilities, highlights } from '@/data/content';
import { useApp } from '@/context/AppContext';

export function Facilities() {
  const { lang } = useApp();
  return (
    <section id="facilities" className="paper-grain bg-cream-dark py-16 dark:bg-forest sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="reveal lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra dark:text-terra-light">
              {lang === 'mr' ? 'निसर्ग आणि सोयी' : 'Courtyard & Care'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
              {lang === 'mr' ? 'कुटुंबासाठी शांत, हिरवंगार वातावरण' : 'A Calm, Green Space for Every Family'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest/75 dark:text-cream/75 sm:text-base">
              {lang === 'mr'
                ? 'शहराच्या गोंगाटापासून दूर, झाडांच्या सावलीत आणि स्वच्छ मोकळ्या अंगणात आपल्या माणसांसोबत निवांत जेवणाचा आनंद घ्या.'
                : 'Step away from the rush into shaded greenery, clean open seating, and warm hospitality made for families and travellers.'}
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl">
              <img
                src="/images/garden-dining.jpg"
                alt={lang === 'mr' ? 'निसर्गरम्य कुटुंब बैठक व्यवस्था' : 'Family garden seating'}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {facilities.map((f, idx) => (
                <div
                  key={f.title.en}
                  className="border-b border-forest/15 py-4 dark:border-cream/15"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-xs font-bold text-terra dark:text-terra-light">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-base font-semibold text-forest dark:text-cream sm:text-lg">
                      {bi(f.title, lang)}
                    </h3>
                  </div>
                  <p className="mt-1 pl-6 text-xs leading-relaxed text-forest/70 dark:text-cream/70 sm:text-sm">
                    {bi(f.text, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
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
