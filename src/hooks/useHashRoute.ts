import { useEffect, useState } from 'react';

export type Page = 'home' | 'about' | 'menu' | 'facilities' | 'gallery' | 'reviews' | 'contact';

function parseHash(): Page {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('/about')) return 'about';
  if (hash.startsWith('/menu')) return 'menu';
  if (hash.startsWith('/facilities')) return 'facilities';
  if (hash.startsWith('/gallery')) return 'gallery';
  if (hash.startsWith('/reviews')) return 'reviews';
  if (hash.startsWith('/contact')) return 'contact';
  return 'home';
}

export function useHashRoute() {
  const [page, setPage] = useState<Page>(parseHash);

  useEffect(() => {
    const onHash = () => setPage(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return { page };
}
