import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html'
})
export class SkillsComponent {
  readonly i18n = inject(I18nService);

  readonly categories = [
    { icon: 'clipboard', color: 'blue', title: 'Tests', skills: ['Postman', 'Playwright', 'JUnit', 'Jasmine', 'Lighthouse'] },
    { icon: 'check', color: 'pink', title: 'Sécurité', skills: ['Kali Linux', 'OWASP ZAP', 'Semgrep', 'Gitleaks'] },
    { icon: 'code', color: 'purple', title: 'Développement', skills: ['Java', 'Python', 'Spring Boot', 'Flask', 'Angular'] },
    { icon: 'layers', color: 'cyan', title: 'Architecture', skills: ['Microservices', 'MVC', 'SOLID'] },
    { icon: 'database', color: 'green', title: 'IA et données', skills: ['LLM', 'RAG', 'OCR', 'API OpenAI', 'Power BI', 'Pandas', 'ETL'] },
    { icon: 'refresh', color: 'orange', title: 'DevOps et outils', skills: ['Docker', 'Jenkins', 'Kafka', 'GitLab', 'Swagger', 'Jira', 'VS Code', 'IntelliJ', 'PyCharm'] }
  ];

  // Bloc « Également compétent en », masqué tant que la liste est vide.
  readonly otherSkills: string[] = [];
}
