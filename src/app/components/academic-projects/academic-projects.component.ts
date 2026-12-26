import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE, activeUrl } from '../../profile';

@Component({
  selector: 'app-academic-projects',
  standalone: true,
  templateUrl: './academic-projects.component.html'
})
export class AcademicProjectsComponent {
  readonly i18n = inject(I18nService);
  readonly activeUrl = activeUrl;
  readonly visible = PROFILE.showAcademicProjects;

  readonly projects = [
    { color: 'purple', title: '[A completer]', year: '[A completer]', description: '[A completer]', technologies: ['[A completer]'], demo: '[A completer]', github: '[A completer]' },
    { color: 'cyan', title: '[A completer]', year: '[A completer]', description: '[A completer]', technologies: ['[A completer]'], demo: '[A completer]', github: '[A completer]' },
    { color: 'pink', title: '[A completer]', year: '[A completer]', description: '[A completer]', technologies: ['[A completer]'], demo: '[A completer]', github: '[A completer]' }
  ];
}
