window.Portfolio = window.Portfolio || {};

(function (ns) {
  const elements = {
    nav: document.querySelector('header nav'),
    languageSelect: document.querySelector('#language-select'),
    aboutTitle: document.querySelector('#about h2'),
    aboutText: document.querySelector('#about-text'),
    projectsTitle: document.querySelector('#projects h2'),
    projectGrid: document.querySelector('#project-grid'),
    contactTitle: document.querySelector('#contact h2'),
    contactText: document.querySelector('#contact-text'),
    footerText: document.querySelector('#footer-text'),
    languageLabel: document.querySelector('#language-label'),
    pageMessage: document.querySelector('#page-message'),
  };

  const showPageMessage = (message) => {
    if (!elements.pageMessage) return;

    elements.pageMessage.textContent = message;
    elements.pageMessage.classList.add('show');
  };

  const init = () => {
    const availableLanguages = Object.keys(ns.i18n.translations);
    const language = ns.i18n.getInitialLanguage(availableLanguages);
    const locale = ns.i18n.getLocale(language);

    if (!locale) {
      showPageMessage('Could not load translations.');
      return;
    }

    elements.languageSelect.value = language;
    ns.render.applyLocale(locale, elements);
    ns.i18n.saveLanguage(language);

    elements.languageSelect.addEventListener('change', ({ target }) => {
      const selectedLocale = ns.i18n.getLocale(target.value);
      if (!selectedLocale) return;

      ns.render.applyLocale(selectedLocale, elements);
      ns.i18n.saveLanguage(target.value);
    });
  };

  const run = () => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  };

  ns.app = { init, run };
  run();
})(window.Portfolio);
