import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { bi, mapDirectionsUrl, navLinks, site } from '@/data/content';
import { useApp } from '@/context/AppContext';

export function Footer() {
  const { lang } = useApp();
  return (
    <footer className="bg-forest-dark pb-20 text-cream sm:pb-0">
      {/* Brand message strip */}
      <div className="border-b border-cream/10 bg-forest">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 lg:px-8">
          <p className="reveal font-display text-lg font-semibold text-cream sm:text-2xl">
            {bi(site.brandMessage, lang)}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 items-center rounded-xl bg-white px-2.5 py-1">
                <img src="/images/logo.png" alt="हॉटेल जिव्हाळा" className="h-10 w-auto object-contain" />
              </span>
              <div>
                <p className="font-display text-lg font-bold">{site.name}</p>
                <p className="text-sm text-cream/70">हॉटेल जिव्हाळा</p>
              </div>
            </div>
            <p className="mt-4 font-display text-base italic text-brass-light">{bi(site.tagline, lang)}</p>
            <p className="mt-1 text-xs font-medium text-cream/80">{bi(site.proprietor, lang)}</p>
            <p className="mt-2 text-sm leading-relaxed text-cream/65">
              {lang === 'mr'
                ? 'कुटुंबासोबत निवांत जेवणासाठी निसर्गाच्या सान्निध्यातील अस्सल चुलीवरचं फॅमिली रेस्टॉरंट.'
                : 'An authentic wood-fired chulha family restaurant serving homestyle food amidst nature.'}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-terra hover:bg-terra"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-terra hover:bg-terra"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-base font-semibold text-cream">
              {lang === 'mr' ? 'पृष्ठे' : 'Explore'}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 transition-colors hover:text-brass-light"
                  >
                    {bi(link.label, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-base font-semibold text-cream">
              {lang === 'mr' ? 'संपर्क' : 'Contact'}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brass-light"
                >
                  {lang === 'mr' ? site.addressMr : site.address}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                <div className="flex flex-wrap gap-x-2">
                  <a href={`tel:${site.phone}`} className="transition-colors hover:text-brass-light">
                    9850104188
                  </a>
                  <span>/</span>
                  <a href={`tel:${site.secondaryPhone}`} className="transition-colors hover:text-brass-light">
                    9145104188
                  </a>
                </div>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                <span>
                  {site.hours.map((h) => (
                    <span key={h.days.en} className="block">
                      {bi(h.days, lang)}: {bi(h.time, lang)}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-cream/10 pt-6 text-center sm:flex-row">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} {site.name} · हॉटेल जिव्हाळा.{' '}
            {lang === 'mr' ? 'सर्व हक्क राखीव.' : 'All rights reserved.'}
          </p>
          <p className="text-xs text-cream/60">
            Made by{' '}
            <a
              href="https://hackmates.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brass-light underline decoration-brass-light/40 underline-offset-4 transition-colors hover:text-cream"
            >
              HackMates
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
