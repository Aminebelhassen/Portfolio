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

  // percent (0 à 100) est facultatif : la barre de niveau n'apparaît que s'il est renseigné.
  readonly languages: { name: string; level: string; percent?: number }[] = [
    { name: 'Arabe', level: 'langue maternelle' },
    { name: 'Français', level: 'courant' },
    { name: 'Anglais', level: 'A2' }
  ];

  readonly interests = [
    { name: 'Boxe anglaise', detail: 'champion (2019)' },
    { name: 'Street Workout', detail: '3e place, Tunisian Street Workout Association (2020)' }
  ];
}
