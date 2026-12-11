# Mes locations

Outil gratuit pour suivre la location de logements d'habitation (loi du 6 juillet 1989) : loyers, quittances, révision, charges, dépôt de garantie, rappels et aide à la déclaration d'impôts.

Ouvrir l'outil : https://matthiasboutboul.github.io/mes-locations/

Les données saisies restent dans le navigateur de la personne qui l'utilise : rien n'est envoyé ailleurs. Pensez à faire une sauvegarde depuis l'onglet « Sauvegarde ».

## Lire un bail en PDF

Dans la fiche d'un logement, le bouton « Lire le bail (PDF) » lit le bail et remplit les cases : propriétaire, locataire, adresse, loyer, charges, dépôt de garantie, dates, durée, révision (IRL), classe énergie. Chaque case remplie indique la page du bail où l'information a été trouvée, pour la vérifier avant d'enregistrer. Les baux scannés sont lus aussi (reconnaissance du texte).

Un bail imprimé rempli à la main (formulaire papier) ne peut pas être lu : la reconnaissance du texte ne lit pas l'écriture manuscrite. L'outil le reconnaît, le dit, et ne remplit aucune case plutôt que de mettre de fausses informations.

La lecture se fait entièrement dans le navigateur, avec des logiciels libres hébergés ici (dossier `vendor/`, voir `vendor/LISEZMOI.txt`) : le PDF n'est envoyé à aucun service.

- `js/bail-pdf.js` : lecture du PDF (pdf.js) et des pages scannées (Tesseract) ;
- `js/lecture-bail.js` : repérage des renseignements dans le texte du bail.

Pour vérifier le lecteur après une modification : `node outils/essais-lecture/noter.js` (et `--controle`, `--pieges`, `--inhabituels`). Ces essais utilisent uniquement des baux fictifs, avec les bonnes réponses : n'y mettez jamais un vrai bail, car ce dépôt est public.
