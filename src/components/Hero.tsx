import { ArrowRight, MapPin } from 'lucide-react';
import { bi, mapDirectionsUrl, site } from '@/data/content';
import { useApp } from '@/context/AppContext';

export function Hero() {
  const { lang } = useApp();
  return (
    <section
      id="home"
      className="relative flex min-h-[56vh] items-center overflow-hidden pb-8 pt-24 sm:min-h-[85vh] sm:items-end sm:pb-16 sm:pt-32"
    >
      <div className="absolute inset-0">
        <img
          src="/images/hotelhero.jpeg"
          alt={lang === 'mr' ? 'हॉटेल जिव्हाळा — काशीळ पाली रोड, शिरगाव फाटा' : 'Hotel Jivhala — Kashil Pali Road, Shirgaon Phata'}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        {/* Keep top & center bright so the real hotel & banner stay clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/45 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="animate-fade-up font-display text-sm font-semibold tracking-wide text-brass-light sm:text-base">
            {bi(site.tagline, lang)} · {lang === 'mr' ? 'फॅमिली रेस्टॉरंट' : 'Family Restaurant'}
          </p>

          <h1
            className="animate-fade-up mt-2 font-display text-3xl font-bold leading-[1.18] text-cream text-balance sm:mt-3 sm:text-5xl"
            style={{ animationDelay: '80ms' }}
          >
            {lang === 'mr' ? (
              <>
                हॉटेल जिव्हाळा —
                <br />
                स्वाद आपुलकीचा, जिव्हाळा मनाचा!
              </>
            ) : (
              <>
                Hotel Jivhala —
                <br />
                Taste of affection, warmth of the heart!
              </>
            )}
          </h1>

          <p
            className="animate-fade-up mt-3 max-w-xl text-sm leading-relaxed text-cream/90 sm:mt-4 sm:text-base"
            style={{ animationDelay: '160ms' }}
          >
            {lang === 'mr'
              ? 'काशीळ, पाली आणि शिरगाव फाटा (काशीळ पाली रोड) जवळ चुलीवरच्या अस्सल घरगुती जेवणाचं उत्तम फॅमिली रेस्टॉरंट. व्हेज, चिकन, मटण, गावरान व फिश थाळी (अमर्यादित भाकरी, भात व रस्सा).'
              : 'Your favourite family restaurant near Kashil, Pali, and Shirgaon Fata on Kashil Pali Road, Karad. Wood-fired chulha Veg, Chicken, Mutton, Gavran & Fish Thali with unlimited bhakri, rice & rassa.'}
          </p>

          <div
            className="animate-fade-up mt-6 flex flex-wrap items-center gap-3 sm:mt-7"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="/menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terra px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terra-dark sm:px-7 sm:py-3.5 sm:text-base"
            >
              {lang === 'mr' ? 'मेनू पहा' : 'Explore Menu'}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 bg-forest-dark/50 px-5 py-3 text-sm font-medium text-cream backdrop-blur-sm transition-colors hover:bg-cream/15 sm:py-3.5 sm:text-base"
            >
              <MapPin className="h-4 w-4 text-brass-light" />
              {lang === 'mr' ? 'रस्ता पहा' : 'Directions'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
