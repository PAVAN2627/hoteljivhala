import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { bi, mapDirectionsUrl, mapEmbedUrl, site } from '@/data/content';
import { useApp } from '@/context/AppContext';
import { WhatsAppButton } from './WhatsAppButton';

export function Contact() {
  const { lang } = useApp();
  return (
    <section id="contact" className="paper-grain bg-cream py-16 dark:bg-forest-dark sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra dark:text-terra-light">
            {lang === 'mr' ? 'संपर्क आणि पत्ता' : 'Visit Us'}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
            {lang === 'mr' ? 'हॉटेल जिव्हाळ्यात आपलं स्वागत आहे' : 'Come Share a Meal With Us'}
          </h2>
          <p className="mt-2 text-sm text-forest/75 dark:text-cream/75 sm:text-base">
            {lang === 'mr'
              ? 'काशीळ, पाली आणि शिरगाव फाटा (काशीळ पाली रोड, कराड) परिसरातील कुटुंबासोबत जेवण्यासाठी उत्तम ठिकाण.'
              : 'Conveniently located on Kashil Pali Road near Kashil, Pali, and Shirgaon Fata, Karad — ideal for families and travellers.'}
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="reveal lg:col-span-5">
            <div className="rounded-2xl border border-forest/10 bg-cream-dark/60 p-6 dark:border-cream/10 dark:bg-forest sm:p-7">
              <div className="divide-y divide-forest/10 dark:divide-cream/10">
                <div className="flex gap-3.5 pb-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terra dark:text-terra-light" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-forest dark:text-cream">
                      {lang === 'mr' ? 'पत्ता' : 'Address'}
                    </h3>
                    <a
                      href={mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm leading-relaxed text-forest/75 underline decoration-olive/40 underline-offset-4 transition-colors hover:text-terra dark:text-cream/75"
                    >
                      {lang === 'mr' ? site.addressMr : site.address}
                    </a>
                  </div>
                </div>

                <div className="flex gap-3.5 py-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-terra dark:text-terra-light" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-forest dark:text-cream">
                      {lang === 'mr' ? 'संपर्क' : 'Phone'}
                    </h3>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium text-forest/80 dark:text-cream/80">
                      <a href={`tel:${site.phone}`} className="transition-colors hover:text-terra">
                        9850104188
                      </a>
                      <span>/</span>
                      <a href={`tel:${site.secondaryPhone}`} className="transition-colors hover:text-terra">
                        9145104188
                      </a>
                    </div>
                    <p className="mt-1 text-xs text-forest/60 dark:text-cream/60">
                      {bi(site.proprietor, lang)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 pt-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-terra dark:text-terra-light" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-forest dark:text-cream">
                      {lang === 'mr' ? 'वेळ' : 'Opening Hours'}
                    </h3>
                    <div className="mt-1 space-y-0.5">
                      {site.hours.map((h) => (
                        <p key={h.days.en} className="text-sm text-forest/75 dark:text-cream/75">
                          {bi(h.days, lang)}: {bi(h.time, lang)}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-light dark:bg-terra dark:hover:bg-terra-dark"
                >
                  <Navigation className="h-4 w-4" />
                  {lang === 'mr' ? 'नकाशावर रस्ता पहा' : 'Get Directions'}
                </a>
                <WhatsAppButton lang={lang} showLabel className="flex-1 justify-center text-sm" />
              </div>
            </div>
          </div>

          <div className="reveal overflow-hidden rounded-2xl border border-forest/10 dark:border-cream/10 lg:col-span-7">
            <iframe
              title="Hotel Jivhala – Google Maps"
              src={mapEmbedUrl}
              className="h-72 w-full sm:h-96 lg:h-full lg:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
