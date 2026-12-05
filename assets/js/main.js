const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-left');
const siteHeader = document.querySelector('.site-header');

const updateHeaderState = () => {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
};

updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

const setMenuOpen = (open) => {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.classList.toggle('active', open);
  document.body.classList.toggle('menu-open', open);
};

toggle?.addEventListener('click', () => {
  setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
});

menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  setMenuOpen(false);
}));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenuOpen(false);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) setMenuOpen(false);
});

// Keep in-page navigation smooth and clear of the fixed header on every page.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href*="#"]');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href || href === '#') return;

  const destination = new URL(link.href, window.location.href);
  const currentPath = `${window.location.origin}${window.location.pathname}`;
  const destinationPath = `${destination.origin}${destination.pathname}`;
  if (destinationPath !== currentPath || !destination.hash) return;

  let target;
  try {
    target = document.querySelector(destination.hash);
  } catch {
    return;
  }

  if (!target) return;
  event.preventDefault();
  setMenuOpen(false);
  target.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start'
  });
  window.history.pushState(null, '', destination.hash);

  if (!target.matches('a, button, input, select, textarea, [tabindex]')) {
    target.setAttribute('tabindex', '-1');
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  }
  target.focus({ preventScroll: true });
});

document.querySelectorAll('[data-home-hero]').forEach(carousel => {
  const slides = [...carousel.querySelectorAll('[data-hero-slide]')];
  const dots = [...carousel.querySelectorAll('[data-hero-dot]')];
  const previous = carousel.querySelector('[data-hero-prev]');
  const next = carousel.querySelector('[data-hero-next]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
  let autoTimer = null;
  let pointerStartX = null;

  const showSlide = requestedIndex => {
    if (slides.length < 2) return;
    activeIndex = (requestedIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const active = index === activeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, index) => {
      const active = index === activeIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', String(active));
    });
  };

  const stopAuto = () => {
    if (autoTimer) window.clearInterval(autoTimer);
    autoTimer = null;
  };

  const startAuto = () => {
    stopAuto();
    if (!reducedMotion && slides.length > 1 && !document.hidden) {
      autoTimer = window.setInterval(() => showSlide(activeIndex + 1), 5600);
    }
  };

  const moveManually = direction => {
    showSlide(activeIndex + direction);
    startAuto();
  };

  previous?.addEventListener('click', () => moveManually(-1));
  next?.addEventListener('click', () => moveManually(1));
  dots.forEach(dot => dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.heroDot));
    startAuto();
  }));

  carousel.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    pointerStartX = event.clientX;
  });
  carousel.addEventListener('pointerup', event => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) > 45) moveManually(distance < 0 ? 1 : -1);
  });
  carousel.addEventListener('pointercancel', () => { pointerStartX = null; });
  carousel.addEventListener('focusin', stopAuto);
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) startAuto();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAuto(); else startAuto();
  });

  showSlide(activeIndex);
  startAuto();
});

