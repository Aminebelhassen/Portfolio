import { inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  readonly i18n = inject(I18nService);
  // Disable the link until its address is completed.
  placeholderLink(event: Event): void {
    const link = event.currentTarget as HTMLAnchorElement;
    if (link.getAttribute('href') === '[A compléter]') event.preventDefault();
  }

  formMessage = '';
  // Validation locale uniquement, sans envoi.
  submitForm(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    if (form.reportValidity()) this.formMessage = 'Formulaire valide. L’envoi nécessite la connexion à un service de contact.';
  }
}
