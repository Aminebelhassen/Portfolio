import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-certifications',
  standalone: true,
  templateUrl: './certifications.component.html'
})
export class CertificationsComponent {
  readonly i18n = inject(I18nService);

  // issuer et year sont facultatifs : ils ne figurent pas dans le CV.
  readonly certifications: { color: string; title: string; issuer?: string; year?: string }[] = [
    { color: 'blue', title: 'Microsoft PowerPoint 2019 Associate' },
    { color: 'purple', title: 'Learning Data Analytics Foundations' },
    { color: 'green', title: 'Les fondements de la programmation' },
    { color: 'cyan', title: 'English Language Training Programme (A2)' }
  ];

  // Texte du bloc « Formation continue », masqué tant qu'il est vide.
  readonly continuousLearning: string = '';
}
