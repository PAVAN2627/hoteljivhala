import { ArrowRight, MapPin } from 'lucide-react';
import { bi, mapDirectionsUrl, site } from '@/data/content';
import { useApp } from '@/context/AppContext';

export function Hero() {
  const { lang } = useApp();
  return (
    <section
      id="home"
      className="paper-grain bg-cream pb-14 pt-24 dark:bg-forest-dark sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6">
          <p className="animate-fade-up font-display text-sm font-semibold tracking-wide text-terra dark:text-terra-light sm:text-base">
            {bi(site.tagline, lang)}
          </p>

          <h1
            className="animate-fade-up mt-2 font-display text-3xl font-bold leading-[1.18] text-forest text-balance dark:text-cream sm:mt-3 sm:text-5xl"
            style={{ animationDelay: '80ms' }}
          >
            {lang === 'mr' ? (
              <>
                स्वाद आपुलकीचा,
                <br />
                जिव्हाळा मनाचा!
              </>
            ) : (
              <>
                Taste of affection,
                <br />
                warmth of the heart!
              </>
            )}
          </h1>

          <p
            className="animate-fade-up mt-4 max-w-lg text-sm leading-relaxed text-forest/80 dark:text-cream/80 sm:text-base"
            style={{ animationDelay: '160ms' }}
          >
            {lang === 'mr'
              ? 'व्हेज थाळी, चिकन थाळी, मटण थाळी, फिश थाळी आणि खास गावरान कोंबडा तयार करून मिळेल. प्रत्येक थाळीत ताजी भाकरी आणि चपाती दोन्ही!'
              : 'Veg Thali, Chicken Thali, Mutton Thali, Fish Thali & fresh Gavran Kombda prepared to order — with both Bhakri and Chapati served in every thali.'}
          </p>

          <div
            className="animate-fade-up mt-6 flex flex-wrap items-center gap-3 sm:mt-8"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#/menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terra px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terra-dark sm:px-7 sm:py-3.5 sm:text-base"
            >
              {lang === 'mr' ? 'मेनू पहा' : 'Explore Menu'}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-cream-dark/70 px-5 py-3 text-sm font-medium text-forest transition-colors hover:border-terra hover:text-terra dark:border-cream/25 dark:bg-forest dark:text-cream sm:py-3.5 sm:text-base"
            >
              <MapPin className="h-4 w-4 text-terra dark:text-brass-light" />
              {lang === 'mr' ? 'रस्ता पहा' : 'Directions'}
            </a>
          </div>

          <p className="mt-5 text-xs font-medium text-olive dark:text-cream/65 sm:text-sm">
            {lang === 'mr'
              ? 'पत्ता: काशीळ पाली रोड, शिरगाव फाटा · मो. 9850104188 / 9145104188'
              : 'Kashil Pali Road, Shirgaon Phata · Call: 9850104188 / 9145104188'}
          </p>
        </div>

        {/* Right: Cohesive Real Food Photography */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 items-stretch gap-3 sm:gap-4">
            <div className="col-span-7 overflow-hidden rounded-3xl border border-forest/10 shadow-lg dark:border-cream/10">
              <img
                src="/images/mutton-thali.jpg"
                alt={lang === 'mr' ? 'हॉटेल जिव्हाळा मटण थाळी' : 'Hotel Jivhala Mutton Thali'}
                className="h-full max-h-[420px] w-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
              <div className="flex-1 overflow-hidden rounded-3xl border border-forest/10 shadow-md dark:border-cream/10">
                <img
                  src="/images/fish-fry.jpg"
                  alt={lang === 'mr' ? 'कुरकुरीत फिश फ्राय' : 'Crispy Fish Fry'}
                  className="h-full max-h-[260px] w-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-forest p-4 text-cream dark:bg-forest-light">
                <p className="font-display text-sm font-bold sm:text-base">
                  {lang === 'mr' ? 'गावरान कोंबडा' : 'Gavran Kombda'}
                </p>
                <p className="mt-0.5 text-[11px] text-cream/80 sm:text-xs">
                  {lang === 'mr' ? 'खास ऑर्डरप्रमाणे तयार करून मिळेल' : 'Prepared fresh to order'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
