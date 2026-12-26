import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html'
})
export class SkillsComponent {
  readonly i18n = inject(I18nService);

  // Une catégorie sans compétence (skills: []) n'est pas affichée.
  readonly categories = [
    { icon: 'code', color: 'blue', title: 'Langages de programmation', skills: ['Java', 'Python'] },
    { icon: 'layers', color: 'purple', title: 'Frameworks', skills: ['Angular', 'Spring Boot', 'Flask'] },
    { icon: 'database', color: 'green', title: 'Bases de données', skills: [] as string[] },
    { icon: 'refresh', color: 'orange', title: 'CI/CD & DevOps', skills: ['Docker', 'Jenkins', 'GitLab', 'Kafka'] },
    { icon: 'check', color: 'pink', title: 'QA & Testing', skills: ['Postman', 'Playwright', 'JUnit', 'Jasmine', 'Lighthouse', 'Kali Linux', 'OWASP ZAP', 'Semgrep', 'Gitleaks'] }
  ].filter(category => category.skills.length > 0);

  readonly otherSkills = ['Microservices', 'MVC', 'SOLID', 'LLM', 'RAG', 'OCR', 'API OpenAI', 'Power BI', 'Pandas', 'ETL', 'Swagger', 'Jira', 'VS Code', 'IntelliJ', 'PyCharm'];
}
