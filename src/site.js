const header = document.querySelector('.site-header');
const localeLinks = [...document.querySelectorAll('[data-locale]')];
const targets = [...document.querySelectorAll('[data-section]')];
const menu = document.querySelector('.section-menu');
let followScroll = !location.hash;
let focusedSection = null;

function updateLocaleLinks() {
  const headerBottom = header.getBoundingClientRect().bottom;
  const atEnd = window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const requested = targets.find(node => '#' + node.id === location.hash);
  const reached = targets.filter(node => node.getBoundingClientRect().top <= headerBottom + 28).at(-1);
  const visible = focusedSection ?? (!followScroll && requested ? requested : (atEnd ? targets.at(-1) : reached));
  const section = visible ?? targets[0];
  for (const link of localeLinks) {
    link.href = '/' + link.dataset.locale + '/#' + section.id;
  }
}

let pending = false;
function queueUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    updateLocaleLinks();
  });
}

for (const event of ['scroll', 'resize']) {
  window.addEventListener(event, queueUpdate, { passive: true });
}
function followAnchor() {
  focusedSection = null;
  followScroll = !location.hash;
  updateLocaleLinks();
}
window.addEventListener('hashchange', followAnchor);
window.addEventListener('pageshow', followAnchor);
function trackScrolling() {
  focusedSection = null;
  followScroll = true;
  queueUpdate();
}
for (const event of ['wheel', 'touchmove']) {
  window.addEventListener(event, trackScrolling, { passive: true });
}
window.addEventListener('keydown', event => {
  if (['PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key) ||
      (event.key === ' ' && !event.target.closest('summary, a'))) trackScrolling();
});
document.addEventListener('focusin', event => {
  // Tab can scroll to another section without firing a wheel or scroll key event.
  const section = event.target.closest('[data-section]');
  if (section) {
    focusedSection = section;
    updateLocaleLinks();
  }
});
for (const link of localeLinks) link.addEventListener('click', updateLocaleLinks);

menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});

menu.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  menu.open = false;
  const destination = document.getElementById(event.target.hash.slice(1));
  destination?.focus({ preventScroll: true });
});
menu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const layout = new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header', header.offsetHeight + 'px');
  queueUpdate();
});
layout.observe(header);
updateLocaleLinks();
