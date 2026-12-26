/**
 * Logo de chaque outil, affiché à gauche de son nom.
 * - logo : fichier officiel de public/logos (Devicon, licence MIT ; flask,
 *   lighthouse et zap : Simple Icons, licence CC0).
 * - mono : logo sombre ou d'une seule couleur, affiché dans la couleur du texte
 *   pour rester lisible en mode clair et sombre.
 * - icon : icône générique d'app.component.html, quand il n'y a pas de logo officiel libre.
 */
export interface ToolLogo { logo?: string; mono?: boolean; icon?: string; }

export const TOOL_LOGOS: Record<string, ToolLogo> = {
  'Java': { logo: 'java', mono: true },
  'Python': { logo: 'python' },
  'SQL': { icon: 'database' },

  'Angular': { logo: 'angular' },
  'Spring Boot': { logo: 'spring' },
  'Flask': { logo: 'flask', mono: true },

  'Docker': { logo: 'docker' },
  'Jenkins': { logo: 'jenkins' },
  'GitLab': { logo: 'gitlab' },
  'Kafka': { logo: 'kafka', mono: true },

  'Postman': { logo: 'postman' },
  'Playwright': { logo: 'playwright' },
  'JUnit': { logo: 'junit' },
  'Jasmine': { logo: 'jasmine', mono: true },
  'Lighthouse': { logo: 'lighthouse', mono: true },
  'Kali Linux': { logo: 'kalilinux', mono: true },
  'OWASP ZAP': { logo: 'zap', mono: true },
  'Semgrep': { icon: 'search' },
  'Gitleaks': { icon: 'key' },

  'API OpenAI': { icon: 'plug' },
  'LLM': { icon: 'chat' },
  'RAG': { icon: 'doc-search' },
  'OCR': { icon: 'scan' },
  'Pandas': { logo: 'pandas', mono: true },
  'ETL': { icon: 'flow' },
  'Power BI': { icon: 'chart' },

  'Microservices': { icon: 'nodes' },
  'MVC': { icon: 'layers' },
  'SOLID': { icon: 'cube' },
  'Swagger': { logo: 'swagger' },
  'Jira': { logo: 'jira' },
  'VS Code': { logo: 'vscode' },
  'IntelliJ': { logo: 'intellij' },
  'PyCharm': { logo: 'pycharm' },
};
