import { inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
﻿import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  readonly i18n = inject(I18nService);
  // Le SVG reste visible si la photo est absente.
  profileFailed = false;
  // Disable the link until its address is completed.
  placeholderLink(event: Event): void {
    const link = event.currentTarget as HTMLAnchorElement;
    if (link.getAttribute('href') === '[A compléter]') event.preventDefault();
  }
}


