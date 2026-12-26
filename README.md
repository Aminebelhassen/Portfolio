# Portfolio Angular

Portfolio bilingue FR/EN en Angular standalone et CSS natif. Les informations communes (nom, contacts, CV, badge de l’accueil `experienceBadge`) sont dans `src/app/profile.ts` ; le contenu de chaque section est dans le fichier `.component.ts` correspondant de `src/app/components/`. Les projets se renseignent dans `src/app/projects.data.ts` : une section Projets vide reste masquée. Les CV sont dans `public/CV`. Les styles partagés sont dans `src/styles.css`.

## Lancer en local

Prérequis : Node.js 20.19+ ou 22.12+ et npm.

```bash
npm install
npx ng serve
```

Ouvrez l’adresse locale indiquée par Angular. La compilation de production utilise :

```bash
npx ng build --configuration production --base-href /portfolio/
```

`npm run build:pages` lance cette compilation puis copie `index.html` vers `404.html` dans `dist/portfolio/browser`. La page utilise des ancres et ne nécessite pas de routeur.

## Langues et contenu

Le sélecteur de la navigation permet de choisir EN ou FR sans recharger la page. L’anglais est utilisé par défaut ; le choix enregistré dans `localStorage` est repris au chargement suivant. Un texte sans traduction dans le dictionnaire s’affiche tel quel dans les deux langues.

Les traductions anglaises sont dans `src/app/i18n/translations.ts` et la langue active est gérée par `src/app/i18n/i18n.service.ts`. Pour ajouter un libellé, ajoutez au dictionnaire une entrée dont la clé est le texte français et la valeur le texte anglais, puis utilisez `i18n.t('Texte français')` dans le composant ou son template.

Les anciennes entrées Expertise et Compétences pointaient vers le même contenu : la navigation conserve un seul lien vers la section Compétences Techniques / Technical Skills. Le logo a été retiré de la navigation, du pied de page et du favicon ; seule la marque texte « MAB. » reste dans la navigation.

## Photo

Le fichier est `public/profil.png`. Angular copie `public/` vers `/assets/` ; le hero utilise `assets/profil.png` et `src/index.html` contient `<base href="/">`. La cause observée était le SVG de secours, resté visible au-dessus de la photo : la propriété `hidden` ne le masquait pas dans ce rendu. Son affichage est maintenant contrôlé explicitement par `display` et ne s’active qu’en cas d’erreur. Le cadre est carré et la photo le remplit avec `object-fit: cover`. Après une modification des assets, relancez `ng serve`.

## Déployer sur GitHub Pages

1. Créez un dépôt public nommé exactement `portfolio`.
2. Envoyez le projet, y compris `package-lock.json`, sur la branche `main`.
3. Dans **Settings → Pages → Build and deployment**, choisissez **GitHub Actions** comme source.
4. Chaque push sur `main` lance `.github/workflows/deploy.yml`. Vérifiez son résultat dans **Actions**. Le site est servi sous `https://<username>.github.io/portfolio/`, d’où `--base-href /portfolio/` ; les chemins d’assets ne doivent pas commencer par `/`.

Le bouton « Envoyer un message » ouvre la messagerie du visiteur.

Pour vérifier la photo localement :

1. Lancez `npm install`, puis `npx ng serve --host 127.0.0.1 --port 4200`.
2. Ouvrez `http://localhost:4200/assets/profil.png` : le navigateur doit afficher directement la photo. Si elle est absente ou si une réponse 404 apparaît, vérifiez le nom exact `public/profil.png`, la configuration `assets` de `angular.json`, puis redémarrez le serveur Angular.
3. Ouvrez `http://localhost:4200/` : la photo doit remplir le cadre circulaire. Le chemin résolu est `/assets/profil.png` ; un avatar SVG s’affiche uniquement si le chargement échoue.
4. Pour vérifier la version compilée, lancez `npm run build:pages` puis vérifiez le fichier `dist/portfolio/browser/assets/profil.png`.

