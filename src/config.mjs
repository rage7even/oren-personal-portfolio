export const defaultLanguage = 'en';
export const languages = { en: 'English', kk: 'Қазақша', ru: 'Русский', ja: '日本語' };
export const sections = ['about', 'education', 'projects', 'skills', 'activities', 'interests', 'contact'];
export const contacts = {
  GitHub: 'https://github.com/rage7even', GitLab: 'https://gitlab.com/rage7even',
  LinkedIn: 'https://www.linkedin.com/in/oren-yerkinbek-78a90a435/', email: 'mailto:erkinbekoren@gmail.com',
};
export const categories = ['web', 'infrastructure', 'data', 'networking'];
export const projects = [
  { id: 'smart-campus', category: 'web', role: 'individual', stack: ['React', 'TypeScript', 'Vite', 'Vitest'], demo: 'https://smart-campus-room-av-6i35.bolt.host' },
  { id: 'stockroom', category: 'web', role: 'team', stack: ['Angular', 'Django', 'REST APIs', 'Python', 'SQLite'], demo: 'https://stockroom-3494.onrender.com/' },
  { id: 'devops-cicd', category: 'infrastructure', stack: ['FastAPI', 'Docker Compose', 'GitLab CI/CD'] },
  { id: 'sql-migrations', category: 'infrastructure', role: 'individual', stack: ['PostgreSQL', 'SQL', 'Flyway', 'PgBouncer', 'Docker'] },
  { id: 'bank-marketing', category: 'data', role: 'team', stack: ['Python', 'pandas', 'scikit-learn'] },
  { id: 'ripe-atlas', category: 'networking', role: 'research', stack: ['RIPE Atlas', 'traceroute'], extraSkill: 'rtt' },
];
export const skillGroups = {
  programming: { icon: 'terminal', tools: ['Python', 'Java', 'Bash', 'SQL'] },
  web: { icon: 'braces', tools: ['REST APIs', 'Django', 'Angular', 'FastAPI', 'React', 'TypeScript', 'Vite', 'Vitest'] },
  infrastructure: { icon: 'server', tools: ['Linux', 'Docker', 'Docker Compose', 'Git', 'GitLab CI/CD', 'systemd'] },
  databases: { icon: 'database', tools: ['PostgreSQL', 'SQLite', 'Flyway', 'PgBouncer'] },
  data: { icon: 'chart-no-axes-combined', tools: ['pandas', 'NumPy', 'scikit-learn', 'Jupyter Notebook'], extras: ['eda'] },
  networking: { icon: 'network', tools: ['Packet Tracer', 'traceroute', 'RIPE Atlas'], extras: ['rtt'] },
  learning: { icon: 'sprout', tools: ['Terraform', 'Ansible'] },
};
export const technologyMarks = {
  Python: 'python', TypeScript: 'typescript', React: 'react', Angular: 'angular',
  FastAPI: 'fastapi', Git: 'git', PostgreSQL: 'postgresql', pandas: 'pandas',
  'scikit-learn': 'scikitlearn', Bash: 'bash', Vite: 'vitejs', Vitest: 'vitest',
  Linux: 'linux', SQLite: 'sqlite', NumPy: 'numpy', 'Jupyter Notebook': 'jupyter',
  Terraform: 'terraform', Ansible: 'ansible',
};
export const spokenLanguageCodes = ['kk', 'ru', 'en'];
export const certificate = {
  title: 'Samsung Innovation Campus: Coding and Programming Course June 2026',
  recipient: 'Oren Yerkinbek',
  issuer: 'Samsung Electronics Central Eurasia',
  issued: '2026-06-18',
  url: 'https://certificates.samsung-campus.kz/60a25176-e647-4492-b74b-4620499d7485#acc.nhf71Qwk',
};
export const courses = { databases: null, web: null, ml: null, networks: 'completed', devops: 'pending', cybersecurity: 'pending' };
export const assets = [
  { name: 'style.css', type: 'text/css', dir: '' },
  { name: 'site.js', type: 'text/javascript', dir: '' },
  ...[
    'oren.webp', 'agentic-football.webp', 'kbtu.webp', 'site.webp',
    'kalpe-school.webp', 'dostyq-school.webp', 'kbtu-campus.webp',
  ].map(name => ({ name, type: 'image/webp', dir: 'images/' })),
  ...Object.values(skillGroups).map(({ icon }) => ({ name: icon + '.svg', type: 'image/svg+xml', dir: 'icons/' })),
  { name: 'samsung-innovation-campus.svg', type: 'image/svg+xml', dir: 'icons/' },
  ...Object.values(technologyMarks).map(mark => ({ name: 'tech-' + mark + '.svg', type: 'image/svg+xml', dir: 'icons/' })),
  ...['lucide', 'devicon'].map(name => ({ name: name + '-license.txt', type: 'text/plain', dir: 'icons/' })),
];
