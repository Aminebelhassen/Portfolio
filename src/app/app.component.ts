import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { CodeBackgroundComponent } from './components/code-background/code-background.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { EducationComponent } from './components/education/education.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { AcademicProjectsComponent } from './components/academic-projects/academic-projects.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CodeBackgroundComponent, NavbarComponent, HeroComponent, ExperienceComponent, EducationComponent, CertificationsComponent, ProjectsComponent, AcademicProjectsComponent, SkillsComponent, ContactComponent, FooterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  // Shared observer; show elements immediately if unavailable.
  ngAfterViewInit(): void {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { elements.forEach(element => element.classList.add('visible')); return; }
    this.observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); this.observer?.unobserve(entry.target); }
    }), { threshold: 0.1 });
    elements.forEach(element => this.observer?.observe(element));
  }
  ngOnDestroy(): void { this.observer?.disconnect(); }
}
