/**
 * GOD-TIER ANIMATIONS ENGINE — v4.0
 * Inertia Scroll Skew · Magnetic Buttons · GSAP Parallax · Page Transitions
 */

(function () {
  'use strict';

  // ── Wait for GSAP & Lenis to be available ──────────────────────────────
  function waitForLibs(cb, retries = 30) {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      return cb();
    }
    if (retries <= 0) return;
    setTimeout(() => waitForLibs(cb, retries - 1), 100);
  }

  document.addEventListener('DOMContentLoaded', () => {
    waitForLibs(initAll);
  });

  // ── 0. Page Transition Overlay ─────────────────────────────────────────
  function initPageTransitions() {
    const overlay = document.querySelector('.page-transition');
    if (!overlay) return;

    // Fade IN (page arriving)
    gsap.to(overlay, { opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 });

    // Fade OUT when leaving
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('javascript') || link.target === '_blank') return;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        gsap.to(overlay, {
          opacity: 1, duration: 0.5, ease: 'power2.in',
          onComplete: () => { window.location.href = href; }
        });
      });
    });
  }

  // ── 1. Lenis Smooth Scroll + Scroll-Skew Effect ────────────────────────
  let lenis;

  function initLenis() {
    if (typeof Lenis === 'undefined') return;

    lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothTouch: false,
    });

    // Tick Lenis with GSAP's RAF
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Scroll-Skew Effect on images (Inertia feel)
    let currentY = 0, velocity = 0;
    const skewTargets = document.querySelectorAll('.img-wrap img, .img-wrap video');

    lenis.on('scroll', ({ velocity: vel }) => {
      velocity = vel;
    });

    function skewLoop() {
      currentY += (velocity - currentY) * 0.08;
      const clampedSkew = Math.min(Math.max(currentY * 1.5, -4), 4);
      skewTargets.forEach(el => {
        el.style.transform = `skewY(${clampedSkew}deg) scale(1.06)`;
      });
      requestAnimationFrame(skewLoop);
    }
    skewLoop();
  }

  // ── 2. GSAP ScrollTrigger Animations ──────────────────────────────────
  function initScrollAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax on hero media
    gsap.utils.toArray('[data-parallax]').forEach(el => {
      const img = el.querySelector('img, video');
      if (!img) return;
      gsap.to(img, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    });

    // Batch reveals — stagger grid items
    ScrollTrigger.batch('.gsap-reveal-up', {
      onEnter: batch => gsap.to(batch, {
        opacity: 1, y: 0, duration: 1.2, stagger: 0.12,
        ease: 'expo.out',
      }),
      start: 'top 92%',
    });
    // Set initial state
    gsap.set('.gsap-reveal-up', { opacity: 0, y: 60 });

    // Text reveal
    gsap.utils.toArray('.gsap-reveal-text').forEach(el => {
      gsap.from(el, {
        y: '100%', opacity: 0, duration: 1.6,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el, start: 'top 88%',
        },
      });
    });

    // Fade in
    gsap.utils.toArray('.gsap-fade').forEach(el => {
      gsap.from(el, {
        opacity: 0, duration: 1.2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
      });
    });

    // Hero cinematic glass-fade on scroll
    const heroCurtain = document.querySelector('.hero-cinematic__glass');
    if (heroCurtain) {
      gsap.to(heroCurtain, {
        opacity: 1,
        scrollTrigger: {
          trigger: '.hero-cinematic',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Marquee (infinite scroll text) speed boost on scroll
    const marqueeTrack = document.querySelector('.marquee__track');
    if (marqueeTrack) {
      lenis && lenis.on('scroll', ({ velocity }) => {
        const speed = 1 + Math.abs(velocity) * 0.3;
        marqueeTrack.style.animationDuration = `${Math.max(10, 30 / speed)}s`;
      });
    }
  }

  // ── 3. Magnetic Cursor ─────────────────────────────────────────────────
  function initMagneticCursor() {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let isHovering = false;

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      gsap.to(dot, { x: mx, y: my, duration: 0.1, ease: 'none' });
    });

    function followRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      gsap.set(ring, { x: rx, y: ry });
      requestAnimationFrame(followRing);
    }
    followRing();

    // Hover states
    const interactables = document.querySelectorAll('a, button, input, select, .swatch-item, summary, label');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        isHovering = true;
        gsap.to(dot, { scale: 0, duration: 0.3 });
        gsap.to(ring, { scale: 2.5, opacity: 0.6, duration: 0.4, ease: 'expo.out' });
      });
      el.addEventListener('mouseleave', () => {
        isHovering = false;
        gsap.to(dot, { scale: 1, duration: 0.3 });
        gsap.to(ring, { scale: 1, opacity: 1, duration: 0.4, ease: 'expo.out' });
      });
    });
  }

  // ── 4. Magnetic Buttons ────────────────────────────────────────────────
  function initMagneticButtons() {
    const magnetics = document.querySelectorAll('.btn-magnetic');
    magnetics.forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.25;
        const dy = (e.clientY - cy) * 0.25;
        gsap.to(btn, { x: dx, y: dy, duration: 0.5, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
      });
    });
  }

  // ── 5. Hover: Directional Image Slide ─────────────────────────────────
  function initDirectionalHover() {
    const cards = document.querySelectorAll('.product-card[data-secondary-img]');
    cards.forEach(card => {
      const secondarySrc = card.getAttribute('data-secondary-img');
      if (!secondarySrc) return;
      const img = card.querySelector('.img-wrap img');
      if (!img) return;
      const primarySrc = img.src;
      let lastDirection = 'top';

      card.addEventListener('mouseenter', e => {
        const rect = card.getBoundingClientRect();
        const relY = e.clientY - rect.top;
        lastDirection = relY < rect.height / 2 ? 'top' : 'bottom';
        const fromY = lastDirection === 'top' ? '-101%' : '101%';
        // Swap image with directional slide
        gsap.fromTo(img, { y: fromY }, {
          y: '0%', duration: 0.7, ease: 'expo.out',
          onStart: () => { img.src = secondarySrc; },
        });
      });

      card.addEventListener('mouseleave', e => {
        const rect = card.getBoundingClientRect();
        const relY = e.clientY - rect.top;
        const toY = relY < rect.height / 2 ? '-101%' : '101%';
        gsap.to(img, {
          y: toY, duration: 0.6, ease: 'expo.in',
          onComplete: () => { img.src = primarySrc; img.style.transform = ''; },
        });
      });
    });
  }

  // ── 6. Quantity Selectors (Global) ─────────────────────────────────────
  function initQtySelectors() {
    document.querySelectorAll('.qty-selector').forEach(wrap => {
      const input = wrap.querySelector('.qty-input');
      wrap.querySelector('.qty-minus')?.addEventListener('click', () => {
        const v = parseInt(input.value || 1);
        if (v > 1) input.value = v - 1;
      });
      wrap.querySelector('.qty-plus')?.addEventListener('click', () => {
        const v = parseInt(input.value || 1);
        input.value = v + 1;
      });
    });
  }

  // ── INIT ALL ───────────────────────────────────────────────────────────
  function initAll() {
    initPageTransitions();
    initLenis();
    initScrollAnimations();
    initMagneticCursor();
    initMagneticButtons();
    initDirectionalHover();
    initQtySelectors();
  }

})();
