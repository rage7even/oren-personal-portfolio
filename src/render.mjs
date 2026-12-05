import { contacts, courses, languages, projects, sections, skillGroups } from './config.mjs';

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const list = (items, className) => '<ul class="' + className + '">' +
  items.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';

export function renderPage(locale, copy) {
  const { ui } = copy;
  const label = id => escape(ui.sections[id]);
  const checkKeys = (name, record, keys) => {
    if (!record || Array.isArray(record) || Object.keys(record).length !== keys.length ||
        keys.some(key => !Object.hasOwn(record, key))) {
      throw new Error(locale + ': invalid keys in ' + name);
    }
  };
  checkKeys('navigation', ui.sections, sections);
  checkKeys('courses', copy.courses, Object.keys(courses));
  checkKeys('course statuses', copy.status, ['completed', 'pending']);
  checkKeys('projects', copy.projects, projects.map(project => project.id));
  checkKeys('skills', copy.skills.groups, Object.keys(skillGroups));
  const sectionLinks = sections.map(id =>
    '<a href="#' + id + '">' + label(id) + '</a>').join('');
  const localeLinks = Object.entries(languages).map(([code, name]) =>
    '<a href="/' + code + '/" data-locale="' + code + '" lang="' + code + '" hreflang="' + code + '"' +
    (code === locale ? ' aria-current="page"' : '') + '>' + escape(name) + '</a>').join('');
  const alternates = Object.keys(languages).map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="/' + code + '/">').join('\n');
  const cards = projects.map(({ id, stack, demo }) => {
    const { title, description } = copy.projects[id];
    return `<article class="project">
      <p class="eyebrow">${escape(ui.individual)}</p>
      <h3>${escape(title)}</h3>
      <p>${escape(description)}</p>
      ${list(stack, 'tags')}
      ${demo ? '<a class="demo-link" href="' + escape(demo) + '" aria-label="' + escape(ui.demo + ': ' + title) + '">' + escape(ui.demo) + '</a>' : ''}
    </article>`;
  }).join('');
  const courseRows = Object.entries(courses).map(([id, status]) =>
    '<li><span>' + escape(copy.courses[id]) + '</span>' +
    (status ? '<span class="status">' + escape(copy.status[status]) + '</span>' : '') + '</li>').join('');
  const contactLinks = Object.entries(contacts).map(([name, url]) =>
    '<a href="' + escape(url) + '">' + escape(name === 'email' ? ui.email : name) + ' <span aria-hidden="true">↗</span></a>').join('');

  const photoAlt = { en: ['Portrait of Oren', 'Team at the Agentic Football Cup award ceremony'], kk: ['Ореннің портреті', 'Agentic Football Cup марапаттау рәсіміндегі команда'], ru: ['Портрет Орена', 'Команда на церемонии награждения Agentic Football Cup'] }[locale];

  const logoAlt = { en: ['KBTU logo', 'School of Information Technology and Engineering emblem'], kk: ['ҚБТУ логотипі', 'Ақпараттық технологиялар және инженерия мектебінің эмблемасы'], ru: ['Логотип КБТУ', 'Эмблема Школы информационных технологий и инженерии'] }[locale];

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(copy.meta[0])}</title>
<meta name="description" content="${escape(copy.meta[1])}">
${alternates}
<link rel="stylesheet" href="/assets/style.css">
<script type="module" src="/assets/site.js"></script>
</head>
<body>
<a class="skip" href="#main">${escape(ui.skip)}</a>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="#about">Oren<span>.</span></a>
    <nav class="desktop-nav" aria-label="${escape(ui.nav)}">${sectionLinks}</nav>
    <details class="section-menu">
      <summary>${escape(ui.menu)}</summary>
      <nav aria-label="${escape(ui.nav)}">${sectionLinks}</nav>
    </details>
    <nav class="language-nav" aria-label="${escape(ui.languages)}">${localeLinks}</nav>
  </div>
