import { Injectable, signal } from '@angular/core';
import { EN } from './translations';

type Language = 'fr' | 'en';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Language>('en');

  constructor() {
    // Le stockage peut être indisponible en navigation privée ou restrictive.
    try { if (localStorage.getItem('portfolio-language') === 'fr') this.lang.set('fr'); } catch { /* EN par défaut */ }
    this.updateDocument();
  }

  setLanguage(lang: Language): void {
    this.lang.set(lang);
    try { localStorage.setItem('portfolio-language', lang); } catch { /* choix valable pour la session */ }
    this.updateDocument();
  }

  t(text: string): string { return this.lang() === 'en' ? (EN[text] ?? text) : text; }

  private updateDocument(): void {
    document.documentElement.lang = this.lang();
    document.title = this.lang() === 'en' ? 'Portfolio | Full-Stack Developer & QA Engineer' : 'Portfolio | Développeur Full-Stack & QA Engineer';
  }
}