document.querySelectorAll('[data-press-carousel]').forEach(carousel => {
  const viewport = carousel.querySelector('[data-press-viewport]');
  const track = carousel.querySelector('[data-press-track]');
  const previous = carousel.querySelector('[data-press-previous]');
  const next = carousel.querySelector('[data-press-next]');
  const status = carousel.querySelector('[data-press-status]');
  const originals = [...carousel.querySelectorAll('[data-press-card]')];

  if (!viewport || !track || originals.length < 2) return;

  originals.forEach((card, index) => {
    card.dataset.pressOriginalIndex = String(index);
    card.setAttribute('aria-posinset', String(index + 1));
    card.setAttribute('aria-setsize', String(originals.length));
  });

  const cloneCard = (card, position) => {
    const clone = card.cloneNode(true);
    clone.dataset.pressClone = position;
    return clone;
  };

  const beforeClones = originals.map(card => cloneCard(card, 'before'));
  const afterClones = originals.map(card => cloneCard(card, 'after'));
  track.prepend(...beforeClones);
  track.append(...afterClones);

  const cards = [...track.querySelectorAll('[data-press-card]')];
  const total = originals.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = total;
  let visibleCount = 5;
  let step = 0;
  let isAnimating = false;
  let queuedMovement = 0;
  let pointerId = null;
  let pointerStartX = 0;
  let pointerDeltaX = 0;
  let didDrag = false;
  let suppressClick = false;
  let touchActive = false;
  let isHovering = false;
  let hasFocus = false;
  let autoTimer = null;
  let resizeTimer;

  const readVisibleCount = () => {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 1050) return 3;
    return 5;
  };

  const updateAccessibility = () => {
    cards.forEach((card, index) => {
      const visible = index >= currentIndex && index < currentIndex + visibleCount;
      card.tabIndex = visible ? 0 : -1;
    });

    if (status) {
      const first = Number(cards[currentIndex]?.dataset.pressOriginalIndex || 0) + 1;
      status.textContent = `Showing publication ${first} of ${total}`;
    }
  };

  const setTrackPosition = (animate, dragOffset = 0) => {
    track.style.transition = animate
      ? `transform ${reducedMotion ? 1 : 520}ms cubic-bezier(.65, 0, .35, 1)`
      : 'none';
    track.style.transform = `translate3d(${(-currentIndex * step) + dragOffset}px, 0, 0)`;
  };

  const normalizeLoopPosition = () => {
    if (currentIndex >= total * 2) currentIndex -= total;
    if (currentIndex < total) currentIndex += total;
    setTrackPosition(false);
    updateAccessibility();
  };

  const move = direction => {
    const amount = direction < 0 ? -1 : 1;
    if (isAnimating) {
      queuedMovement += amount;
      return;
    }

    isAnimating = true;
    currentIndex += amount;
    updateAccessibility();
    setTrackPosition(!reducedMotion);

    if (reducedMotion) {
      isAnimating = false;
      normalizeLoopPosition();
      if (queuedMovement !== 0) {
        const queuedDirection = queuedMovement < 0 ? -1 : 1;
        queuedMovement -= queuedDirection;
        window.requestAnimationFrame(() => move(queuedDirection));
      }
    }
  };

  const stopAuto = () => {
    window.clearTimeout(autoTimer);
    autoTimer = null;
  };

  const canAutoAdvance = () => (
    !reducedMotion
    && !document.hidden
    && !isHovering
    && !hasFocus
    && pointerId === null
    && !touchActive
  );

  const startAuto = () => {
    stopAuto();
    if (!canAutoAdvance()) return;
    autoTimer = window.setTimeout(() => {
      autoTimer = null;
      if (canAutoAdvance()) move(1);
      startAuto();
    }, 4000);
  };

  const moveManually = direction => {
    move(direction);
    startAuto();
  };

  const measure = () => {
    visibleCount = readVisibleCount();
    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
    const cardWidth = (viewport.clientWidth - (gap * (visibleCount - 1))) / visibleCount;
    cards.forEach(card => { card.style.flexBasis = `${cardWidth}px`; });
    step = cardWidth + gap;
    normalizeLoopPosition();
  };

  track.addEventListener('transitionend', event => {
    if (event.propertyName !== 'transform') return;
    isAnimating = false;
    normalizeLoopPosition();

    if (queuedMovement !== 0) {
      const direction = queuedMovement < 0 ? -1 : 1;
      queuedMovement -= direction;
      window.requestAnimationFrame(() => move(direction));
    }
  });

  previous?.addEventListener('click', () => moveManually(-1));
  next?.addEventListener('click', () => moveManually(1));

  carousel.addEventListener('mouseenter', () => {
    isHovering = true;
    stopAuto();
  });
  carousel.addEventListener('mouseleave', () => {
    isHovering = false;
    startAuto();
  });
  carousel.addEventListener('focusin', () => {
    hasFocus = true;
    stopAuto();
  });
  carousel.addEventListener('focusout', () => {
    window.setTimeout(() => {
      hasFocus = carousel.contains(document.activeElement);
      startAuto();
    }, 0);
  });

  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.button !== 0 || isAnimating) return;
    stopAuto();
    pointerId = event.pointerId;
    pointerStartX = event.clientX;
    pointerDeltaX = 0;
    didDrag = false;
    track.style.transition = 'none';
    carousel.classList.add('is-pointer-down');
  });

  viewport.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    if (pointerId !== event.pointerId) return;
    pointerDeltaX = event.clientX - pointerStartX;
    if (Math.abs(pointerDeltaX) > 6 && !didDrag) {
      didDrag = true;
      carousel.classList.add('is-dragging');
      viewport.setPointerCapture?.(event.pointerId);
    }
    if (!didDrag) return;
    event.preventDefault();
    setTrackPosition(false, pointerDeltaX);
  });

  const settleGesture = () => {
    carousel.classList.remove('is-pointer-down');
    carousel.classList.remove('is-dragging');

    if (!didDrag) {
      setTrackPosition(false);
      return;
    }

    suppressClick = true;
    const threshold = Math.min(70, step * .18);
    if (Math.abs(pointerDeltaX) >= threshold) {
      move(pointerDeltaX < 0 ? 1 : -1);
    } else {
      isAnimating = true;
      setTrackPosition(true);
    }

    window.setTimeout(() => { suppressClick = false; }, 400);
  };

  const finishDrag = event => {
    if (event.pointerType === 'touch' || pointerId !== event.pointerId) return;
    if (viewport.hasPointerCapture?.(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    pointerId = null;
    settleGesture();
    startAuto();
  };

  viewport.addEventListener('pointerup', finishDrag);
  viewport.addEventListener('pointercancel', finishDrag);
  viewport.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || isAnimating) return;
    stopAuto();
    touchActive = true;
    pointerStartX = event.touches[0].clientX;
    pointerDeltaX = 0;
    didDrag = false;
    track.style.transition = 'none';
    carousel.classList.add('is-pointer-down');
  }, { passive: true });
  viewport.addEventListener('touchmove', event => {
    if (!touchActive || event.touches.length !== 1) return;
    pointerDeltaX = event.touches[0].clientX - pointerStartX;
    if (Math.abs(pointerDeltaX) > 6 && !didDrag) {
      didDrag = true;
      carousel.classList.add('is-dragging');
    }
    if (!didDrag) return;
    event.preventDefault();
    setTrackPosition(false, pointerDeltaX);
  }, { passive: false });
  viewport.addEventListener('touchend', () => {
    if (!touchActive) return;
    touchActive = false;
    settleGesture();
    startAuto();
  });
  viewport.addEventListener('touchcancel', () => {
    if (!touchActive) return;
    touchActive = false;
    pointerDeltaX = 0;
    didDrag = false;
    settleGesture();
    startAuto();
  });
  carousel.addEventListener('click', event => {
    if (!suppressClick || !event.target.closest('[data-press-card]')) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      isAnimating = false;
      queuedMovement = 0;
      measure();
    }, 120);
  });

  if ('ResizeObserver' in window) {
    let observedWidth = 0;
    const resizeObserver = new ResizeObserver(entries => {
      const nextWidth = Math.round(entries[0]?.contentRect.width || 0);
      if (!nextWidth || nextWidth === observedWidth) return;
      observedWidth = nextWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        isAnimating = false;
        queuedMovement = 0;
        measure();
      }, 40);
    });
    resizeObserver.observe(viewport);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAuto(); else startAuto();
  });

  measure();
  startAuto();
});

