import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { ACADEMIC_PROJECTS } from '../../projects.data';

@Component({
  selector: 'app-academic-projects',
  standalone: true,
  templateUrl: './academic-projects.component.html'
})
export class AcademicProjectsComponent {
  readonly i18n = inject(I18nService);
  readonly projects = ACADEMIC_PROJECTS;
}
