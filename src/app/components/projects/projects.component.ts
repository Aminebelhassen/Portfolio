import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { activeUrl } from '../../profile';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  readonly i18n = inject(I18nService);
  readonly activeUrl = activeUrl;

  readonly projects = [
    { color: 'blue', title: '[A completer]', description: '[A completer]', technologies: ['[A completer]'], demo: '[A completer]', github: '[A completer]' },
    { color: 'green', title: '[A completer]', description: '[A completer]', technologies: ['[A completer]'], demo: '[A completer]', github: '[A completer]' },
    { color: 'orange', title: '[A completer]', description: '[A completer]', technologies: ['[A completer]'], demo: '[A completer]', github: '[A completer]' }
  ];
}
