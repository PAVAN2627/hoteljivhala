import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { navLinks, site, waLink, bi } from '@/data/content';
import { useApp } from '@/context/AppContext';
import { useHashRoute } from '@/hooks/useHashRoute';
import { LangToggle, ThemeToggle } from './Toggles';

export function Navbar() {
  const { lang } = useApp();
  const { page } = useHashRoute();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [page]);

  const isActive = (href: string) => {
    if (href === '/') return page === 'home';
    return href === `/${page}`;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur-md transition-shadow duration-300 dark:border-cream/10 dark:bg-forest-dark/95 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
          <a href="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="flex h-10 items-center rounded-xl bg-white px-2 py-1 shadow-sm ring-1 ring-forest/10 sm:h-11 sm:px-2.5">
              <img
                src="/images/logo-nav.png"
                alt="हॉटेल जिव्हाळा"
                width={160}
                height={76}
                className="h-8 w-auto object-contain sm:h-9"
              />
            </span>
            <span className="hidden text-xs font-medium text-olive dark:text-cream/75 xl:block">
              {bi(site.tagline, lang)}
            </span>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-terra ${
                  isActive(link.href)
                    ? 'text-terra underline decoration-terra/50 decoration-2 underline-offset-8'
                    : 'text-forest/80 dark:text-cream/80'
                }`}
              >
                {bi(link.label, lang)}
              </a>
            ))}
            <div className="flex items-center gap-2 border-l border-current/15 pl-4">
              <LangToggle />
              <ThemeToggle />
            </div>
            <a
              href={waLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-terra px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-terra-dark"
            >
              {lang === 'mr' ? 'संपर्क / बुकिंग' : 'Book / Enquire'}
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <LangToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest transition-colors dark:bg-cream/15 dark:text-cream"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer rendered outside <header> so fixed inset-0 spans full viewport */}
      <div
        className={`fixed inset-0 z-40 bg-forest-dark/95 pt-20 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-24 pt-4">
          <div className="flex flex-col">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${i * 35}ms` : '0ms' }}
                className={`border-b border-cream/10 py-3.5 font-display text-xl font-medium transition-all duration-300 hover:text-terra-light ${
                  isActive(link.href) ? 'text-brass-light' : 'text-cream'
                } ${open ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}
              >
                {bi(link.label, lang)}
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={waLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-terra px-6 py-3.5 text-center font-semibold text-white"
            >
              {lang === 'mr' ? 'WhatsApp वर विचारपूस करा' : 'WhatsApp Enquiry'}
            </a>
            <a
              href={`tel:${site.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-6 py-3.5 font-semibold text-cream"
            >
              <Phone className="h-4 w-4" /> 9850104188
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
