import { inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html'
})
export class SkillsComponent {
  readonly i18n = inject(I18nService);}
