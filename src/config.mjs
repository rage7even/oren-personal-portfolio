export const defaultLanguage = 'en';
export const languages = { en: 'English', kk: 'Қазақша', ru: 'Русский' };
export const sections = ['about', 'education', 'projects', 'skills', 'activities', 'interests', 'contact'];
export const contacts = {
  GitHub: 'https://github.com/rage7even',
  GitLab: 'https://gitlab.com/rage7even',
  LinkedIn: 'https://www.linkedin.com/in/oren-yerkinbek-78a90a435/',
  email: 'mailto:erkinbekoren@gmail.com',
};
export const projects = [
  { id: 'smart-campus', stack: ['React', 'TypeScript', 'Vite', 'Vitest'], demo: 'https://smart-campus-room-av-6i35.bolt.host' },
  { id: 'stockroom', stack: ['Angular', 'Django', 'Python', 'SQLite'], demoCandidate: 'https://stockroom-3494.onrender.com/' },
  { id: 'devops-cicd', stack: ['Docker', 'GitLab CI/CD', 'PostgreSQL', 'Linux'] },
  { id: 'sql-migrations', stack: ['PostgreSQL', 'SQL', 'Flyway', 'PgBouncer', 'Docker'] },
  { id: 'bank-marketing', stack: ['Python'] },
];
export const skillGroups = {
  web: ['React', 'TypeScript', 'Vite', 'Vitest', 'Angular', 'Django'],
  infrastructure: ['Docker', 'Linux', 'Git', 'GitHub', 'GitLab', 'GitLab CI/CD'],
  data: ['Python', 'PostgreSQL', 'SQLite', 'SQL', 'Flyway', 'PgBouncer'],
};
export const courses = {
  databases: null, web: null, ml: null,
  networks: 'completed', devops: 'pending', cybersecurity: 'pending',
};