document.querySelectorAll('[data-plate-carousel]').forEach(carousel => {
  const slides = JSON.parse(carousel.dataset.slides || '[]');
  const large = carousel.querySelector('.plate-viewport-large');
  const small = carousel.querySelector('.plate-viewport-small');
  const dots = [...carousel.querySelectorAll('[data-plate-dot]')];
  const arrows = [...carousel.querySelectorAll('.plate-arrow')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let animating = false;

  large.querySelector('.plate-current').dataset.slideIndex = '0';
  large.querySelector('.plate-incoming').dataset.slideIndex = '1';
  small.querySelector('.plate-current').dataset.slideIndex = '1';
  small.querySelector('.plate-incoming').dataset.slideIndex = '2';

  const preloadRemainingSlides = () => {
    slides.slice(3).forEach(source => {
      const image = new Image();
      image.src = source;
    });
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(preloadRemainingSlides, { timeout: 1800 });
  } else {
    window.setTimeout(preloadRemainingSlides, 500);
  }

  const updateState = nextIndex => {
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === nextIndex;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-current', String(active));
      const image = dot.querySelector('img');
      if (image) image.src = `assets/images/ui/${active ? 'spectrum-dot-active.svg' : 'spectrum-dot.svg'}`;
    });
    index = nextIndex;
  };

  const setPair = nextIndex => {
    const largeCurrent = large.querySelector('.plate-current');
    const smallCurrent = small.querySelector('.plate-current');
    largeCurrent.src = slides[nextIndex];
    largeCurrent.dataset.slideIndex = String(nextIndex);
    smallCurrent.src = slides[(nextIndex + 1) % slides.length];
    smallCurrent.dataset.slideIndex = String((nextIndex + 1) % slides.length);
    updateState(nextIndex);
  };

  const moveTo = (nextIndex, direction = 1) => {
    if (animating || nextIndex === index || !slides.length) return;
    const normalized = (nextIndex + slides.length) % slides.length;

    if (reducedMotion) {
      setPair(normalized);
      return;
    }

    animating = true;
    arrows.forEach(button => { button.disabled = true; });

    const offset = direction > 0 ? 130 : -130;
    const duration = 720;
    const easing = 'cubic-bezier(.65,0,.35,1)';
    const animations = [];

    [[large, normalized], [small, (normalized + 1) % slides.length]].forEach(([viewport, slideIndex]) => {
      const current = viewport.querySelector('.plate-current');
      const incoming = viewport.querySelector('.plate-incoming');
      incoming.src = slides[slideIndex];
      incoming.dataset.slideIndex = String(slideIndex);
      incoming.style.transform = `translateY(${offset}%)`;
      animations.push(current.animate(
        [{ transform: 'translateY(0)' }, { transform: `translateY(${-offset}%)` }],
        { duration, easing, fill: 'forwards' }
      ));
      animations.push(incoming.animate(
        [{ transform: `translateY(${offset}%)` }, { transform: 'translateY(0)' }],
        { duration, easing, fill: 'forwards' }
      ));
    });

    Promise.all(animations.map(animation => animation.finished)).then(() => {
      [large, small].forEach(viewport => {
        const outgoing = viewport.querySelector('.plate-current');
        const arrived = viewport.querySelector('.plate-incoming');
        outgoing.classList.remove('plate-current');
        outgoing.classList.add('plate-incoming');
        outgoing.style.transform = `translateY(${offset}%)`;
        outgoing.setAttribute('aria-hidden', 'true');
        outgoing.alt = '';
        arrived.classList.remove('plate-incoming');
        arrived.classList.add('plate-current');
        arrived.style.transform = '';
        arrived.removeAttribute('aria-hidden');
        arrived.alt = viewport === large ? 'Spectrum Luxe dinner plate' : 'Spectrum Luxe side plate';
      });
      animations.forEach(animation => animation.cancel());
      updateState(normalized);
      arrows.forEach(button => { button.disabled = false; });
      animating = false;
    });
  };

  carousel.querySelector('[data-plate-next]')?.addEventListener('click', () => moveTo(index + 1, 1));
  carousel.querySelector('[data-plate-prev]')?.addEventListener('click', () => moveTo(index - 1, -1));
  dots.forEach(dot => dot.addEventListener('click', () => {
    const target = Number(dot.dataset.plateDot);
    moveTo(target, target > index ? 1 : -1);
  }));
});

