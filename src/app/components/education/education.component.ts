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
    { color: 'blue', title: 'Licence en Informatique de Gestion, spécialité Business Intelligence', school: 'FSEG Nabeul', year: '2022 – 2026' },
    { color: 'purple', title: 'Baccalauréat en Économie et Gestion', school: 'Lycée Mustapha Kamel, Le Bardo', year: '2021 – 2022' }
  ];

  readonly languages = [
    { name: 'Arabe', level: 'langue maternelle' },
    { name: 'Français', level: 'courant' },
    { name: 'Anglais', level: 'A2' }
  ];
}
