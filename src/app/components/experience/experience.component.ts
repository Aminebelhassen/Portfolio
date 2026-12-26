import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

interface Experience {
  icon: string;
  color: string;
  role: string;
  company: string;
  location: string;
  team: string;
  dates: string;
  duration: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html'
})
export class ExperienceComponent {
  readonly i18n = inject(I18nService);

  // Du plus récent au plus ancien. Couleurs : blue, purple, green, orange, cyan, pink.
  readonly experiences: Experience[] = [
    {
      icon: 'code',
      color: 'blue',
      role: '[A completer]',
      company: '[A completer]',
      location: '[A completer]',
      team: '[A completer]',
      dates: '[A completer]',
      duration: '[A completer]',
      description: '[A completer]',
      responsibilities: ['[A completer]'],
      technologies: ['[A completer]']
    },
    {
      icon: 'check',
      color: 'green',
      role: '[A completer]',
      company: '[A completer]',
      location: '[A completer]',
      team: '[A completer]',
      dates: '[A completer]',
      duration: '[A completer]',
      description: '[A completer]',
      responsibilities: ['[A completer]'],
      technologies: ['[A completer]']
    },
    {
      icon: 'briefcase',
      color: 'purple',
      role: '[A completer]',
      company: '[A completer]',
      location: '[A completer]',
      team: '[A completer]',
      dates: '[A completer]',
      duration: '[A completer]',
      description: '[A completer]',
      responsibilities: ['[A completer]'],
      technologies: ['[A completer]']
    }
  ];
}
