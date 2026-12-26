import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROJECTS } from '../../projects.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  readonly i18n = inject(I18nService);
  readonly projects = PROJECTS;
}
