import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html'
})
export class EducationComponent {
  readonly i18n = inject(I18nService);

  readonly degrees = [
    { color: 'blue', title: '[A completer]', school: '[A completer]', year: '[A completer]' },
    { color: 'purple', title: '[A completer]', school: '[A completer]', year: '[A completer]' }
  ];

  // percent règle la barre de niveau (0 à 100) : elle reste vide tant qu'il vaut 0.
  readonly languages = [
    { name: '[A completer]', level: '[A completer]', percent: 0 },
    { name: '[A completer]', level: '[A completer]', percent: 0 },
    { name: '[A completer]', level: '[A completer]', percent: 0 }
  ];
}
