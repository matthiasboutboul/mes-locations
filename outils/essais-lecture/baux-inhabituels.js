// Troisième série, plus inhabituelle : notaire, bailleur social, toutes charges comprises, chambre, bail mobilité, professionnel, loyer variable, semestre, ICC ancien, avenant.
module.exports = [
{ n: 'W1 habitation notariée, montants en EUR et en lettres', pages: [
`BAIL D'HABITATION
L'AN DEUX MILLE VINGT-QUATRE, LE DOUZE JUIN,
Par-devant Maître Sylvie ACTE-FICTIF, notaire à NOTAIREVILLE (99960),
A été établi le présent bail d'habitation à la requête de :
Monsieur Arnaud BAILLEUR-NOTARIAL, retraité, demeurant 4 rue de l'Étude 99960 NOTAIREVILLE,
Ci-après dénommé « LE BAILLEUR »,
ET
Madame Chloé LOCATAIRE-NOTARIALE, infirmière, demeurant actuellement 2 rue Provisoire 99961 AILLEURSBOURG,
Ci-après dénommée « LE LOCATAIRE ».
DÉSIGNATION
Dans un immeuble en copropriété situé à NOTAIREVILLE (99960), 11 boulevard de l'Office :
Le lot numéro douze, soit un appartement situé au troisième étage, comprenant trois pièces principales, cuisine, salle de bains, d'une surface habitable de 67,40 m².`,
`DURÉE
Le présent bail est consenti pour une durée de trois années entières et consécutives, à compter du premier juillet deux mille vingt-quatre.
LOYER
Le présent bail est consenti et accepté moyennant un loyer mensuel de SEPT CENT VINGT EUROS (720,00 EUR), payable d'avance le premier jour de chaque mois.
Le locataire versera en outre une provision sur charges de SOIXANTE EUROS (60,00 EUR) par mois, régularisée annuellement.
RÉVISION
Le loyer sera révisé chaque année à la date anniversaire du bail en fonction de l'indice de référence des loyers du premier trimestre deux mille vingt-quatre.
DÉPÔT DE GARANTIE
Le locataire verse ce jour au bailleur la somme de SEPT CENT VINGT EUROS (720,00 EUR) à titre de dépôt de garantie.
PERFORMANCE ÉNERGÉTIQUE
Le logement est classé en catégorie D. Le chauffage est collectif.`],
 e: { type: 'vide', bien: 'appartement', surface: 67.4, pieces: 3, copro: true, chauffage: 'collectif', dpe: 'D', debut: '2024-07-01', duree: 36, loyer: 720, charges: 60, chargesMode: 'provision', jour: 1, depot: 720, clause: true, trim: 1, adresse: /11 boulevard de l'Office/i, bailleur: /BAILLEUR-NOTARIAL/i, locataire: /LOCATAIRE-NOTARIALE/i } },

{ n: 'W2 bailleur social, APL et supplément de loyer', pages: [
`CONTRAT DE LOCATION – LOGEMENT CONVENTIONNÉ
Entre l'OFFICE PUBLIC DE L'HABITAT FICTIF, établissement public, dont le siège est 1 place du Logement Social 99962 HLMVILLE, représenté par son directeur général, ci-après « le bailleur »,
et Monsieur Bilal ALLOCATAIRE, ci-après « le locataire ».
Logement : appartement de type T4, 4 pièces principales, surface habitable 78 m², bâtiment B, 7 allée des Tours 99962 HLMVILLE.
Date d'effet : 1er février 2025. Le présent contrat est conclu pour une durée de trois ans, renouvelable.
Loyer principal mensuel : 452,30 €.
Supplément de loyer de solidarité : néant.
Provision mensuelle pour charges : 98,70 €.
Montant de l'aide personnalisée au logement (APL) versée directement au bailleur : 180,00 €, à déduire.
Reste à payer par le locataire : 371,00 €.
Le loyer est payable à terme échu, avant le 10 du mois suivant.
Le loyer est révisé chaque 1er janvier dans les conditions prévues par la convention APL.
Dépôt de garantie : 452,30 €.
Chauffage collectif. Classe énergie : C.`],
 e: { type: 'vide', bien: 'appartement', surface: 78, pieces: 4, chauffage: 'collectif', dpe: 'C', debut: '2025-02-01', duree: 36, loyer: 452.3, charges: 98.7, chargesMode: 'provision', jour: 10, depot: 452.3, adresse: /7 all[ée]e des Tours/i, bailleur: /OFFICE PUBLIC DE L'HABITAT FICTIF/i, bailleurType: 'societe', locataire: /ALLOCATAIRE/i } },

{ n: 'W3 meublé « toutes charges comprises, dont… »', pages: [
`CONTRAT DE LOCATION MEUBLÉE
Bailleur : Madame Nadia TOUTCOMPRIS, 3 rue du Forfait 99963 GLOBALVILLE.
Locataire : Monsieur Oscar INCLUS.
Désignation : studio meublé de 18 m² situé 9 rue du Forfait 99963 GLOBALVILLE, au 2e étage.
Durée : 1 an à compter du 1er octobre 2025.
Le loyer est de 650 € par mois toutes charges comprises, dont 50 € de charges forfaitaires (eau, électricité, internet).
Payable le 1er de chaque mois. Révision annuelle selon l'IRL du 2e trimestre 2025.
Dépôt de garantie : 1 200 €, soit deux mois de loyer hors charges.`],
 e: { type: 'meuble', bien: 'appartement', surface: 18, pieces: 1, debut: '2025-10-01', duree: 12, loyer: 600, charges: 50, chargesMode: 'forfait', jour: 1, depot: 1200, clause: true, trim: 2, adresse: /9 rue du Forfait/i, bailleur: /TOUTCOMPRIS/i, locataire: /INCLUS/i } },

{ n: 'W4 chambre en colocation, bail individuel', pages: [
`BAIL DE LOCATION MEUBLÉE – COLOCATION (BAIL INDIVIDUEL)
Le bailleur : SCI DES COLOCS FICTIVE, SCI familiale, 5 avenue du Partage 99964 COMMUNVILLE, représentée par M. Paul GÉRANT-FICTIF.
Le locataire : M. Théo CHAMBRE.
Le présent bail porte sur la chambre n° 3, d'une surface de 12 m², dans un appartement meublé de 5 pièces situé 21 avenue du Partage 99964 COMMUNVILLE. Le locataire a l'usage en commun du séjour, de la cuisine et de la salle de bains.
Durée : un an, à compter du 15 septembre 2025.
Loyer mensuel : 450 €, charges forfaitaires : 60 € par mois.
Paiement le 5 de chaque mois. IRL de référence : 2e trimestre 2025.
Dépôt de garantie : 900 €.`],
 e: { type: 'meuble', debut: '2025-09-15', duree: 12, loyer: 450, charges: 60, chargesMode: 'forfait', jour: 5, depot: 900, clause: true, trim: 2, adresse: /21 avenue du Partage/i, bailleur: /COLOCS FICTIVE/i, bailleurType: 'sci', locataire: /CHAMBRE/i } },

{ n: 'W5 dépôt « néant », dates avec des points', pages: [
`CONTRAT DE LOCATION – LOGEMENT NU
Bailleur : M. Yann SANSDEPOT, 8 quai du Zéro 99965 RIENVILLE.
Locataire : Mme Lou GARANTIE-VISALE.
Logement : maison de 3 pièces, surface habitable 72 m², 14 chemin du Rien 99965 RIENVILLE.
Prise d'effet : 01.09.2024. Durée : 3 ans.
Loyer mensuel hors charges : 680 €. Charges : néant.
Dépôt de garantie : néant (garantie Visale).
Le loyer est payable le 1er de chaque mois. Il est révisé le 01.09 de chaque année selon l'IRL du 2e trimestre 2024.
Chauffage électrique. DPE : classe E.`],
 e: { type: 'vide', bien: 'maison', surface: 72, pieces: 3, chauffage: 'elec', dpe: 'E', debut: '2024-09-01', duree: 36, loyer: 680, jour: 1, depot: 0, clause: true, trim: 2, adresse: /14 chemin du Rien/i, bailleur: /SANSDEPOT/i, locataire: /GARANTIE-VISALE/i } },

{ n: 'W6 bail mobilité', pages: [
`BAIL MOBILITÉ (articles 25-12 et suivants de la loi du 6 juillet 1989)
Bailleur : Mme Rita MOBILE-FICTIVE, 2 rue du Départ 99966 GAREVILLE.
Locataire : M. Ugo STAGIAIRE, en stage professionnel.
Logement meublé : appartement de 2 pièces, 35 m², 6 rue du Départ 99966 GAREVILLE.
Durée : 6 mois à compter du 1er mars 2026, non renouvelable.
Loyer : 700 € par mois, charges forfaitaires de 40 €.
Aucun dépôt de garantie ne peut être exigé.`],
 kind: 'mobilite', e: {} },

{ n: 'W7 bail professionnel (médecin)', com: true, pages: [
`BAIL PROFESSIONNEL
(article 57 A de la loi n° 86-1290 du 23 décembre 1986)
Entre : SCI DU CABINET FICTIF, siège 1 place de la Santé 99967 SOINVILLE, ci-après « le Bailleur »,
Et : Docteur Marie MÉDECIN-FICTIF, médecin généraliste, ci-après « le Preneur ».
Désignation : un local à usage exclusivement professionnel de 55 m², 3 place de la Santé 99967 SOINVILLE.
Destination : exercice de la profession de médecin généraliste.
Durée : six ans à compter du 1er janvier 2025.
Loyer : 1 100 € par mois hors charges, payable d'avance le 1er de chaque mois.
Charges : provision de 80 € par mois.
Indexation annuelle selon l'indice des loyers des activités tertiaires (ILAT), indice de base : 3e trimestre 2024.
Dépôt de garantie : 2 200 €.`],
 e: { periode: 'mois', loyer: 1100, charges: 80, chargesMode: 'provision', debut: '2025-01-01', indice: 'ILAT', trim: 3, idxAn: 2024, indexation: 'annuelle', depot: 2200, jour: 1, activite: /m[ée]decin/i, adresse: /3 place de la Sant[ée]/i, bailleur: /CABINET FICTIF/i, locataire: /M[ÉE]DECIN-FICTIF/i }, sans: ['duree'] },

{ n: 'W8 loyer binaire (minimum garanti + % du chiffre d\'affaires)', com: true, pages: [
`BAIL COMMERCIAL – CENTRE COMMERCIAL FICTIF
Bailleur : SAS GALERIE FICTIVE, siège 100 avenue du Centre 99968 MALLVILLE, ci-après le « Bailleur ».
Preneur : SARL MODE FICTIVE, ci-après le « Preneur ».
Locaux : cellule n° 12 de 80 m² dans le centre commercial situé 100 avenue du Centre 99968 MALLVILLE.
Destination : prêt-à-porter féminin et accessoires.
Durée : 10 ans à compter du 1er mars 2025.
Loyer : le loyer est binaire. Il comprend un loyer minimum garanti annuel de 36 000 € HT HC, et un loyer variable égal à 7 % du chiffre d'affaires hors taxes, pour la part excédant le loyer minimum garanti.
Le loyer minimum garanti est payable trimestriellement et d'avance.
Le loyer minimum garanti sera indexé chaque année selon l'ILC, indice de base 4e trimestre 2024.
Les loyers sont soumis à la TVA.
Charges : provision trimestrielle de 2 500 € HT.
Taxe foncière : refacturée au Preneur.
Dépôt de garantie : 9 000 €.`],
 e: { periode: 'trimestre', loyer: 9000, charges: 2500, chargesMode: 'provision', duree: 120, debut: '2025-03-01', indice: 'ILC', trim: 4, idxAn: 2024, indexation: 'annuelle', tva: true, tfLoc: true, depot: 9000, jour: 1, activite: /pr[êe]t-[àa]-porter/i, adresse: /100 avenue du Centre/i, bailleur: /GALERIE FICTIVE/i, locataire: /MODE FICTIVE/i } },

{ n: 'W9 paiement par semestre', com: true, pages: [
`BAIL COMMERCIAL
Bailleur : M. Simon SEMESTRE, demeurant 2 rue des Saisons 99969 DEUXFOISLAN.
Preneur : EURL GARAGE FICTIF, siège 40 route Nationale 99969 DEUXFOISLAN.
Locaux : un atelier de réparation automobile de 300 m² avec cour, 40 route Nationale 99969 DEUXFOISLAN.
Destination : garage, réparation et entretien de véhicules.
Durée : neuf années à compter du 1er avril 2024.
Loyer : 18 000 € par an, hors taxes, payable par semestre et d'avance, les 1er avril et 1er octobre.
TVA : non applicable, le bailleur n'ayant pas opté.
Indexation : tous les trois ans selon l'ILC, indice de base 4e trimestre 2023.
Taxe foncière : à la charge du preneur.
Dépôt de garantie : 4 500 €.`],
 e: { duree: 108, debut: '2024-04-01', indice: 'ILC', trim: 4, idxAn: 2023, indexation: 'triennale', tva: false, tfLoc: true, depot: 4500, activite: /garage/i, adresse: /40 route Nationale/i, bailleur: /SEMESTRE/i, locataire: /GARAGE FICTIF/i }, sans: ['periode', 'loyer'] },

{ n: 'W10 ancien bail, ICC avec valeur, EUR', com: true, pages: [
`BAIL COMMERCIAL
ARTICLE 1ER – PARTIES
Le bailleur : Mme Gisèle ANCIENNE, demeurant 6 rue du Passé 99950 JADISVILLE.
Le preneur : SARL QUINCAILLERIE FICTIVE, siège 15 rue du Passé 99950 JADISVILLE.
ARTICLE 2 – DÉSIGNATION ET DESTINATION
Une boutique et ses dépendances, 15 rue du Passé 99950 JADISVILLE, à usage de quincaillerie, droguerie.
ARTICLE 3 – DURÉE
Le bail est conclu pour 9 années à compter du 1er janvier 2009.
ARTICLE 4 – LOYER
Le loyer annuel est fixé à 9 600 EUR hors taxes, payable par trimestre et d'avance.
ARTICLE 5 – RÉVISION
Le loyer sera révisé tous les trois ans en fonction de l'indice INSEE du coût de la construction. Indice de référence : 4ème trimestre 2008 (1523).
ARTICLE 6 – DÉPÔT DE GARANTIE
Le preneur a versé la somme de 2 400 EUR.`],
 e: { periode: 'trimestre', loyer: 2400, duree: 108, debut: '2009-01-01', indice: 'ICC', trim: 4, idxAn: 2008, indexation: 'triennale', depot: 2400, jour: 1, activite: /quincaillerie/i, adresse: /15 rue du Pass[ée]/i, bailleur: /ANCIENNE/i, locataire: /QUINCAILLERIE FICTIVE/i } },

{ n: 'W11 bail de 12 ans, taxe foncière au bailleur, sans TVA', com: true, pages: [
`BAIL COMMERCIAL DE DOUZE ANS
Entre M. Léo DOUZE, demeurant 12 rue Longue 99951 DURABLEVILLE, ci-après le bailleur,
et la SAS ENTREPÔT FICTIF, siège 3 zone des Docks 99951 DURABLEVILLE, ci-après le preneur.
Objet : un entrepôt de 1 200 m² situé 5 rue des Docks 99951 DURABLEVILLE.
Activité : stockage et logistique.
Le bail est consenti pour une durée de douze ans à compter du 1er juillet 2024.
Le loyer annuel est de 60 000 € hors charges, payable trimestriellement d'avance.
Le bailleur, personne physique, n'est pas assujetti à la TVA ; le loyer est donc payé sans TVA.
Indexation annuelle sur l'ILAT, indice de base : 1er trimestre 2024.
La taxe foncière reste à la charge exclusive du bailleur.
Provision pour charges : 3 000 € par trimestre.
Dépôt de garantie : 15 000 €.`],
 e: { periode: 'trimestre', loyer: 15000, charges: 3000, chargesMode: 'provision', duree: 144, debut: '2024-07-01', indice: 'ILAT', trim: 1, idxAn: 2024, indexation: 'annuelle', tva: false, tfLoc: false, depot: 15000, jour: 1, activite: /stockage/i, adresse: /5 rue des Docks/i, bailleur: /DOUZE/i, locataire: /ENTREP[ÔO]T FICTIF/i } },

{ n: 'W12 avenant : nouveau loyer', com: true, pages: [
`AVENANT N° 2 AU BAIL COMMERCIAL DU 1ER JUIN 2020
Entre la SCI DU MARCHÉ FICTIF, siège 1 place du Marché 99952 FOIREVILLE, ci-après le Bailleur,
et la SARL PRIMEUR FICTIF, siège 4 place du Marché 99952 FOIREVILLE, ci-après le Preneur.
Il est rappelé que, par acte du 1er juin 2020, le Bailleur a donné à bail au Preneur un local commercial situé 4 place du Marché 99952 FOIREVILLE, à usage de primeur, pour neuf années à compter du 1er juin 2020, moyennant un loyer annuel initial de 12 000 € HT.
Les parties conviennent qu'à compter du 1er juin 2026, le loyer annuel est porté à 13 500 € HT, payable mensuellement d'avance le 1er de chaque mois.
Toutes les autres clauses du bail demeurent inchangées.`],
 e: { periode: 'mois', loyer: 1125, activite: /primeur/i, adresse: /4 place du March[ée]/i, bailleur: /MARCH[ÉE] FICTIF/i, locataire: /PRIMEUR FICTIF/i } },

{ n: 'W13 formulaire PDF rempli (valeurs remises après les intitulés)', pages: [
`CONTRAT DE LOCATION - LOGEMENT VIDE
Soumis au titre Ier de la loi n° 89-462 du 6 juillet 1989 tendant à améliorer les rapports locatifs.
I. Désignation des parties
Nom et prénom du bailleur : M. Jean FORMULAIRE
Adresse du bailleur : 4 rue du Modèle, 99990 Testville
Nom et prénom du locataire : Mme Anne CASECOCHEE
Adresse électronique du locataire : anne.casecochee@exemple.invalid
II. Objet du contrat
Adresse du logement : 18 rue des Formulaires, 99990 Testville
☒ Logement vide ☐ Logement meublé
Surface habitable : 52 m²
Nombre de pièces principales : 3
Classe énergie du logement (DPE) : C
III. Date de prise d’effet et durée du contrat
Date de prise d’effet du contrat : 1er avril 2025
Durée du contrat : trois ans
IV. Conditions financières
Montant du loyer mensuel hors charges : 720 euros
Montant de la provision sur charges : 50 euros par mois
Le loyer est payable le 5 de chaque mois
Révision du loyer : le loyer sera révisé chaque année à la date anniversaire du contrat,
selon la variation de l’indice de référence des loyers (IRL) publié par l’INSEE.
Trimestre de référence de l’IRL : 2e trimestre 2024
V. Garanties
Montant du dépôt de garantie : 720 euros
Fait à Testville le 15 mars 2025`],
 e: { type: 'vide', debut: '2025-04-01', duree: 36, loyer: 720, charges: 50, chargesMode: 'provision', depot: 720, jour: 5, trim: 2, dpe: 'C', surface: 52, pieces: 3, ville: /Testville/i, bailleur: /Jean FORMULAIRE/i, bailleurAdr: /4 rue du Mod[èe]le,? 99990 Testville/i, locataire: /Anne CASECOCHEE/i, contact: /anne\.casecochee@exemple\.invalid/i, adresse: /18 rue des Formulaires/i } },

{ n: 'W14 document Word en tableau, cases cochées', pages: [
`CONTRAT DE LOCATION À USAGE D’HABITATION
Soumis au titre Ier de la loi n° 89-462 du 6 juillet 1989 tendant à améliorer les rapports locatifs.
☐ Logement vide    ☒ Logement meublé
Bailleur\tSCI DES TABLEAUX FICTIFS, représentée par M. Hugo GÉRANT
Adresse du bailleur\t9 rue de la Cellule, 99980 Grilleville
Locataire\tM. Paul COLONNE
Téléphone du locataire\t06 98 76 54 32
Adresse du logement\t21 boulevard des Lignes, 99980 Grilleville
Surface habitable\t31 m²
Date de prise d’effet\t1er septembre 2025
Durée du contrat\t1 an
Loyer mensuel hors charges\t540,00 €
Charges (forfait mensuel)\t40,00 €
Dépôt de garantie\t1 080,00 €
Date de paiement\tle 1er de chaque mois
Classe énergie (DPE)\tE
Le loyer est révisé chaque année à la date anniversaire du contrat selon l’indice de référence des loyers (IRL) du 1er trimestre.
Fait à Grilleville, le 20 août 2025.`],
 e: { type: 'meuble', debut: '2025-09-01', duree: 12, loyer: 540, charges: 40, chargesMode: 'forfait', depot: 1080, jour: 1, trim: 1, dpe: 'E', surface: 31, ville: /Grilleville/i, bailleurType: 'sci', bailleur: /TABLEAUX FICTIFS/i, bailleurAdr: /9 rue de la Cellule,? 99980 Grilleville/i, locataire: /Paul COLONNE/i, contact: '06 98 76 54 32', adresse: /21 boulevard des Lignes/i } },
];
