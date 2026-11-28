/* =====================================================
   PORTFOLIO
   SEO / GEO — AUTOMATISATION & IA
===================================================== */

(() => {
  'use strict';

  const header = document.querySelector('[data-header]');
  const burger = document.querySelector('[data-burger]');
  const mobileNav = document.querySelector('[data-mobile-nav]');

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* HEADER */

  function updateHeader() {
    header?.classList.toggle(
      'is-scrolled',
      window.scrollY > 24
    );
  }

  updateHeader();

  window.addEventListener('scroll', updateHeader, {
    passive: true
  });

  /* MENU MOBILE */

  function setMobileMenu(open) {
    if (!burger || !mobileNav) return;

    burger.setAttribute('aria-expanded', String(open));

    burger.setAttribute(
      'aria-label',
      open ? 'Fermer le menu' : 'Ouvrir le menu'
    );

    mobileNav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }

  burger?.addEventListener('click', () => {
    setMobileMenu(
      burger.getAttribute('aria-expanded') !== 'true'
    );
  });

  mobileNav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      setMobileMenu(false);
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 980) {
      setMobileMenu(false);
    }
  }, { passive: true });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const wasOpen =
        burger?.getAttribute('aria-expanded') === 'true';

      setMobileMenu(false);

      if (wasOpen) burger?.focus();
    }
  });

  /* ANIMATION DES VISUELS */

  const images = document.querySelectorAll(
    '.workflow-shot img, ' +
    '.automation-card__visual img, ' +
    '.project-showcase__media img'
  );

  images.forEach((image, index) => {
    image.dataset.motionImage =
      index % 2 === 0 ? 'left' : 'right';
  });

  /* APPARITION AU SCROLL */

  const revealItems = document.querySelectorAll(
    '.reveal, [data-motion-image]'
  );

  if (reducedMotion || !('IntersectionObserver' in window)) {

    revealItems.forEach(item => {
      item.classList.add('is-visible');
    });

  } else {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const element = entry.target;

          const delay = Math.min(
            240,
            Math.max(0, Number(element.dataset.delay) || 0)
          );

          element.style.transitionDelay = `${delay}ms`;

          element.classList.add('is-visible');

          observer.unobserve(element);
        });

      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px'
      }
    );

    document.documentElement.classList.add('js-ready');

    revealItems.forEach(item => {
      revealObserver.observe(item);
    });

  }

  /* COMPTEURS SEO */

  const counters = document.querySelectorAll('[data-counter]');

  function animateCounter(element) {

    const target = Number(element.dataset.counter);

    if (
      !Number.isFinite(target) ||
      element.dataset.animated === 'true'
    ) return;

    element.dataset.animated = 'true';

    const duration = 1100;
    const start = performance.now();

    function update(now) {

      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      element.textContent = Math.round(target * eased);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  if (
    counters.length &&
    !reducedMotion &&
    'IntersectionObserver' in window
  ) {

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          animateCounter(entry.target);
          observer.unobserve(entry.target);

        });

      },
      { threshold: 0.4 }
    );

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });

  }

  /* ANNÉE DU FOOTER */

  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

})();
