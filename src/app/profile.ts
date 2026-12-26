// Informations partagées par l'accueil, la navigation, le contact et le pied de page.
export const PROFILE = {
  // Badge au-dessus du nom : écrire ici la durée d'expérience. Vide pour l'instant.
  experienceBadge: '',

  firstName: 'Mohamed Amine',
  lastName: 'Belhassen',
  title: 'Développeur Full-Stack & QA Engineer',
  description: '[A completer]',
  location: 'Tunis, Tunisie',
  email: 'belhssanamin@gmail.com',
  phone: '+216 25 840 698',
  linkedin: 'https://www.linkedin.com/in/mohamed-amine-belhassen-7755452a4/',
  github: 'https://github.com/Aminebelhassen',
  // Placer le fichier dans public/ puis écrire par exemple 'assets/cv.pdf'.
  cvUrl: '[A completer]'
};

/** Renvoie null tant que l'adresse n'est pas renseignée : le lien reste alors inactif. */
export function activeUrl(url: string): string | null {
  return url && !url.startsWith('[') ? url : null;
}
