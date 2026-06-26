(function () {
  let overlay = null;

  function buildOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.tabIndex = -1;

    const img = document.createElement('img');
    img.className = 'lightbox-image';
    overlay.appendChild(img);

    const prevBtn = document.createElement('button');
    prevBtn.className = 'lightbox-nav lightbox-nav-left';
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', 'Previous image');
    prevBtn.innerHTML = '‹';
    overlay.appendChild(prevBtn);

    const nextBtn = document.createElement('button');
    nextBtn.className = 'lightbox-nav lightbox-nav-right';
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', 'Next image');
    nextBtn.innerHTML = '›';
    overlay.appendChild(nextBtn);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = '✕';
    overlay.appendChild(closeBtn);

    const counter = document.createElement('div');
    counter.className = 'lightbox-counter';
    overlay.appendChild(counter);

    closeBtn.addEventListener('click', hideOverlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) hideOverlay();
    });

    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showPrev();
    });
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showNext();
    });

    let touchStartX = 0;
    let touchEndX = 0;
    overlay.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; });
    overlay.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const dx = touchEndX - touchStartX;
      if (Math.abs(dx) > 50) {
        if (dx > 0) showPrev(); else showNext();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!overlay || overlay.style.display !== 'flex') return;
      if (e.key === 'Escape') hideOverlay();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    });

    document.body.appendChild(overlay);
    return overlay;
  }

  function updateOverlayImage(index) {
    if (!overlay || !overlay.gallery) return;
    overlay.currentIndex = (index + overlay.gallery.length) % overlay.gallery.length;
    const img = overlay.querySelector('.lightbox-image');
    const item = overlay.gallery[overlay.currentIndex];
    img.src = item.src;
    img.alt = item.alt || '';
    const counter = overlay.querySelector('.lightbox-counter');
    if (counter) counter.textContent = `${overlay.currentIndex + 1} / ${overlay.gallery.length}`;
    img.onerror = () => {
      img.src = 'assets/images/placeholder.svg';
      img.alt = 'Image not available';
    };
  }

  function showPrev() {
    if (!overlay || !overlay.gallery) return;
    updateOverlayImage(overlay.currentIndex - 1);
  }

  function showNext() {
    if (!overlay || !overlay.gallery) return;
    updateOverlayImage(overlay.currentIndex + 1);
  }

  function showLightbox(src, alt, gallery, index) {
    if (!overlay) buildOverlay();
    if (Array.isArray(gallery) && gallery.length > 0) {
      overlay.gallery = gallery.map((it) => ({ src: it.src, alt: it.alt }));
      updateOverlayImage(typeof index === 'number' ? index : 0);
    } else {
      overlay.gallery = [{ src, alt }];
      updateOverlayImage(0);
    }
    overlay.style.display = 'flex';
    overlay.focus();
  }

  function hideOverlay() {
    if (!overlay) return;
    overlay.style.display = 'none';
    const img = overlay.querySelector('.lightbox-image');
    if (img) img.src = '';
  }

  window.Portfolio = window.Portfolio || {};
  window.Portfolio.showLightbox = showLightbox;
})();
