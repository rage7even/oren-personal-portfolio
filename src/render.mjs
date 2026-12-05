import { contacts, courseStatus, languages, projects, sections, skillGroups } from './config.mjs';

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const list = (items, className) => '<ul class="' + className + '">' +
  items.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';

export function renderPage(locale, copy) {
  const { ui } = copy;
  const [about, education, projectLabel, , , interestLabel, contactLabel] = ui.sections.map(escape);
  const sectionLinks = sections.map((id, index) =>
    '<a href="#' + id + '">' + escape(ui.sections[index]) + '</a>').join('');
  const localeLinks = Object.entries(languages).map(([code, name]) =>
    '<a href="/' + code + '/" data-locale="' + code + '" lang="' + code + '" hreflang="' + code + '"' +
    (code === locale ? ' aria-current="page"' : '') + '>' + escape(name) + '</a>').join('');
  const alternates = Object.keys(languages).map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="/' + code + '/">').join('\n');
  const cards = projects.map(({ stack, demo }, index) => {
    const [title, description] = copy.projects[index];
    return `<article class="project">
      <p class="eyebrow">${escape(ui.individual)}</p>
      <h3>${escape(title)}</h3>
      <p>${escape(description)}</p>
      ${list(stack, 'tags')}
      ${demo ? '<a class="demo-link" href="' + escape(demo) + '" aria-label="' + escape(ui.demo + ': ' + title) + '">' + escape(ui.demo) + '</a>' : ''}
    </article>`;
  }).join('');
  const courses = copy.courses.map((course, index) =>
    '<li><span>' + escape(course) + '</span>' +
    (Object.hasOwn(courseStatus, index) ? '<span class="status">' +
      escape(copy.status[courseStatus[index]]) + '</span>' : '') + '</li>').join('');
  const contactLinks = Object.entries(contacts).map(([name, url]) =>
    '<a href="' + escape(url) + '">' + escape(name === 'email' ? ui.email : name) + ' <span aria-hidden="true">↗</span></a>').join('');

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
  <section id="about" data-section tabindex="-1" aria-label="${about}" class="hero">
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
        <div class="profile-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <strong>Oren</strong>
        <p>${escape(ui.profile)}</p>
      </div>
    </div>
  </section>
  <section id="education" data-section tabindex="-1" class="band">
    <div class="wrap section-grid">
      <h2>${education}</h2>
      <div>
        <div class="education-pair">
          <div><h3>${escape(ui.study)}</h3><p>${escape(copy.education[0])}</p></div>
          <div><h3>${escape(ui.school)}</h3><p>${escape(copy.education[1])}</p></div>
        </div>
        <h3 class="course-title">${escape(ui.courses)}</h3>
        <ul class="courses">${courses}</ul>
      </div>
    </div>
  </section>
  <section id="projects" data-section tabindex="-1" class="band projects-band">
    <div class="wrap">
      <h2>${projectLabel}</h2>
      <p class="section-note">${escape(ui.projectNote)}</p>
      <div class="project-grid">${cards}</div>
    </div>
  </section>
  <section id="skills" data-section tabindex="-1" class="band skills-band">
    <div class="wrap">
      <h2>${escape(copy.skills.title)}</h2>
      <p class="section-note">${escape(copy.skills.note)}</p>
      <div class="skill-grid">${skillGroups.map((tools, index) => `<div class="skill-group"><h3>${escape(copy.skills.groups[index])}</h3>${list(tools, 'tags')}</div>`).join('')}</div>
    </div>
  </section>
  <section id="activities" data-section tabindex="-1" class="band activities-band">
    <div class="wrap section-grid">
      <h2>${escape(ui.activityTitle)}</h2>
      <div>
        <p class="achievement">${escape(copy.achievement)}</p>
        ${list(copy.activities, 'activities')}
      </div>
    </div>
  </section>
  <section id="interests" data-section tabindex="-1" class="band interests-band">
    <div class="wrap section-grid">
      <h2>${interestLabel}</h2>
      <div class="interest-block">
        <div><h3>${escape(ui.technical)}</h3>${list(copy.interests.slice(0, 5), 'tags')}</div>
        <div><h3>${escape(ui.personal)}</h3>${list(copy.interests.slice(5), 'tags')}</div>
        <div><h3>${escape(ui.goals)}</h3><p>${escape(copy.goalText)}</p></div>
      </div>
    </div>
  </section>
  <section id="contact" data-section tabindex="-1" class="band contact-band">
    <div class="wrap section-grid">
      <h2>${contactLabel}</h2>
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
