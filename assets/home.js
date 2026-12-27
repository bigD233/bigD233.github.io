'use strict';

const menu = document.querySelector('.menu');
const nav = document.getElementById('sections');
const masthead = document.querySelector('.masthead');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.hidden = false;
masthead.classList.add('interactive');
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && nav.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
masthead.addEventListener('focusout', event => {
  if (event.relatedTarget && !masthead.contains(event.relatedTarget)) setMenu(false);
});
window.matchMedia('(max-width: 43rem)').addEventListener('change', () => setMenu(false));
