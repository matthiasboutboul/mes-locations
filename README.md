# Mes locations

Outil gratuit pour suivre la location de logements d'habitation (loi du 6 juillet 1989) : loyers, quittances, révision, charges, dépôt de garantie, rappels et aide à la déclaration d'impôts.

Ouvrir l'outil : https://matthiasboutboul.github.io/mes-locations/

Les données saisies restent dans le navigateur de la personne qui l'utilise : rien n'est envoyé ailleurs. Pensez à faire une sauvegarde depuis l'onglet « Sauvegarde ».

Un loyer payé en plusieurs fois se note versement par versement (onglet « Loyers », bouton « Autre versement ») : le reçu et la quittance listent chaque versement.

## Lire le bail

Dans la fiche d'un logement, le bouton « Lire le bail » lit le bail et remplit les cases : propriétaire, locataire, adresse, loyer, charges, dépôt de garantie, dates, durée, révision (IRL), classe énergie. Chaque case remplie indique la page du bail où l'information a été trouvée, pour la vérifier avant d'enregistrer.

Le bail peut être :

- un PDF, tapé ou scanné (reconnaissance du texte), y compris un formulaire PDF rempli à l'écran ;
- des photos des pages (une photo par page, choisies ensemble) ;
- un document Word (.docx) ou OpenDocument (.odt), ou un fichier texte ;
- du texte collé (depuis un e-mail, par exemple).

Une page scannée ou photographiée à l'envers ou de côté est remise dans le bon sens. Si un PDF scanné contient un texte incrusté faux, le bouton « Relire comme un scan » relit l'image des pages.

Un bail imprimé rempli à la main (formulaire papier) ne peut pas être lu : la reconnaissance du texte ne lit pas l'écriture manuscrite. L'outil le reconnaît, le dit, et ne remplit aucune case plutôt que de mettre de fausses informations.

La lecture se fait entièrement dans le navigateur, avec des logiciels libres hébergés ici (dossier `vendor/`, voir `vendor/LISEZMOI.txt`) : le bail n'est envoyé à aucun service.

- `js/bail-pdf.js` : lecture du PDF (pdf.js), des pages scannées et des photos (Tesseract), des documents Word et OpenDocument ;
- `js/lecture-bail.js` : repérage des renseignements dans le texte du bail.

Pour vérifier le lecteur après une modification : `node outils/essais-lecture/noter.js` (et `--controle`, `--pieges`, `--inhabituels`). Ces essais utilisent uniquement des baux fictifs, avec les bonnes réponses : n'y mettez jamais un vrai bail, car ce dépôt est public.
