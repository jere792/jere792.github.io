import { useEffect, useState } from 'react';
import { getLang, type Lang } from './dict';

export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>(() => getLang());

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<Lang>).detail;
      if (detail === 'en' || detail === 'es') setLang(detail);
    };
    window.addEventListener('langchange', handler);
    return () => window.removeEventListener('langchange', handler);
  }, []);

  return lang;
}
