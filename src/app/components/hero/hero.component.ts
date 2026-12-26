import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE } from '../../profile';
import { CvMenuComponent } from '../cv-menu/cv-menu.component';
import { PROJECTS } from '../../projects.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CvMenuComponent],
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PROFILE;
  readonly hasProjects = PROJECTS.length > 0;
  // Le SVG de secours s'affiche si la photo est absente.
  profileFailed = false;
}
