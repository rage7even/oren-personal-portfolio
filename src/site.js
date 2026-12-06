const root = document.documentElement;
const themeSwitch = document.querySelector('.theme-switch');
const themeColor = document.querySelector('meta[name="theme-color"]');
function syncTheme() {
  const light = root.dataset.theme === 'light';
  themeSwitch.setAttribute('aria-pressed', String(light));
  themeColor.content = light ? '#faf5eb' : '#151318';
}
syncTheme();
themeSwitch.hidden = false;
themeSwitch.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('oren-portfolio.theme', root.dataset.theme); } catch { /* Storage is optional. */ }
  syncTheme();
  updateSceneAccent();
});
const header = document.querySelector('.site-header');
const progress = document.querySelector('.progress');
const disclosures = [...header.querySelectorAll('details')];
const localeLinks = [...header.querySelectorAll('[data-locale]')];
const sectionLinks = [...header.querySelectorAll('a[href^="#"]')];
const sections = [...document.querySelectorAll('[data-section]')];
const sectionByHash = hash => sections.find(section => '#' + section.id === hash);
let preferredSection = sectionByHash(location.hash);
let navigationFrame = 0;
let shownSection;

function updateNavigation() {
  navigationFrame = 0;
  const headerBottom = header.getBoundingClientRect().bottom;
  const maxScroll = root.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  progress.style.transform = 'scaleX(' + ratio + ')';
  const scrolledSection = ratio >= .999
    ? sections.at(-1)
    : sections.filter(section => section.getBoundingClientRect().top <= headerBottom + 28).at(-1);
  const current = preferredSection ?? scrolledSection ?? sections[0];
  if (current === shownSection) return;
  shownSection = current;
  root.dataset.activeSection = current.id;
  updateSceneAccent();
  const hash = '#' + current.id;
  for (const link of localeLinks) link.href = '/' + link.dataset.locale + '/' + hash;
  for (const link of sectionLinks) {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
function scheduleNavigation() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(updateNavigation);
}
function followScroll() {
  preferredSection = undefined;
  scheduleNavigation();
}
function followAnchor() {
  preferredSection = sectionByHash(location.hash);
  scheduleNavigation();
}

window.addEventListener('scroll', scheduleNavigation, { passive: true });
window.addEventListener('resize', scheduleNavigation, { passive: true });
window.addEventListener('hashchange', followAnchor);
window.addEventListener('pageshow', followAnchor);
for (const event of ['wheel', 'touchmove']) window.addEventListener(event, followScroll, { passive: true });
window.addEventListener('keydown', event => {
  if (['PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key) ||
      (event.key === ' ' && !event.target.closest('summary, a, button, input'))) followScroll();
});
document.addEventListener('focusin', event => {
  const section = event.target.closest('[data-section]');
  if (section) {
    preferredSection = section;
    scheduleNavigation();
  }
});
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  if (link.hasAttribute('data-locale')) {
    if (navigationFrame) cancelAnimationFrame(navigationFrame);
    updateNavigation();
    return;
  }
  const destination = sectionByHash(link.getAttribute('href'));
  if (!destination) return;
  preferredSection = destination;
  if (link.closest('.section-menu')) {
    link.closest('details').open = false;
    destination.focus({ preventScroll: true });
  }
  scheduleNavigation();
});
for (const menu of disclosures) {
  menu.addEventListener('toggle', () => {
    if (menu.open) for (const other of disclosures) if (other !== menu) other.open = false;
  });
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}
document.addEventListener('pointerdown', event => {
  for (const menu of disclosures) if (menu.open && !menu.contains(event.target)) menu.open = false;
});
const measureHeader = () => {
  root.style.setProperty('--header', header.offsetHeight + 'px');
  scheduleNavigation();
};
if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(header);
measureHeader();

const filters = document.querySelector('.filters');
const projectCards = [...document.querySelectorAll('[data-project]')];
const empty = document.querySelector('[data-empty]');
filters.hidden = false;
filters.addEventListener('click', event => {
  const chosen = event.target.closest('[data-filter]');
  if (!chosen) return;
  for (const button of filters.querySelectorAll('[data-filter]')) button.setAttribute('aria-pressed', String(button === chosen));
  let visible = 0;
  for (const card of projectCards) {
    card.hidden = chosen.dataset.filter !== 'all' && card.dataset.category !== chosen.dataset.filter;
    if (!card.hidden) visible++;
  }
  empty.hidden = visible > 0;
});

const copy = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.copy);
    copyStatus.textContent = copy.dataset.success;
  } catch {
    copyStatus.textContent = copy.dataset.failure;
  }
});

const reduce = document.querySelector('#reduce-motion');
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const preferenceKey = 'oren-portfolio.reduce-motion';
let userReduced = false;
try { userReduced = localStorage.getItem(preferenceKey) === '1'; } catch { /* Storage is optional. */ }

const canvas = document.querySelector('.network');
let context;
try { context = canvas.getContext('2d'); } catch { /* The static background remains visible. */ }
let sceneFrame = 0;
let sceneWidth = 0;
let sceneHeight = 0;
let points = [];
let edges = [];
let pointer = null;
let litCard = null;
let reduceMotion;
let sceneColor = [175, 132, 238];
let targetColor = sceneColor;

function updateSceneAccent() {
  targetColor = getComputedStyle(root).getPropertyValue('--scene-color').trim().split(/\s+/).map(Number);
  queueScene();
}

