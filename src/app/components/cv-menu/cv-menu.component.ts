import { Component, ElementRef, HostListener, Input, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE } from '../../profile';

/** Bouton unique qui propose le CV en français ou en anglais. */
@Component({
  selector: 'app-cv-menu',
  standalone: true,
  templateUrl: './cv-menu.component.html'
})
export class CvMenuComponent {
  /** Version courte (« CV ») pour la barre de navigation. */
  @Input() compact = false;
  readonly i18n = inject(I18nService);
  readonly profile = PROFILE;
  open = false;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // Une méthode void : "open = false" dans le template annulerait le téléchargement.
  close(): void {
    this.open = false;
  }

  // pointerdown : iOS n'émet pas toujours "click" hors des éléments interactifs.
  @HostListener('document:pointerdown', ['$event'])
  closeOutside(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.open = false;
  }

  @HostListener('document:keydown.escape')
  closeWithEscape(): void {
    if (!this.open) return;
    this.open = false;
    this.host.nativeElement.querySelector('button')?.focus();
  }
}
