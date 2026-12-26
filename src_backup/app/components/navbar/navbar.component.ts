import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

type Lang = 'en' | 'fr';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
  currentLang: Lang = 'en';
  isDark = true;
  langOpen = false;

  private dict: Record<Lang, Record<string, string>> = {
    en: {
      'nav.home': 'Home',
      'nav.experience': 'Experience',
      'nav.education': 'Education',
      'nav.certifications': 'Certifications',
      'nav.projects': 'Projects',
      'nav.academic': 'Academic Projects',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
    },
    fr: {
      'nav.home': 'Accueil',
      'nav.experience': 'Expérience',
      'nav.education': 'Formation',
      'nav.certifications': 'Certifications',
      'nav.projects': 'Projets',
      'nav.academic': 'Projets Académiques',
      'nav.skills': 'Compétences',
      'nav.contact': 'Contact',
    },
  };

  constructor() {
    const savedLang = localStorage.getItem('lang');
    if (savedLang === 'fr' || savedLang === 'en') {
      this.currentLang = savedLang;
    }
    document.documentElement.lang = this.currentLang;

    this.isDark = localStorage.getItem('theme') !== 'light';
    this.applyTheme();
  }

  get otherLang(): Lang {
    return this.currentLang === 'en' ? 'fr' : 'en';
  }

  flag(lang: Lang): string {
    return `https://flagcdn.com/w40/${lang === 'en' ? 'gb' : 'fr'}.png`;
  }

  toggleLangMenu(event: Event) {
    event.stopPropagation();
    this.langOpen = !this.langOpen;
  }

  @HostListener('document:click')
  closeLangMenu() {
    this.langOpen = false;
  }

  setLang(lang: Lang) {
    this.currentLang = lang;
    this.langOpen = false;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  applyTheme() {
    document.body.classList.toggle('dark-theme', this.isDark);
  }

  t(key: string): string {
    return this.dict[this.currentLang][key] ?? key;
  }
}