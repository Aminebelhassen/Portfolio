// Informations partagées par l'accueil, la navigation, le contact et le pied de page.
export const PROFILE = {
  firstName: 'Mohamed Amine',
  lastName: 'Belhassen',
  title: 'Testeur QA | Expérience en développement Full Stack',
  description: 'Testeur QA avec une expérience en développement Full Stack, diplômé en Business Intelligence (FSEG Nabeul). Chez Mosofty, où j’ai débuté en stage, je travaille sur une plateforme CRM intelligente (microservices, IA et BI). Ma maîtrise d’Angular, Spring Boot et Flask m’aide à comprendre le code et à assurer la qualité par des tests fonctionnels, automatisés et de sécurité. Rigoureux et curieux, je souhaite évoluer dans le domaine du test logiciel.',
  location: 'Tunis, Tunisie',
  email: 'belhssanamin@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohamed-amine-belhassen-7755452a4/',
  github: 'https://github.com/Aminebelhassen',
  // Mettre true une fois academic-projects.component.ts rempli : la section et son lien réapparaissent.
  showAcademicProjects: false,
  // Fichiers de public/CV : respecter la casse, sans "/" au début (base-href /Portfolio/).
  cvFr: 'assets/CV/CV_Amine_FR.pdf',
  cvEn: 'assets/CV/CV_Amine_EN.pdf'
};

/** Renvoie null tant que l'adresse n'est pas renseignée : le lien reste alors inactif. */
export function activeUrl(url: string): string | null {
  return url && !url.startsWith('[') ? url : null;
}
