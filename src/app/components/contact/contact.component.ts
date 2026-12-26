import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE, activeUrl } from '../../profile';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PROFILE;
  readonly cvHref = activeUrl(PROFILE.cvUrl);
}
