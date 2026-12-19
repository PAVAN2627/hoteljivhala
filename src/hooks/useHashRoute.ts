import { useEffect, useState } from 'react';

export type Page = 'home' | 'about' | 'menu' | 'facilities' | 'gallery' | 'reviews' | 'contact';

function parseLocation(): Page {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  const target = path !== '/' ? path : hash;

  if (target.startsWith('/about')) return 'about';
  if (target.startsWith('/menu')) return 'menu';
  if (target.startsWith('/facilities')) return 'facilities';
  if (target.startsWith('/gallery')) return 'gallery';
  if (target.startsWith('/contact')) return 'contact';
  return 'home';
}

export function navigateTo(href: string) {
  if (window.location.pathname !== href) {
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}

export function useHashRoute() {
  const [page, setPage] = useState<Page>(parseLocation);

  useEffect(() => {
    const onRouteChange = () => setPage(parseLocation());
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);

    // Intercept internal clean-URL link clicks for instant SPA navigation
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      e.preventDefault();
      navigateTo(href);
    };

    document.addEventListener('click', onDocClick);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
      document.removeEventListener('click', onDocClick);
    };
  }, []);

  return { page };
}
