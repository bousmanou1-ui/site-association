# Site Internet de l'association : mode d'emploi

Ce dossier est le site complet. Il fonctionne chez n'importe quel hébergeur web : pas de base de données,
pas de logiciel à installer. Il est en français et en anglais, et se lit sur téléphone comme sur ordinateur.

## Ce que contient le dossier

| Fichier | À quoi il sert | À modifier ? |
| --- | --- | --- |
| `config.js` | Nom, adresse, téléphone, WhatsApp, courriel, récépissé | **Oui, avant la mise en ligne** |
| `photos/galerie.js` | La liste des photos de la galerie | Oui, à chaque nouvelle photo |
| `photos/` | Les photos elles-mêmes | Oui |
| `index.html` | Les textes du site en français | Seulement pour changer un texte |
| `assets/site.js` | Les textes anglais et le fonctionnement | Seulement pour changer un texte anglais |
| `assets/style.css` | Couleurs et mise en page | Non |
| `favicon.png`, `partage.png`, `assets/afiph-embleme.png` | Icône de l'onglet, image de partage, emblème de l'en-tête | Non |
| `logo/` | Le logo de l'AFIPH (complet, emblème seul, original) | Non |

Pour modifier un fichier, ouvrez-le avec un éditeur de texte (Bloc-notes, ou le gestionnaire de fichiers de
l'hébergeur), jamais avec Word.

## 1. Remplir les coordonnées (`config.js`)

Remplacez le texte entre guillemets, par exemple :

```js
window.SITE = {
  nom: "Nom de l'association",
  adresse: "Quartier, ville, Cameroun",
  telephone: "+237 6XX XX XX XX",
  whatsapp: "+237 6XX XX XX XX",
  courriel: "contact@votre-domaine.org",
  recepisse: "N° ... du ..., préfecture de ..."
};
```

- Tant que le nom, l'adresse, le téléphone et le courriel ne sont pas tous remplis, un bandeau
  « Version de travail » reste affiché en haut du site.
- Avec un numéro WhatsApp, un bouton vert « Écrire sur WhatsApp » apparaît dans la partie Contact.
- **Formulaire de contact :** il ouvre la messagerie du visiteur avec le message déjà rédigé, adressé au
  `courriel` indiqué. Sans courriel, il ouvre WhatsApp. Il ne passe par aucun service extérieur.

## 2. Ajouter des photos de formations et d'ateliers

1. Réduisez la photo : 1600 pixels de large au plus, moins de 500 Ko. Sur téléphone, une application
   comme « Photo & Picture Resizer » le fait ; sur ordinateur, le logiciel Photos ou Paint.
2. Donnez-lui un nom simple, sans accent ni espace : `couture-janvier-2027.jpg`.
3. Mettez-la dans le dossier `photos`.
4. Dans `photos/galerie.js`, ajoutez une ligne entre les crochets, **les plus récentes en haut** :

```js
window.GALERIE = [
  { fichier: "couture-janvier-2027.jpg", type: "formation", fr: "Cours de couture", en: "Sewing class" },
  { fichier: "atelier-menuiserie.jpg", type: "atelier", fr: "Atelier de menuiserie", en: "Carpentry workshop" },
];
```

- `type` vaut `"formation"` ou `"atelier"` : cela sert aux filtres de la galerie.
- Chaque ligne finit par une virgule. Si la galerie reste vide après une modification, une virgule ou
  un guillemet manque.
- **Droit à l'image :** gardez l'accord écrit des personnes photographiées, et des parents pour les enfants.

## 3. Actualités, témoignages, équipe et partenaires

- **Équipe :** mettez les photos dans le dossier `equipe` (facultatif : sans photo, les initiales s'affichent),
  puis ajoutez une ligne par personne dans `equipe/equipe.js`, sur le modèle indiqué en haut du fichier.
- **Partenaires :** mettez les logos dans le dossier `partenaires`, puis ajoutez une ligne par partenaire dans
  `partenaires/partenaires.js`. Le type vaut `"financier"`, `"technique"` ou `"institutionnel"`.
- **Actualités :** ajoutez un bloc par nouvelle dans `actualites/actualites.js` (date, titre, texte, et leur
  traduction anglaise si vous l'avez), avec la photo éventuelle dans le dossier `actualites`. Les plus récentes
  s'affichent en premier ; un texte long se replie avec « Lire la suite ».
- **Événements à venir :** ajoutez un bloc par événement dans `evenements/evenements.js` (date, heure, lieu, titre,
  description). Les événements passés disparaissent d'eux-mêmes du site.
- **Vidéos :** ajoutez un bloc par vidéo dans `videos/videos.js`, avec un lien YouTube (la vidéo s'affiche dans le
  site et ne se charge qu'à la lecture) ou Facebook, ou un fichier MP4 court mis dans le dossier `videos`.
- **Blog :** un bloc par article dans `blog/blog.js` (titre, catégorie, auteur, date, chapeau, texte entre accents graves `` ` ``).
  Les photos d'illustration vont dans le dossier `blog`. Le modèle est expliqué en haut du fichier.
- **Boutique :** mettez les photos dans le dossier `boutique` et ajoutez un bloc par produit dans `boutique/boutique.js`
  (nom, prix en FCFA, filière, statut disponible / sur commande / épuisé). Les commandes arrivent par WhatsApp
  sur le numéro « whatsapp » de config.js ; rien n'est payé en ligne.
- **Réalisations des apprenants :** mettez les photos dans le dossier `realisations` et ajoutez un bloc par œuvre
  dans `realisations/realisations.js` (titre, filière, prénom, « commande » pour afficher un bouton WhatsApp).
- **Témoignages :** ajoutez un bloc par témoignage dans `temoignages/temoignages.js` (nom ou prénom, qui est la
  personne, ses mots en français et en anglais), avec la photo éventuelle dans le dossier `temoignages`.
  Uniquement avec l'accord de la personne.
- **Questions fréquentes :** modifiez ou complétez `faq/faq.js` (question et réponse, en français et en anglais).
- Tant qu'une liste est vide, le site affiche un message « bientôt » à la place.
- Demandez l'accord des personnes et des organisations avant de publier leur nom, leur photo ou leur logo.

## 4. Dons par Orange Money et MTN Mobile Money

Dans `config.js`, remplissez `dons_orange`, `dons_mtn` (les numéros) et `dons_orange_nom`, `dons_mtn_nom`
(le nom que le donateur voit s'afficher avant de valider). Utilisez de préférence des numéros au nom de
l'association. Le bouton « Envoyer sur WhatsApp » utilise le numéro `whatsapp`. Tant qu'un numéro est vide,
la carte affiche « Numéro bientôt disponible ».

## 5. Réseaux sociaux et partage

Dans `config.js`, remplissez `reseaux` avec l'adresse complète de chaque page de l'AFIPH (Facebook, chaîne
WhatsApp, YouTube, TikTok, Instagram, LinkedIn, X). Seuls les réseaux remplis s'affichent, dans la section
« Suivez-nous » et en bas de page. Une fois le site en ligne, mettez son adresse dans `adresse_site` : c'est
elle que partagent les boutons « Partager sur WhatsApp / Facebook ».

## 6. Lettre d'information

- **Inscriptions :** le bouton « S'inscrire par WhatsApp » envoie la demande au numéro `whatsapp` de `config.js`
  (et « S'inscrire par courriel » à l'adresse `courriel`, si elle est remplie). Si `reseaux.whatsapp` contient
  l'adresse d'une chaîne WhatsApp, un bouton « Rejoindre la chaîne » s'ajoute.
- **Envoi :** collez le texte de la lettre dans votre chaîne ou vos listes de diffusion WhatsApp, ou dans un courriel.
- **Archive :** ajoutez chaque lettre parue dans `lettres/lettres.js` pour qu'elle reste lisible sur le site.

## 7. Adhésion

Le formulaire « Demande d'adhésion » envoie la demande (nom, téléphone, ville, profil, motivation) au numéro
`whatsapp` de `config.js`, ou par courriel si `courriel` est rempli. Indiquez le montant de la cotisation dans
`cotisation` et `cotisation_en` quand il sera fixé par les statuts ; vide, le site dit qu'il sera communiqué
lors de la demande.

## 8. Partenariats avec les entreprises

Le formulaire « Proposer un partenariat » (entreprise, secteur, contact, téléphone, ville, formes de partenariat
qui l'intéressent, message) envoie la proposition au numéro `whatsapp` de `config.js`, ou par courriel si
`courriel` est rempli.

## 9. Mettre le site en ligne

Choisissez **une** de ces solutions.

### A. Netlify Drop : gratuit, en 2 minutes, depuis un ordinateur

1. Allez sur `https://app.netlify.com/drop` et créez un compte gratuit.
2. Faites glisser le dossier `site-association` entier dans la page.
3. Le site est en ligne à une adresse du type `nom-au-hasard.netlify.app`, que vous pouvez renommer.
   Pour une mise à jour, refaites glisser le dossier dans la page du site (onglet « Deploys »).

### B. GitHub Pages : gratuit, mises à jour possibles depuis un téléphone

1. Créez un dépôt GitHub (par exemple `site-association`) et envoyez-y le **contenu** du dossier.
2. Dans le dépôt : Settings › Pages › « Deploy from a branch » › branche `main`, dossier `/ (root)`.
3. Le site est en ligne à `https://votre-compte.github.io/site-association/`.
   Pour ajouter une photo : « Add file › Upload files » dans le dossier `photos`, puis modifiez
   `photos/galerie.js` avec le crayon.

### C. Hébergeur payant avec votre propre nom de domaine

Un nom comme `votre-association.org` ou `.cm` inspire plus confiance aux bailleurs. Chez un hébergeur
mutualisé (offre avec « cPanel » ou « gestionnaire de fichiers ») :

1. Achetez le nom de domaine et l'hébergement le plus simple : ce site est tout petit.
2. Ouvrez le gestionnaire de fichiers, entrez dans le dossier `public_html` (ou `www`).
3. Envoyez-y le **contenu** du dossier (`index.html` doit être directement dans `public_html`).
4. Activez le certificat HTTPS gratuit (souvent appelé « SSL » ou « Let's Encrypt »).

Netlify et GitHub Pages acceptent aussi un nom de domaine acheté ailleurs.

### Après la mise en ligne

- Si l'adresse du site change (nom de domaine), modifiez dans `index.html` l'adresse de l'image de partage, par exemple
  `content="https://votre-association.org/partage.png"` : l'image s'affichera alors quand le lien est
  partagé sur WhatsApp ou Facebook.
- Ouvrez le site sur un téléphone, touchez **EN**, puis **A++**, et envoyez-vous un message avec le
  formulaire pour vérifier que tout marche.

## Essayer le site sans Internet

Double-cliquez sur `index.html` : il s'ouvre dans le navigateur, galerie comprise.
Seule la police d'écriture vient d'Internet ; sans connexion, une police proche la remplace.