function clearCard() {
  if (!litCard) return;
  for (const key of ['--tilt-x', '--tilt-y', '--light-x', '--light-y', '--light']) litCard.style.removeProperty(key);
  litCard = null;
}
function animatedPointer() {
  return !reduceMotion && finePointer.matches && !document.hidden;
}
function sizeScene() {
  if (!context || !animatedPointer()) return;
  sceneWidth = window.innerWidth;
  sceneHeight = window.innerHeight;
  const scale = Math.min(1.5, window.devicePixelRatio || 1);
  canvas.width = Math.round(sceneWidth * scale);
  canvas.height = Math.round(sceneHeight * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  const cols = Math.max(4, Math.min(10, Math.round(sceneWidth / 155)));
  const rows = Math.max(3, Math.min(7, Math.round(sceneHeight / 143)));
  const cellX = sceneWidth / cols, cellY = sceneHeight / rows;
  const offset = n => (Math.sin(n * 37.13) + 1) * .25 + .25;
  points = Array.from({ length: cols * rows }, (_, i) => {
    const x = (i % cols + offset(i + 1)) * cellX;
    const y = (Math.floor(i / cols) + offset(i + 11)) * cellY;
    return { x, y, dx: 0, dy: 0, glow: 0 };
  });
  edges = [];
  for (let i = 0; i < points.length; i++) {
    const x = i % cols;
    if (x + 1 < cols) edges.push([i, i + 1]);
    if (i + cols < points.length && i % 3 !== 1) edges.push([i, i + cols]);
    if (i + cols + 1 < points.length && x + 1 < cols && i % 2 === 0) edges.push([i, i + cols + 1]);
  }
  queueScene();
}
function queueScene() {
  if (!sceneFrame && context && animatedPointer()) sceneFrame = requestAnimationFrame(drawScene);
}
function drawScene() {
  sceneFrame = 0;
  if (!animatedPointer()) return;
  context.clearRect(0, 0, sceneWidth, sceneHeight);
  sceneColor = sceneColor.map((channel, i) => channel + (targetColor[i] - channel) * .21);
  let settling = sceneColor.some((channel, i) => Math.abs(channel - targetColor[i]) > .5);
  const rgb = sceneColor.map(Math.round).join(',');
  for (const p of points) {
    const dx = pointer ? p.x - pointer.x : 0;
    const dy = pointer ? p.y - pointer.y : 0;
    const distance = Math.hypot(dx, dy);
    const near = pointer ? Math.max(0, 1 - distance / 180) : 0;
    const tx = distance ? (dx / distance) * 12 * near : 0;
    const ty = distance ? (dy / distance) * 12 * near : 0;
    p.dx += (tx - p.dx) * .17;
    p.dy += (ty - p.dy) * .17;
    p.glow += (near - p.glow) * .17;
    settling ||= Math.abs(tx - p.dx) + Math.abs(ty - p.dy) > .15 || Math.abs(near - p.glow) > .012;
  }
  for (const [from, to] of edges) {
    const a = points[from], b = points[to];
    context.strokeStyle = 'rgba(' + rgb + ',' + (.14 + Math.max(a.glow, b.glow) * .22) + ')';
    context.beginPath();
    context.moveTo(a.x + a.dx, a.y + a.dy);
    context.lineTo(b.x + b.dx, b.y + b.dy);
    context.stroke();
  }
  for (const p of points) {
    context.fillStyle = 'rgba(' + rgb + ',' + (.29 + p.glow * .52) + ')';
    context.beginPath();
    context.arc(p.x + p.dx, p.y + p.dy, 1.15 + p.glow * 1.2, 0, Math.PI * 2);
    context.fill();
  }
  if (settling) queueScene();
}
function pausePointer() {
  pointer = null;
  clearCard();
  if (sceneFrame) cancelAnimationFrame(sceneFrame);
  sceneFrame = 0;
}
function syncMotion() {
  reduceMotion = systemMotion.matches || userReduced;
  root.dataset.motion = reduceMotion ? 'off' : 'on';
  reduce.checked = reduceMotion;
  reduce.disabled = systemMotion.matches;
  pausePointer();
  canvas.hidden = !context || !animatedPointer();
  if (!canvas.hidden) sizeScene();
}
reduce.closest('label').hidden = false;
reduce.addEventListener('change', () => {
  userReduced = reduce.checked;
  try {
    if (userReduced) localStorage.setItem(preferenceKey, '1');
    else localStorage.removeItem(preferenceKey);
  } catch { /* The current page still honors the preference. */ }
  syncMotion();
});
systemMotion.addEventListener('change', syncMotion);
finePointer.addEventListener('change', syncMotion);
document.addEventListener('visibilitychange', syncMotion);
window.addEventListener('resize', sizeScene, { passive: true });
document.addEventListener('pointermove', event => {
  if (!animatedPointer() || event.pointerType === 'touch') return;
  pointer = { x: event.clientX, y: event.clientY };
  queueScene();
  const card = event.target.closest('.hover-card');
  if (card !== litCard) clearCard();
  if (!card) return;
  litCard = card;
  const rect = card.getBoundingClientRect();
  const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
  card.style.setProperty('--light', '1');
  card.style.setProperty('--light-x', (100 * x) + '%');
  card.style.setProperty('--light-y', (100 * y) + '%');
  card.style.setProperty('--tilt-x', (-3.2 * (y - .5)) + 'deg');
  card.style.setProperty('--tilt-y', (3.2 * (x - .5)) + 'deg');
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => {
  pointer = null;
  clearCard();
  queueScene();
}, { passive: true });
updateSceneAccent();
syncMotion();

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reduceMotion && !document.hidden) entry.target.classList.add('entered');
      reveal.unobserve(entry.target);
    }
  }, { threshold: .12 });
  for (const element of document.querySelectorAll('.reveal')) reveal.observe(element);
}
