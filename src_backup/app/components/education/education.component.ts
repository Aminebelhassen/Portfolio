import { inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html'
})
export class EducationComponent {
  readonly i18n = inject(I18nService);}
