import { inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  readonly i18n = inject(I18nService);
  // Disable the link until its address is completed.
  placeholderLink(event: Event): void {
    const link = event.currentTarget as HTMLAnchorElement;
    if (link.getAttribute('href') === '[A compléter]') event.preventDefault();
  }
}
