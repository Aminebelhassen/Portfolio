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
    { color: 'blue', title: '[A completer]', issuer: '[A completer]', year: '[A completer]' },
    { color: 'purple', title: '[A completer]', issuer: '[A completer]', year: '[A completer]' },
    { color: 'cyan', title: '[A completer]', issuer: '[A completer]', year: '[A completer]' }
  ];

  // Texte du bloc « Formation continue ».
  readonly continuousLearning = '[A completer]';
}
