import { inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-academic-projects',
  standalone: true,
  templateUrl: './academic-projects.component.html'
})
export class AcademicProjectsComponent {
  readonly i18n = inject(I18nService);}
