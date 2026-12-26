import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE } from '../../profile';
import { CvMenuComponent } from '../cv-menu/cv-menu.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CvMenuComponent],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PROFILE;
}
