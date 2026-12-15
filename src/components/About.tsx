import { bi, site } from '@/data/content';
import { useApp } from '@/context/AppContext';

const pillars = [
  {
    num: { mr: '०१', en: '01' },
    title: { mr: 'पारंपरिक पाककृती', en: 'Ancestral Recipes' },
    text: {
      mr: 'आजीच्या हातची चव आणि घरी वाटलेले गावरान मसाले — कोणताही कृत्रिम रंग किंवा मसाला नाही.',
      en: 'Hand-pounded gavran spices and traditional recipes — no artificial colors or shortcuts.',
    },
  },
  {
    num: { mr: '०२', en: '02' },
    title: { mr: 'निसर्ग आणि ताजेपणा', en: 'Nature & Freshness' },
    text: {
      mr: 'रोज सकाळी आणलेली ताजी भाजी, शुद्ध तूप आणि झाडांच्या सावलीत शांत जेवणाचा आनंद.',
      en: 'Farm-fresh daily produce, pure ghee, and unhurried dining under green tree shade.',
    },
  },
  {
    num: { mr: '०३', en: '03' },
    title: { mr: 'आपुलकीचं आतिथ्य', en: 'Heartfelt Care' },
    text: {
      mr: '‘जिव्हाळा’ म्हणजे केवळ नाव नाही, तर प्रत्येक पाहुण्याला घरच्या माणसासारखी दिलेली सेवा.',
      en: 'Jivhala means deep warmth — every guest is welcomed and served like family.',
    },
  },
];

export function About() {
  const { lang } = useApp();
  return (
    <section id="about" className="paper-grain bg-cream py-16 dark:bg-forest-dark sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Photos */}
        <div className="reveal lg:col-span-6">
          <div className="grid grid-cols-12 gap-3 sm:gap-4">
            <div className="col-span-8 overflow-hidden rounded-2xl">
              <img
                src="/images/bhakriand chul.jpeg"
                alt={lang === 'mr' ? 'चुलीवरची ताजी भाकरी' : 'Fresh jowar bhakri roasting on wood-fired chulha'}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
              <div className="flex-1 overflow-hidden rounded-2xl">
                <img
                  src="/images/chulformakingrassa.jpeg"
                  alt={lang === 'mr' ? 'चुलीवरचा गावरान रस्सा' : 'Homestyle rassa simmering on wood-fired chulha'}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl bg-forest p-4 text-cream dark:bg-forest-light">
                <p className="font-display text-lg font-bold sm:text-xl">
                  {lang === 'mr' ? 'जिव्हाळा' : 'Jivhala'}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-cream/80 sm:text-xs">
                  {lang === 'mr' ? 'माया, आपुलकी आणि घरची चव' : 'Warmth, affection & home taste'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Story */}
        <div className="reveal lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra dark:text-terra-light">
            {lang === 'mr' ? 'आमची ओळख' : 'Our Story'}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
            {lang === 'mr' ? '‘जिव्हाळा’ — नावातच घरची ऊब' : '“Jivhala” — A Name Rooted in Warmth'}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-forest/80 dark:text-cream/75 sm:text-base">
            {lang === 'mr'
              ? 'मराठीत ‘जिव्हाळा’ म्हणजे मनापासूनची माया आणि आपुलकी. हॉटेल जिव्हाळ्यात आम्ही फक्त जेवण वाढत नाही, तर निसर्गाच्या सान्निध्यात घरच्या पंगतीची ऊब आणि शांतता देतो.'
              : 'In Marathi, “Jivhala” means deep, heartfelt affection. At Hotel Jivhala, we do not just serve food — we share the comfort of a home-cooked meal amidst calm greenery.'}
          </p>

          <div className="mt-8 divide-y divide-forest/10 border-t border-forest/10 dark:divide-cream/10 dark:border-cream/10">
            {pillars.map((p) => (
              <div key={p.title.en} className="flex gap-4 py-4">
                <span className="font-display text-sm font-bold text-terra dark:text-terra-light">
                  {bi(p.num, lang)}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-forest dark:text-cream">
                    {bi(p.title, lang)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-forest/70 dark:text-cream/65 sm:text-sm">
                    {bi(p.text, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="mt-6 border-l-2 border-terra pl-4 font-display text-sm italic text-forest/85 dark:text-cream/80 sm:text-base">
            {bi(site.brandMessage, lang)}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
