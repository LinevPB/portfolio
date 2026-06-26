window.Portfolio = window.Portfolio || {};

(function (ns) {
  const renderNav = (labels, navContainer) => {
    if (!navContainer) return;
    navContainer.innerHTML = '';

    const anchors = ['#about', '#projects', '#contact'];
    labels.forEach((label, index) => {
      const anchor = ns.dom.createElement('a', { href: anchors[index], text: label });
      navContainer.appendChild(anchor);
    });
  };

  const renderProjects = (projects, projectGrid) => {
    if (!projectGrid) return;
    projectGrid.innerHTML = '';

    const fragment = document.createDocumentFragment();
    projects.forEach((project) => fragment.appendChild(ns.dom.createProjectCard(project)));
    projectGrid.appendChild(fragment);
  };

  const bindProjectAccordion = (projectGrid) => {
    if (!projectGrid || projectGrid._accordionBound) return;

    projectGrid.addEventListener('click', (event) => {
      const summary = event.target.closest('summary');
      if (!summary) return;

      const details = summary.closest('details.project-card');
      if (!details) return;
      if (details.open) return;

      projectGrid.querySelectorAll('details.project-card').forEach((card) => {
        if (card !== details) {
          card.open = false;
        }
      });
    });

    projectGrid._accordionBound = true;
  };

  const updateLanguageOptions = (languageSelect, locale) => {
    if (!languageSelect || !locale) return;

    Array.from(languageSelect.options).forEach((option) => {
      option.textContent = locale.languageOptions?.[option.value] ?? option.value.toUpperCase();
    });
  };

  const applyLocale = (locale, elements) => {
    if (!locale || !elements) return;

    document.documentElement.lang = locale.lang;
    elements.languageLabel.textContent = locale.languageLabel;
    elements.aboutTitle.textContent = locale.aboutTitle;
    elements.aboutText.innerHTML = locale.aboutText;
    elements.projectsTitle.textContent = locale.projectsTitle;
    elements.contactTitle.textContent = locale.contactTitle;
    elements.contactText.innerHTML = locale.contactText;
    elements.footerText.textContent = locale.footerText;

    updateLanguageOptions(elements.languageSelect, locale);
    renderNav(locale.nav, elements.nav);
    renderProjects(locale.projects, elements.projectGrid);
    bindProjectAccordion(elements.projectGrid);
  };

  ns.render = {
    renderNav,
    renderProjects,
    updateLanguageOptions,
    applyLocale,
  };
})(window.Portfolio);
