const menuButton = document.querySelector('.menu-toggle');
const menuNavigation = document.querySelector('#main-navigation');
const siteHeader = document.querySelector('.site-header');
const mobileMenu = window.matchMedia('(max-width: 700px)');

function setMenuOpen(open) {
  if (open) menuNavigation.style.setProperty('--menu-height', `${menuNavigation.scrollHeight}px`);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  menuNavigation.inert = mobileMenu.matches && !open;
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!siteHeader.contains(event.target) && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
  }
});

mobileMenu.addEventListener('change', () => {
  setMenuOpen(false);
});

setMenuOpen(false);
menuButton.hidden = false;
