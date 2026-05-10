document.documentElement.className = document.documentElement.className.replace('no-js', 'js');

// Lenis Smooth Scroll
if (typeof Lenis !== 'undefined') {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// Mobile Menu Toggle
class MenuDrawer extends HTMLElement {
  constructor() {
    super();
    this.bindEvents();
  }
  bindEvents() {
    // Add logic for mobile menu
  }
}
customElements.define('menu-drawer', MenuDrawer);