</header>
<main id="main" tabindex="-1">
  <section id="about" data-section tabindex="-1" aria-label="${label('about')}" class="hero">
    <div class="wrap hero-inner">
      <div class="hero-content">
        <p class="eyebrow">${escape(ui.intro)}</p>
        <h1>Oren<span>.</span></h1>
        <p class="hero-copy">${escape(copy.bio)}</p>
        <div class="hero-actions">
          <a class="button" href="#projects">${escape(ui.browse)} <span aria-hidden="true">↓</span></a>
          <a class="button button-secondary" href="#contact">${escape(ui.contactAction)}</a>
        </div>
      </div>
      <div class="profile-panel">
        <img class="profile-photo" src="/assets/oren.webp" alt="${escape(photoAlt[0])}" width="797" height="1067" fetchpriority="high">
        <strong>Oren</strong>
        <p>${escape(ui.profile)}</p>
      </div>
    </div>
  </section>
  <section id="education" data-section tabindex="-1" class="band">
    <div class="wrap section-grid">
      <div class="education-heading"><h2>${label('education')}</h2><div class="education-identity"><img src="/assets/kbtu.webp" width="600" height="600" alt="${escape(logoAlt[0])}"><img src="/assets/site.webp" width="600" height="365" alt="${escape(logoAlt[1])}"></div></div>
      <div>
        <div class="education-pair">
          <div><h3>${escape(ui.study)}</h3><p>${escape(copy.education[0])}</p></div>
          <div><h3>${escape(ui.school)}</h3><p>${escape(copy.education[1])}</p></div>
        </div>
        <h3 class="course-title">${escape(ui.courses)}</h3>
        <ul class="courses">${courseRows}</ul>
        <p class="section-note">${escape(copy.learningPortfolio)}</p>
      </div>
    </div>
  </section>
  <section id="projects" data-section tabindex="-1" class="band projects-band">
    <div class="wrap">
      <h2>${label('projects')}</h2>
      <p class="section-note">${escape(ui.projectNote)}</p>
      <div class="project-grid">${cards}</div>
    </div>
  </section>
  <section id="skills" data-section tabindex="-1" class="band skills-band">
    <div class="wrap">
      <h2>${escape(copy.skills.title)}</h2>
      <p class="section-note">${escape(copy.skills.note)}</p>
      <div class="skill-grid">${Object.entries(skillGroups).map(([id, tools]) => `<div class="skill-group"><h3>${escape(copy.skills.groups[id])}</h3>${list(tools, 'tags')}</div>`).join('')}</div>
    </div>
  </section>
  <section id="activities" data-section tabindex="-1" class="band activities-band">
    <div class="wrap section-grid">
      <h2>${escape(ui.activityTitle)}</h2>
      <div>
        <p class="achievement">${escape(copy.achievement)}</p>
        <figure class="achievement-photo"><img src="/assets/agentic-football.webp" alt="${escape(photoAlt[1])}" width="1400" height="934" loading="lazy" decoding="async"></figure>
        ${list(copy.activities, 'activities')}
      </div>
    </div>
  </section>
  <section id="interests" data-section tabindex="-1" class="band interests-band">
    <div class="wrap section-grid">
      <h2>${label('interests')}</h2>
      <div class="interest-block">
        <div><h3>${escape(ui.technical)}</h3>${list(copy.interests.slice(0, 5), 'tags')}</div>
        <div><h3>${escape(ui.personal)}</h3>${list(copy.interests.slice(5), 'tags')}</div>
        <div><h3>${escape(ui.goals)}</h3><p>${escape(copy.goalText)}</p></div>
      </div>
    </div>
  </section>
  <section id="contact" data-section tabindex="-1" class="band contact-band">
    <div class="wrap section-grid">
      <h2>${label('contact')}</h2>
      <div><p>${escape(copy.contact)}</p><div class="contact-links">${contactLinks}</div></div>
    </div>
  </section>
</main>
<footer>
  <div class="wrap">
    <a href="#privacy">${escape(ui.privacy)}</a>
    <section id="privacy" data-section tabindex="-1" aria-label="${escape(ui.privacy)}">
      <p>${escape(copy.privacy)}</p>
    </section>
  </div>
</footer>
</body>
</html>
`;
}
