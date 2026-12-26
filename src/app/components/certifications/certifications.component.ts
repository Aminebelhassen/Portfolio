import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-certifications',
  standalone: true,
  templateUrl: './certifications.component.html'
})
export class CertificationsComponent {
  readonly i18n = inject(I18nService);

  readonly certifications = [
    { color: 'blue', title: 'Microsoft PowerPoint 2019 Associate' },
    { color: 'purple', title: 'Learning Data Analytics Foundations' },
    { color: 'cyan', title: 'Les fondements de la programmation' },
    { color: 'green', title: 'English Language Training Programme (A2)' }
  ];
}
