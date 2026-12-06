import { categories, certificate, contacts, courses, languages, projects, sections, skillGroups, spokenLanguageCodes, technologyMarks } from './config.mjs';

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const tags = items => '<ul class="tags">' + items.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';

function technologyList(items, className) {
  const badges = items.map(item => {
    const mark = Object.hasOwn(technologyMarks, item) ? technologyMarks[item] : null;
    return '<li class="tech-badge">' +
      (mark ? '<span class="tech-mark"><img src="/assets/tech-' + mark +
        '.svg" alt="" width="24" height="24" loading="lazy" decoding="async"></span>' : '') +
      '<span class="tech-name">' + escape(item) + '</span></li>';
  });
  return '<ul class="' + className + '" role="list">' + badges.join('') + '</ul>';
}

function checkKeys(locale, name, record, keys) {
  if (!record || Array.isArray(record) || Object.keys(record).length !== keys.length ||
      keys.some(key => !Object.hasOwn(record, key))) {
    throw new Error(locale + ': invalid keys in ' + name);
  }
}

export function renderPage(locale, copy) {
  const { ui, education: ed, work, skills, interests, activity, alt } = copy;
  checkKeys(locale, 'navigation', copy.nav, sections);
  checkKeys(locale, 'courses', copy.courses, Object.keys(courses));
  checkKeys(locale, 'course statuses', copy.status, ['completed', 'pending']);
  checkKeys(locale, 'projects', copy.projects, projects.map(project => project.id));
  checkKeys(locale, 'skills', skills.groups, Object.keys(skillGroups));
  checkKeys(locale, 'project categories', work.filters, ['all', ...categories]);
  checkKeys(locale, 'spoken languages', skills.spokenLanguages, spokenLanguageCodes);
  const spokenCards = spokenLanguageCodes.map(code => {
    const { name, level } = skills.spokenLanguages[code];
    return '<li class="spoken-card" data-spoken="' + code + '"><span class="language-mark" aria-hidden="true">' +
      code.toUpperCase() + '</span><span class="language-detail"><strong>' + escape(name) +
      '</strong><span>' + escape(level) + '</span></span></li>';
  }).join('');
  const certificateDate = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(certificate.issued));
  const label = id => escape(copy.nav[id]);
  const sectionLinks = sections.map(id => '<a href="#' + id + '">' + label(id) + '</a>').join('');
  const localeLinks = Object.entries(languages).map(([code, name]) =>
    '<a href="/' + code + '/" data-locale="' + code + '" lang="' + code + '" hreflang="' + code + '"' +
    (code === locale ? ' aria-current="page"' : '') + '>' + escape(name) + '</a>').join('');
  const alternates = Object.keys(languages).map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="/' + code + '/">').join('\n');

  const cards = projects.map(({ id, category, role, stack, extraSkill, demo }) => {
    const { title, description } = copy.projects[id];
    const badges = extraSkill ? [...stack, skills.extra[extraSkill]] : stack;
    return `<article class="project panel hover-card reveal" data-project="${id}" data-category="${category}">
      <div class="project-meta"><span class="project-topic">${escape(work.filters[category])}</span>
        ${role ? '<span class="role">' + escape(work.roles[role]) + '</span>' : ''}</div>
      <h3>${escape(title)}</h3>
      <p>${escape(description)}</p>
      ${technologyList(badges, 'stack-badges')}
      ${demo ? '<a class="demo-link" href="' + escape(demo) + '" aria-label="' + escape(ui.demo + ': ' + title) + '">' + escape(ui.demo) + ' <span aria-hidden="true">↗</span></a>' : ''}
    </article>`;
  }).join('');
  const filters = ['all', ...categories].map(id => '<button type="button" data-filter="' + id +
    '" aria-pressed="' + (id === 'all') + '">' + escape(work.filters[id]) + '</button>').join('');
  const courseRows = Object.entries(courses).map(([id, status]) =>
    '<li><span>' + escape(copy.courses[id]) + '</span>' +
      (status ? '<span class="status">' + escape(copy.status[status]) + '</span>' : '') + '</li>').join('');
  const skillCards = Object.entries(skillGroups).map(([id, {icon, tools, extras = []}]) =>
    `<article class="skill-group panel hover-card reveal" data-skills="${id}">
      <h3><span class="skill-icon" style="--icon:url('/assets/${icon}.svg')" aria-hidden="true"></span>${escape(skills.groups[id])}</h3>
      ${technologyList([...tools, ...extras.map(tool => skills.extra[tool])], 'tech-grid')}
    </article>`).join('');
  const profileLinks = Object.entries(contacts).filter(([key]) => key !== 'email').map(([name, url]) =>
    '<a href="' + escape(url) + '">' + escape(name) + '<span aria-hidden="true">↗</span></a>').join('');
  const email = contacts.email.slice('mailto:'.length);

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#151318">
<script>try { const theme = localStorage.getItem("oren-portfolio.theme"); if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme; if (theme === "light") document.querySelector('meta[name="theme-color"]').content = "#faf5eb"; } catch { /* Storage is optional. */ }</script>
<title>${escape(copy.meta[0])}</title>
<meta name="description" content="${escape(copy.meta[1])}">
${alternates}
<link rel="stylesheet" href="/assets/style.css">
<script type="module" src="/assets/site.js"></script>
</head>
<body>
<a class="skip" href="#main">${escape(ui.skip)}</a>
<canvas class="network" aria-hidden="true" hidden></canvas>
<header class="site-header">
  <div class="header-inner wrap">
    <a class="brand" href="#about"><span aria-hidden="true">OY</span><span class="sr-only">${escape(copy.name)}</span></a>
    <nav class="desktop-nav" aria-label="${escape(ui.nav)}">${sectionLinks}</nav>
    <details class="section-menu" name="header-disclosures">
      <summary>${escape(ui.menu)}</summary>
      <nav aria-label="${escape(ui.nav)}">${sectionLinks}</nav>
    </details>
    <button class="theme-switch" type="button" hidden aria-label="${escape(ui.lightTheme)}" aria-pressed="false"><span aria-hidden="true">${escape(ui.dark)}</span><span aria-hidden="true">${escape(ui.light)}</span></button>
    <details class="language-menu" name="header-disclosures">
      <summary><span class="sr-only">${escape(ui.languages)}: </span><span lang="${locale}">${escape(languages[locale])}</span><span class="chevron" aria-hidden="true"></span></summary>
      <nav aria-label="${escape(ui.languages)}">${localeLinks}</nav>
    </details>
  </div>
  <div class="progress" aria-hidden="true"></div>
