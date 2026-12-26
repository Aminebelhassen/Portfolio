import { Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  readonly i18n = inject(I18nService);

  readonly projects = [
    {
      color: 'blue',
      title: 'Module de gestion de projets type Jira',
      description: 'Projets, sprints, backlog, tickets et estimation ; documentation projet et fichiers joints aux tickets ; accès réservé aux membres invités ; notifications de retard par rapport à l’estimation.',
      technologies: ['Angular', 'Spring Boot']
    },
    {
      color: 'green',
      title: 'Module de gestion des congés',
      description: 'Congés payés, sans solde, maladie avec certificat, maternité et paternité, selon les réglementations tunisienne et française.',
      technologies: ['Angular', 'Spring Boot']
    },
    {
      color: 'orange',
      title: 'Formatage CV et matching CV',
      description: 'Extraction des données de CV, avec modification et suppression depuis l’interface Angular ; mise en forme automatique au modèle de la société, avec logo et masquage des coordonnées ; matching et scoring des candidats.',
      technologies: ['Angular', 'Flask', 'OCR', 'LLM', 'RAG', 'Qdrant', 'Elasticsearch']
    }
  ];
}
