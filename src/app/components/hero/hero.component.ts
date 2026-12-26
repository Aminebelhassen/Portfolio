import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE } from '../../profile';
import { INTERNSHIP_MONTHS, experienceDuration } from '../../experience-duration';
import { CvMenuComponent } from '../cv-menu/cv-menu.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CvMenuComponent],
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PROFILE;
  // Badge : stage + poste actuel, calculé automatiquement.
  readonly experienceDuration = experienceDuration;
  readonly internshipMonths = INTERNSHIP_MONTHS;
  // Le SVG de secours s'affiche si la photo est absente.
  profileFailed = false;
}