</header>
<main id="main" tabindex="-1">
  <section id="about" class="hero" data-section tabindex="-1" aria-label="${label('about')}">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow hero-step">${escape(ui.intro)}</p>
        <h1 class="hero-step">${escape(copy.name)}</h1>
        <p class="intro hero-step">${escape(copy.hero)}</p>
        <div class="hero-actions hero-step">
          <a class="button primary" href="#projects">${escape(ui.browse)} <span aria-hidden="true">↘</span></a>
          <a class="button" href="#contact">${escape(ui.contactAction)}</a>
        </div>
        <label class="motion-control" hidden><input type="checkbox" id="reduce-motion"> ${escape(ui.reduce)}</label>
      </div>
      <figure class="portrait hero-step">
        <div class="portrait-frame"><img src="/assets/oren.webp" width="797" height="1067" fetchpriority="high" alt="${escape(alt.portrait)}"></div>
      </figure>
    </div>
  </section>
  <section id="education" class="band" data-section tabindex="-1" aria-labelledby="education-title">
    <div class="wrap">
      <h2 id="education-title" class="reveal">${label('education')}</h2>
      <div class="education-grid">
        <article class="panel school kalpe reveal">
          <figure class="education-photo">
            <img src="/assets/kalpe-school.webp" width="960" height="612" alt="${escape(alt.kalpeSchool)}" loading="lazy" decoding="async">
            <figcaption>${escape(ed.kalpeCaption)}</figcaption>
          </figure>
          <div class="education-copy">
            <p class="eyebrow">${escape(ed.schoolLabel)}</p>
            <h3>${escape(ed.school)}</h3><p>${escape(ed.village)}</p>
          </div>
        </article>
        <article class="panel school dostyq reveal">
          <figure class="education-photo">
            <img src="/assets/dostyq-school.webp" width="375" height="500" alt="${escape(alt.dostyqSchool)}" loading="lazy" decoding="async">
          </figure>
          <div class="education-copy">
            <p class="eyebrow">${escape(ed.dostyqLabel)}</p>
            <h3>${escape(ed.dostyq)}</h3><p>${escape(ed.dostyqIntro)}</p>
          </div>
        </article>
        <article class="panel university reveal">
          <figure class="education-photo">
            <img src="/assets/kbtu-campus.webp" width="1200" height="773" alt="${escape(alt.kbtuCampus)}" loading="lazy" decoding="async">
          </figure>
          <div class="education-copy">
            <p class="eyebrow">${escape(ed.currentLabel)} · ${escape(ed.period)}</p>
            <h3>${escape(ed.university)}</h3><p>${escape(ed.program)}</p>
            <div class="institution-marks">
              <img src="/assets/kbtu.webp" width="600" height="600" alt="${escape(alt.kbtu)}" loading="lazy" decoding="async">
              <img class="faculty-mark" src="/assets/site.webp" width="600" height="365" alt="${escape(alt.schoolEmblem)}" loading="lazy" decoding="async">
            </div>
          </div>
        </article>
      </div>
      <div class="course-area panel reveal">
        <div><h3>${escape(ed.courses)}</h3><p>${escape(ed.portfolio)}</p></div>
        <ul class="courses">${courseRows}</ul>
      </div>
    </div>
  </section>
  <section id="projects" class="band work" data-section tabindex="-1" aria-labelledby="work-title">
    <div class="wrap">
      <div class="section-head reveal"><h2 id="work-title">${escape(work.title)}</h2><p>${escape(work.intro)}</p></div>
      <div class="filters" hidden role="group" aria-label="${escape(ui.filter)}">${filters}</div>
      <div class="project-grid">${cards}</div>
      <p class="filter-empty" data-empty role="status" hidden>${escape(ui.empty)}</p>
    </div>
  </section>
  <section id="skills" class="band" data-section tabindex="-1" aria-labelledby="skills-title">
    <div class="wrap">
      <div class="section-head reveal"><h2 id="skills-title">${escape(skills.title)}</h2><p>${escape(skills.intro)}</p></div>
      <div class="skill-grid">${skillCards}</div>
      <div class="spoken panel reveal" id="spoken-languages"><h3>${escape(skills.spoken)}</h3><ul class="spoken-grid" role="list">${spokenCards}</ul></div>
    </div>
  </section>
  <section id="activities" class="band" data-section tabindex="-1" aria-labelledby="achievement-title">
    <div class="wrap">
      <h2 id="achievement-title" class="reveal">${label('activities')}</h2>
      <div class="achievement-grid">
        <article class="panel reveal award-card" aria-labelledby="award-title">
          <figure class="award-photo"><img src="/assets/agentic-football.webp" width="1400" height="934" loading="lazy" decoding="async" alt="${escape(alt.award)}"></figure>
          <div class="award-copy">
            <h3 id="award-title">${escape(activity.title)}</h3>
            <p class="award-result">${escape(activity.result)}</p>
            <p>${escape(activity.note)}</p>
          </div>
        </article>
        <article class="panel reveal certificate-card" aria-labelledby="certificate-title">
          <div class="certificate-mark"><img src="/assets/samsung-innovation-campus.svg" width="90" height="60" alt="" loading="lazy" decoding="async"></div>
          <h3 id="certificate-title" lang="en">${escape(certificate.title)}</h3>
          <dl class="certificate-details">
            <div><dt>${escape(activity.certificate.recipient)}</dt><dd lang="en">${escape(certificate.recipient)}</dd></div>
            <div><dt>${escape(activity.certificate.issuer)}</dt><dd lang="en">${escape(certificate.issuer)}</dd></div>
            <div><dt>${escape(activity.certificate.issued)}</dt><dd><time datetime="${certificate.issued}">${escape(certificateDate)}</time></dd></div>
          </dl>
          <p class="certificate-summary">${escape(activity.certificate.summary)}</p>
          <a class="button certificate-link" href="${escape(certificate.url)}">${escape(activity.certificate.view)} <span aria-hidden="true">↗</span></a>
        </article>
      </div>
    </div>
  </section>
  <section id="interests" class="band" data-section tabindex="-1" aria-labelledby="interests-title">
    <div class="wrap"><h2 id="interests-title" class="reveal">${label('interests')}</h2>
      <div class="interest-grid">
        <div class="panel reveal"><h3>${escape(interests.technical)}</h3>${tags(interests.topics)}</div>
        <div class="panel reveal"><h3>${escape(interests.other)}</h3>${tags(interests.hobbies)}</div>
        <div class="panel future reveal"><h3>${escape(interests.future)}</h3><p>${escape(interests.goal)}</p></div>
      </div>
    </div>
  </section>
  <section id="contact" class="band" data-section tabindex="-1" aria-labelledby="contact-title">
    <div class="wrap contact-grid panel">
      <div class="reveal"><h2 id="contact-title">${label('contact')}</h2><p>${escape(copy.contact)}</p></div>
      <div class="reveal">
        <div class="email-panel">
          <span class="eyebrow">${escape(ui.email)}</span>
          <a class="email-address" href="${escape(contacts.email)}">${escape(email)}</a>
          <button class="button copy-email" type="button" hidden data-copy="${escape(email)}" data-success="${escape(ui.copied)}" data-failure="${escape(ui.copyFailed)}">${escape(ui.copy)}</button>
          <p class="copy-status" role="status"></p>
        </div>
        <div class="profile-links">${profileLinks}</div>
      </div>
    </div>
  </section>
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <strong>${escape(copy.name)}</strong>
    <section id="privacy" data-section tabindex="-1" aria-labelledby="privacy-title">
      <h2 id="privacy-title">${escape(ui.privacy)}</h2><p>${escape(copy.privacy)}</p>
      <a href="/assets/lucide-license.txt">${escape(ui.credits)} · Lucide</a>
      <a href="/assets/devicon-license.txt">${escape(ui.credits)} · Devicon</a>
    </section>
  </div>
</footer>
</body>
</html>
`;
}
