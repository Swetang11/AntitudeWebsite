import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handleChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}

export function useIsMobile() { return useMediaQuery('(max-width: 768px)'); }
export function useIsTablet() { return useMediaQuery('(max-width: 1024px)'); }
export function useIsDesktop() { return useMediaQuery('(min-width: 1024px)'); }