document.querySelectorAll('[data-shop-look]').forEach(section => {
  const hotspots = [...section.querySelectorAll('[data-look-index]')];
  const card = section.querySelector('.look-product');
  const productImage = section.querySelector('[data-look-image]');
  const productName = section.querySelector('[data-look-name]');
  const productPrice = section.querySelector('[data-look-price]');
  const productLink = section.querySelector('[data-look-link]');
  let changeTimer;

  hotspots.forEach(hotspot => {
    const preload = new Image();
    preload.src = hotspot.dataset.image;

    hotspot.addEventListener('click', () => {
      if (hotspot.classList.contains('active')) return;

      hotspots.forEach(item => {
        const active = item === hotspot;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      card.classList.add('is-changing');
      window.clearTimeout(changeTimer);
      changeTimer = window.setTimeout(() => {
        productImage.src = hotspot.dataset.image;
        productImage.alt = hotspot.dataset.name;
        productName.textContent = hotspot.dataset.name;
        productPrice.textContent = hotspot.dataset.price;
        if (productLink && hotspot.dataset.url) productLink.href = hotspot.dataset.url;
        card.classList.remove('is-changing');
      }, 180);
    });
  });
});

document.querySelectorAll('.footer-tableware').forEach(ornaments => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    ornaments.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.18 });

  observer.observe(ornaments);
});

