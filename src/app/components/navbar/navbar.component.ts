import { Component, HostListener, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { I18nService } from '../../i18n/i18n.service';
import { PROFILE, activeUrl } from '../../profile';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgIf],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  readonly i18n = inject(I18nService);
  readonly cvUrl = PROFILE.cvUrl;
  readonly cvHref = activeUrl(PROFILE.cvUrl);
  isDark = true;
  menuOpen = false;
  langOpen = false;

  constructor() {
    this.isDark = localStorage.getItem('theme') !== 'light';
    this.applyTheme();
  }

  get otherLang(): 'fr' | 'en' {
    return this.i18n.lang() === 'en' ? 'fr' : 'en';
  }

  flag(lang: 'fr' | 'en'): string {
    return `https://flagcdn.com/w40/${lang === 'en' ? 'gb' : 'fr'}.png`;
  }

  toggleLang(event: Event): void {
    event.stopPropagation();
    this.langOpen = !this.langOpen;
  }

  changeLang(): void {
    this.i18n.setLanguage(this.otherLang);
    this.langOpen = false;
  }

  @HostListener('document:click')
  closeLang(): void {
    this.langOpen = false;
  }

  // Une méthode void : "menuOpen = false" dans le template annulerait le clic sur les liens.
  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    document.body.classList.toggle('dark-theme', this.isDark);
  }
}