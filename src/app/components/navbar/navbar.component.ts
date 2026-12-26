import { Component, HostListener, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { I18nService } from '../../i18n/i18n.service';
import { CvMenuComponent } from '../cv-menu/cv-menu.component';
import { ACADEMIC_PROJECTS, PROJECTS } from '../../projects.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgIf, CvMenuComponent],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  readonly i18n = inject(I18nService);
  readonly hasProjects = PROJECTS.length > 0;
  readonly hasAcademicProjects = ACADEMIC_PROJECTS.length > 0;
  isDark = true;
  menuOpen = false;
  langOpen = false;

  constructor() {
    // Le stockage peut être indisponible en navigation privée ou restrictive.
    try { this.isDark = localStorage.getItem('theme') !== 'light'; } catch { /* sombre par défaut */ }
    this.applyTheme();
  }

  get otherLang(): 'fr' | 'en' {
    return this.i18n.lang() === 'en' ? 'fr' : 'en';
  }

  flag(lang: 'fr' | 'en'): string {
    return `assets/flag-${lang}.png`;
  }

  changeLang(): void {
    this.i18n.setLanguage(this.otherLang);
    this.langOpen = false;
  }

  @HostListener('document:pointerdown', ['$event'])
  closeLang(event: Event): void {
    if (!(event.target as Element).closest('.language-select')) this.langOpen = false;
  }

  // Une méthode void : "menuOpen = false" dans le template annulerait le clic sur les liens.
  closeMenu(event: Event): void {
    // Le bouton CV ouvre son propre menu : la navigation mobile doit rester ouverte.
    if ((event.target as Element).closest('.cv-toggle')) return;
    this.menuOpen = false;
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    try { localStorage.setItem('theme', this.isDark ? 'dark' : 'light'); } catch { /* choix valable pour la session */ }
    this.applyTheme();
  }

  private applyTheme(): void {
    document.body.classList.toggle('dark-theme', this.isDark);
  }
}