const revealSections = document.querySelectorAll('.intro, .feature-luxe, .feature-showcase, .story-grid, .category-section, .look, .new, .editorial, .reveal-block');

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  revealSections.forEach(section => section.classList.add('is-visible'));
} else {
  revealSections.forEach(section => section.classList.add('reveal-ready'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.06 });

  revealSections.forEach(section => revealObserver.observe(section));
}

const touchProductCards = [...document.querySelectorAll('.product')];

if (touchProductCards.length && window.matchMedia('(hover: none), (pointer: coarse)').matches) {
  const closeProductActions = except => {
    touchProductCards.forEach(card => {
      if (card === except) return;
      card.classList.remove('is-actions-visible');
      card.querySelector('[data-product-actions-toggle]')?.setAttribute('aria-expanded', 'false');
    });
  };

  touchProductCards.forEach(card => {
    const toggle = card.querySelector('[data-product-actions-toggle]');
    if (!toggle) return;

    const openActions = event => {
      if (event.target.closest('.product-action')) return;
      if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
      if (event.type === 'keydown') event.preventDefault();
      const willOpen = !card.classList.contains('is-actions-visible');
      closeProductActions(willOpen ? card : null);
      card.classList.toggle('is-actions-visible', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
    };

    toggle.addEventListener('click', openActions);
    toggle.addEventListener('keydown', openActions);
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.product')) closeProductActions(null);
  });
}

document.querySelectorAll('.pdp-gallery').forEach(gallery => {
  const mainImage = gallery.querySelector('[data-product-main]');
  const thumbnails = [...gallery.querySelectorAll('[data-product-thumb]')];
  const counter = gallery.querySelector('[data-gallery-current]');
  const nextButton = gallery.querySelector('[data-gallery-next]');
  let switchTimer;

  const selectImage = thumbnail => {
      if (!mainImage || thumbnail.classList.contains('active')) return;

      thumbnails.forEach(item => {
        const active = item === thumbnail;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      window.clearTimeout(switchTimer);
      mainImage.classList.add('is-switching');
      switchTimer = window.setTimeout(() => {
        mainImage.src = thumbnail.dataset.productThumb;
        mainImage.alt = thumbnail.dataset.productAlt || mainImage.alt;
        mainImage.style.objectPosition = thumbnail.dataset.productPosition || 'center';
        mainImage.classList.remove('is-switching');
      }, 140);

      if (counter) {
        counter.textContent = String(thumbnails.indexOf(thumbnail) + 1).padStart(2, '0');
      }
  };

  thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => selectImage(thumbnail));
  });

  nextButton?.addEventListener('click', () => {
    const activeIndex = Math.max(0, thumbnails.findIndex(item => item.classList.contains('active')));
    selectImage(thumbnails[(activeIndex + 1) % thumbnails.length]);
  });
});

const pieceLightbox = document.querySelector('[data-piece-lightbox]');

if (pieceLightbox) {
  const lightboxImage = pieceLightbox.querySelector('[data-piece-lightbox-image]');
  const lightboxCaption = pieceLightbox.querySelector('[data-piece-lightbox-caption]');
  const lightboxClose = pieceLightbox.querySelector('[data-piece-lightbox-close]');
  let lightboxTrigger = null;

  const closePieceLightbox = () => {
    if (pieceLightbox.open) pieceLightbox.close();
  };

  document.querySelectorAll('[data-piece-zoom]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      lightboxTrigger = trigger;
      lightboxImage.src = trigger.dataset.pieceZoom;
      lightboxImage.alt = trigger.dataset.pieceLabel || 'Product piece';
      lightboxCaption.textContent = trigger.dataset.pieceLabel || '';
      pieceLightbox.showModal();
      lightboxClose?.focus();
    });
  });

  lightboxClose?.addEventListener('click', closePieceLightbox);
  pieceLightbox.addEventListener('click', event => {
    if (event.target === pieceLightbox) closePieceLightbox();
  });
  pieceLightbox.addEventListener('close', () => {
    lightboxImage.removeAttribute('src');
    lightboxTrigger?.focus();
  });
}
