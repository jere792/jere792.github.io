import { dict, type Lang } from './dict';

function normalize(lang: string | null): Lang {
  return lang === 'en' ? 'en' : 'es';
}

function apply(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const value = key ? dict[lang][key] : undefined;
    if (value != null) el.textContent = value;
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    const value = key ? dict[lang][key] : undefined;
    if (value != null) el.innerHTML = value;
  });

  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

function init() {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem('sg-lang');
  } catch {
    /* storage unavailable */
  }

  const lang = normalize(stored);
  apply(lang);

  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = normalize(btn.dataset.langBtn ?? null);
      try {
        localStorage.setItem('sg-lang', next);
      } catch {
        /* storage unavailable */
      }
      apply(next);
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
