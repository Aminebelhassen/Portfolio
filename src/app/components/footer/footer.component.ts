import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE } from '../../profile';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PROFILE;
}
