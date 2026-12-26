import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE, activeUrl } from '../../profile';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PROFILE;
  readonly cvHref = activeUrl(PROFILE.cvUrl);
  // Le SVG de secours s'affiche si la photo est absente.
  profileFailed = false;
}
