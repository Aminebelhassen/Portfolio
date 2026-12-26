import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

interface Experience {
  icon: string;
  color: string;
  role: string;
  company: string;
  location: string;
  dates: string;
  // Facultatifs : non affichés s'ils sont absents.
  team?: string;
  duration?: string;
  description?: string;
  responsibilities: { title?: string; items: string[] }[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html'
})
export class ExperienceComponent {
  readonly i18n = inject(I18nService);

  // Du plus récent au plus ancien. Couleurs : blue, purple, green, orange, cyan, pink.
  readonly experiences: Experience[] = [
    {
      icon: 'check',
      color: 'blue',
      role: 'Développeur Full Stack & QA',
      company: 'Mosofty',
      location: 'Tunis',
      dates: 'Juillet 2026 – Présent',
      responsibilities: [
        {
          title: 'Qualité logicielle',
          items: [
            'Rédaction de cas de test',
            'Tests fonctionnels et d’intégration (Postman)',
            'Tests unitaires (JUnit, Jasmine)',
            'Tests E2E automatiques (Playwright)',
            'Tests de sécurité (Kali Linux, OWASP ZAP, Semgrep, Gitleaks)',
            'Tests de performance (Lighthouse)'
          ]
        },
        {
          title: 'Développement',
          items: [
            'Module de gestion de projets type Jira (Angular, Spring Boot) : projets, sprints, backlog, tickets et estimation ; documentation projet et fichiers joints aux tickets ; accès réservé aux membres invités ; notifications de retard par rapport à l’estimation',
            'Module de gestion des congés (payé, sans solde, maladie avec certificat, maternité, paternité) selon les réglementations tunisienne et française',
            'Merge requests sur GitLab, pipeline Jenkins et principes SOLID (ISP, DIP)'
          ]
        }
      ],
      technologies: ['Postman', 'JUnit', 'Jasmine', 'Playwright', 'Kali Linux', 'OWASP ZAP', 'Semgrep', 'Gitleaks', 'Lighthouse', 'Angular', 'Spring Boot', 'GitLab', 'Jenkins']
    },
    {
      icon: 'code',
      color: 'purple',
      role: 'Stagiaire Développeur CRM',
      company: 'Mosofty',
      location: 'Tunis',
      dates: 'Février 2026 – Mai 2026',
      responsibilities: [
        {
          items: [
            'Participation à une plateforme CRM en microservices (Angular, Spring Boot, Flask) intégrant IA, BI et DevOps',
            'Extraction des données de CV (OCR, LLM, API Flask), avec modification et suppression depuis l’interface Angular',
            'Mise en forme automatique des CV au modèle de la société, avec logo et masquage des coordonnées',
            'Matching et scoring des candidats par pipeline RAG (Qdrant, Elasticsearch)',
            'Reporting Power BI et ETL Python (Pandas)',
            'CI/CD avec Jenkins et Docker, communication via Kafka, méthodologie Scrum (Jira)'
          ]
        }
      ],
      technologies: ['Angular', 'Spring Boot', 'Flask', 'OCR', 'LLM', 'RAG', 'Qdrant', 'Elasticsearch', 'Power BI', 'Python', 'Pandas', 'Jenkins', 'Docker', 'Kafka', 'Jira']
    }
  ];
}
