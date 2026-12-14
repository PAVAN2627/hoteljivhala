import { MessageCircle, Phone, MapPin, Utensils, Home } from 'lucide-react';
import { mapDirectionsUrl, site, waLink, type Lang } from '@/data/content';
import { useApp } from '@/context/AppContext';

type Props = {
  lang?: Lang;
  message?: string;
  className?: string;
  showLabel?: boolean;
};

export function WhatsAppButton({ lang = 'mr', message, className = '', showLabel = false }: Props) {
  return (
    <a
      href={waLink(lang, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Enquiry"
      className={`inline-flex items-center gap-2 rounded-full bg-[#1E8E49] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#18763C] ${className}`}
    >
      <MessageCircle className="h-4 w-4" />
      {showLabel && <span>{lang === 'mr' ? 'WhatsApp विचारपूस' : 'WhatsApp Enquiry'}</span>}
    </a>
  );
}

/**
 * Desktop: clean understated floating WhatsApp pill (no annoying ping animation).
 * Mobile: native-feeling sticky bottom quick-action bar (Call, Menu, Directions, WhatsApp).
 */
export function FloatingWhatsApp() {
  const { lang } = useApp();
  return (
    <>
      <a
        href={waLink(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#1E8E49] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#18763C] sm:flex"
      >
        <MessageCircle className="h-5 w-5" />
        <span>{lang === 'mr' ? 'WhatsApp संपर्क' : 'WhatsApp'}</span>
      </a>

      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-forest/15 bg-cream/95 backdrop-blur-md dark:border-cream/15 dark:bg-forest-dark/95 sm:hidden"
      >
        <a
          href="#/"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-forest dark:text-cream"
        >
          <Home className="h-4 w-4 text-terra" />
          <span>{lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'}</span>
        </a>
        <a
          href={`tel:${site.phone}`}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-forest dark:text-cream"
        >
          <Phone className="h-4 w-4 text-terra" />
          <span>{lang === 'mr' ? 'कॉल' : 'Call'}</span>
        </a>
        <a
          href="#/menu"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-forest dark:text-cream"
        >
          <Utensils className="h-4 w-4 text-terra" />
          <span>{lang === 'mr' ? 'मेनू' : 'Menu'}</span>
        </a>
        <a
          href={mapDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-forest dark:text-cream"
        >
          <MapPin className="h-4 w-4 text-terra" />
          <span>{lang === 'mr' ? 'रस्ता' : 'Map'}</span>
        </a>
        <a
          href={waLink(lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-[#1E8E49] py-2.5 text-[11px] font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </nav>
    </>
  );
}
