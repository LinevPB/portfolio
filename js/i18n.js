window.Portfolio = window.Portfolio || {};

(function (ns) {
  const STORAGE_KEY = 'portfolioLanguage';
  const translations = window.TRANSLATIONS || {};

  const getInitialLanguage = (availableLanguages) => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && availableLanguages.includes(saved)) return saved;

    const browserLang = navigator.language?.split('-')[0];
    if (availableLanguages.includes(browserLang)) return browserLang;

    return 'en';
  };

  const saveLanguage = (code) => localStorage.setItem(STORAGE_KEY, code);

  const getLocale = (code) => translations[code] || translations.en || null;

  ns.i18n = {
    translations,
    getInitialLanguage,
    saveLanguage,
    getLocale,
  };
})(window.Portfolio);
