/* 
  LUXURY WOMEN'S CLOTHING THEME JS
  Author: Antigravity
*/

document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  initCustomCursor();
  initPageTransitions();
});

function initAnimations() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => {
      gsap.fromTo(el, 
        { y: 50, opacity: 0 }, 
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  } else {
    console.warn("GSAP is not loaded.");
  }
}

function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: "power2.out"
    });
  });

  const interactables = document.querySelectorAll('a, button, input[type="submit"], .thumbnail, .grid-item');
  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}

function initPageTransitions() {
  const transitionLayer = document.querySelector('.page-transition-layer');
  if (!transitionLayer || typeof gsap === 'undefined') return;

  // Initial page load animation
  gsap.to(transitionLayer, {
    y: "-100%",
    duration: 1,
    ease: "power4.inOut"
  });

  // Intercept link clicks for outgoing transition
  document.querySelectorAll('a:not([target="_blank"]):not([href^="#"])').forEach(link => {
    link.addEventListener('click', (e) => {
      const url = link.getAttribute('href');
      if (url && url.indexOf(window.location.origin) !== -1 || url.startsWith('/')) {
        e.preventDefault();
        gsap.to(transitionLayer, {
          y: "0%",
          duration: 0.8,
          ease: "power4.inOut",
          onComplete: () => {
            window.location.href = url;
          }
        });
      }
    });
  });
}
