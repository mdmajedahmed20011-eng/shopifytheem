class CartDrawer extends HTMLElement {
  constructor() {
    super();
    this.drawer = document.getElementById('AjaxCartDrawer');
    this.bindEvents();
  }

  bindEvents() {
    const cartIcons = document.querySelectorAll('a[href="/cart"]');
    cartIcons.forEach(icon => {
      icon.addEventListener('click', (e) => {
        e.preventDefault();
        this.open();
      });
    });

    const closeBtn = this.drawer.querySelector('.cart-drawer__close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }
  }

  open() {
    this.drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}
customElements.define('cart-drawer', CartDrawer);
