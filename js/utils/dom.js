window.Portfolio = window.Portfolio || {};

(function (ns) {
  const createElement = (tag, { className, href, target, rel, text, html, attrs } = {}) => {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (href) element.href = href;
    if (target) element.target = target;
    if (rel) element.rel = rel;
    if (text) element.textContent = text;
    if (html) element.innerHTML = html;
    if (attrs) Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));

    return element;
  };

  const appendChildren = (parent, ...children) => {
    children.flat().forEach((child) => {
      if (child) parent.appendChild(child);
    });
  };

  const createLinkList = (links) => {
    if (!Array.isArray(links) || links.length === 0) return null;

    const container = createElement('div', { className: 'project-links' });

    links.forEach(({ text, url }) => {
      const link = createElement('a', {
        className: 'github-link',
        href: url,
        target: '_blank',
        rel: 'noopener noreferrer',
        text,
      });

      container.appendChild(link);
    });

    return container;
  };

  const createBadgeList = (badges) => {
    if (!Array.isArray(badges) || badges.length === 0) return null;

    const wrapper = createElement('div', { className: 'project-badges' });
    badges.forEach((badgeText) => wrapper.appendChild(createElement('span', { text: badgeText })));
    return wrapper;
  };

  const createBulletList = (bullets) => {
    if (!Array.isArray(bullets) || bullets.length === 0) return null;

    const list = createElement('ul');
    bullets.forEach((itemText) => list.appendChild(createElement('li', { text: itemText })));
    return list;
  };

  const createSlideshow = (gallery, title) => {
    if (!Array.isArray(gallery) || gallery.length === 0) return null;

    const slideshow = createElement('div', { className: 'project-slideshow' });
    const slide = createElement('div', { className: 'project-slide' });
    const image = createElement('img', {
      className: 'project-card-image',
      attrs: { src: gallery[0].src, alt: gallery[0].alt || title },
    });
    image.addEventListener('error', () => {
      image.src = 'assets/images/placeholder.svg';
      image.alt = 'Image not available';
    });
    const counter = createElement('span', { className: 'project-slide-counter', text: `1 / ${gallery.length}` });

    slide.appendChild(image);
    slide.appendChild(counter);
    slideshow.appendChild(slide);

    let currentIndex = 0;

    if (gallery.length > 1) {
      const prev = createElement('button', {
        className: 'project-slide-btn project-slide-prev',
        text: '‹',
        attrs: { type: 'button', 'aria-label': 'Previous slide' },
      });
      const next = createElement('button', {
        className: 'project-slide-btn project-slide-next',
        text: '›',
        attrs: { type: 'button', 'aria-label': 'Next slide' },
      });
      const indicators = createElement('div', { className: 'project-slide-indicators' });

      gallery.forEach((item, index) => {
        const dot = createElement('button', {
          className: index === 0 ? 'project-slide-indicator active' : 'project-slide-indicator',
          attrs: { type: 'button', 'aria-label': `Slide ${index + 1}` },
        });
        indicators.appendChild(dot);
      });

      slideshow.appendChild(prev);
      slideshow.appendChild(next);
      slideshow.appendChild(indicators);

      const dots = Array.from(indicators.children);

      const updateSlide = (index) => {
        currentIndex = (index + gallery.length) % gallery.length;
        image.src = gallery[currentIndex].src;
        image.alt = gallery[currentIndex].alt || title;
        counter.textContent = `${currentIndex + 1} / ${gallery.length}`;
        dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === currentIndex));
      };

      prev.addEventListener('click', (event) => {
        event.preventDefault();
        updateSlide(currentIndex - 1);
      });

      next.addEventListener('click', (event) => {
        event.preventDefault();
        updateSlide(currentIndex + 1);
      });

      dots.forEach((dot, dotIndex) => {
        dot.addEventListener('click', (event) => {
          event.preventDefault();
          updateSlide(dotIndex);
        });
      });
    }

    image.addEventListener('click', () => {
      if (window.Portfolio && typeof window.Portfolio.showLightbox === 'function') {
        window.Portfolio.showLightbox(null, null, gallery, currentIndex);
      }
    });

    return slideshow;
  };

  const createProjectCard = ({ pill, title, summary, body, links, badges, bullets, image, gallery }) => {
    const details = createElement('details', { className: 'project-card' });
    const summaryEl = createElement('summary');
    const summaryContent = createElement('div');

    appendChildren(
      summaryContent,
      createElement('p', { className: 'project-pill', text: pill }),
      createElement('h3', { text: title }),
      createElement('p', { text: summary })
    );

    const chevron = createElement('span', { className: 'project-chevron', text: '▸' });
    summaryEl.append(summaryContent, chevron);
    details.appendChild(summaryEl);

    const bodyWrapper = createElement('div', { className: 'project-card-body' });

    if (gallery?.length) {
      bodyWrapper.appendChild(createSlideshow(gallery, title));
    } else if (image?.src) {
      const imgEl = createElement('img', {
        className: 'project-card-image',
        attrs: { src: image.src, alt: image.alt || title },
      });
      imgEl.addEventListener('click', () => {
        if (window.Portfolio && typeof window.Portfolio.showLightbox === 'function') {
          window.Portfolio.showLightbox(null, null, [{ src: image.src, alt: image.alt || title }], 0);
        }
      });
      bodyWrapper.appendChild(imgEl);
    }

    bodyWrapper.appendChild(createElement('p', { text: body }));
    appendChildren(bodyWrapper, createLinkList(links), createBadgeList(badges), createBulletList(bullets));
    details.appendChild(bodyWrapper);

    return details;
  };

  ns.dom = {
    createElement,
    appendChildren,
    createLinkList,
    createBadgeList,
    createBulletList,
    createProjectCard,
  };
})(window.Portfolio);
