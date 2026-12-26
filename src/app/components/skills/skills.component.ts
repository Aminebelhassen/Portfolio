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
    { icon: 'code', color: 'blue', title: 'Langages de programmation', skills: ['[A completer]'] },
    { icon: 'layers', color: 'purple', title: 'Frameworks', skills: ['[A completer]'] },
    { icon: 'database', color: 'green', title: 'Bases de données', skills: ['[A completer]'] },
    { icon: 'refresh', color: 'orange', title: 'CI/CD & DevOps', skills: ['[A completer]'] },
    { icon: 'cloud', color: 'cyan', title: 'Cloud & Infrastructure', skills: ['[A completer]'] },
    { icon: 'check', color: 'pink', title: 'QA & Testing', skills: ['[A completer]'] }
  ];

  readonly otherSkills = ['[A completer]', '[A completer]', '[A completer]'];
}
