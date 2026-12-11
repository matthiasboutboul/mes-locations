// Jeu de contrôle : baux fictifs écrits après une première série de corrections, avec d'autres tournures (le lecteur en lisait 93 % ; ses oublis ont été corrigés ensuite).
module.exports = [
{ n: 'V1 habitation, montants doublés en lettres', pages: [
`CONTRAT DE LOCATION D'UN LOGEMENT NON MEUBLÉ
LE BAILLEUR
Madame Odile EXEMPLAIRE, 22 rue du Patron 99980 TESTVILLE
LE(S) LOCATAIRE(S)
Monsieur Paul ESSAYEUR
OBJET
Le bailleur donne en location au locataire un appartement de 3 pièces principales, 2e étage gauche, sis 4 bis rue du Brouillon 99980 TESTVILLE, d'une surface habitable de 58 m².
Le bail commence le 1er mars 2026, pour une durée de trois (3) ans.
Montant du loyer : 690 euros (six cent quatre-vingt-dix euros) par mois.
Charges récupérables : 35 € par mois, payables avec le loyer, sous forme de provisions avec régularisation annuelle.
Le loyer et les charges sont payables d'avance, le 1er de chaque mois.
Révision annuelle au 1er mars selon l'IRL, trimestre de référence : 4e trimestre 2025.
Dépôt de garantie : 690 €.
Chauffage : gaz de ville, chaudière individuelle. Étiquette énergie : D.
Fait à Testville, le 15 février 2026.`],
 e: { type: 'vide', bien: 'appartement', surface: 58, pieces: 3, chauffage: 'chaudiere', dpe: 'D', debut: '2026-03-01', duree: 36, loyer: 690, charges: 35, chargesMode: 'provision', jour: 1, depot: 690, clause: true, trim: 4, adresse: /4 bis rue du Brouillon/i, bailleur: /EXEMPLAIRE/i, locataire: /ESSAYEUR/i, ville: /Testville/i } },

{ n: 'V2 meublé, surface sans « habitable », entrée dans les lieux', pages: [
`LOCATION MEUBLÉE À TITRE DE RÉSIDENCE PRINCIPALE
Propriétaire (bailleur) : M. Victor ÉCHANTILLON, 5 cours Imaginaire 99981 SONGEBOURG.
Locataire : Mme Inès PROTOTYPE.
Le bien loué est un appartement T1 bis meublé, au 4e étage avec ascenseur, 12 rue de l'Ébauche 99981 SONGEBOURG. Surface : 32 m².
Date d'entrée dans les lieux : 15 septembre 2024. Le bail est conclu pour une durée d'une année, reconduite tacitement.
Loyer : 780 € par mois, plus 50 € de charges forfaitaires.
Le loyer est payé par virement au plus tard le 5 de chaque mois.
Il est révisé chaque année selon l'indice de référence des loyers du 2e trimestre 2024.
Dépôt de garantie : 1 560 € (deux mois de loyer hors charges).
Chauffage collectif.`],
 e: { type: 'meuble', bien: 'appartement', pieces: 1, chauffage: 'collectif', debut: '2024-09-15', duree: 12, loyer: 780, charges: 50, chargesMode: 'forfait', jour: 5, depot: 1560, clause: true, trim: 2, adresse: /12 rue de l'[ÉE]bauche/i, bailleur: /[ÉE]CHANTILLON/i, locataire: /PROTOTYPE/i } },

{ n: 'V3 SCI avec mandataire, impasse, fioul, classe G', pages: [
`BAIL D'HABITATION (loi n° 89-462 du 6 juillet 1989)
ENTRE LES SOUSSIGNÉS :
La SCI LES LILAS FICTIFS, société civile immobilière familiale, dont le siège est 1 rue du Siège 99982 PAPIERVILLE, représentée par son mandataire, le Cabinet Gestion Fictive,
ci-après dénommée « le bailleur »,
ET
Monsieur Hervé MAQUETTE et Madame Rose MAQUETTE,
ci-après dénommés « les locataires ».
DÉSIGNATION : maison individuelle de 4 pièces principales, surface habitable 92,5 m², avec garage. Adresse : 4, impasse des Lilas – 99982 PAPIERVILLE.
Chauffage : chaudière au fioul. Diagnostic de performance énergétique : classe G.
DURÉE : 3 ans à compter du 1er décembre 2023.
LOYER : 950 € mensuels hors charges. Provision sur charges : 15 € par mois.
Paiement le 1er du mois.
Le loyer sera révisé chaque année à la date anniversaire du contrat, en fonction de l'IRL du 2e trimestre 2023.
DÉPÔT DE GARANTIE : 950 €.
Fait à Papierville, le 20 novembre 2023.`],
 e: { type: 'vide', bien: 'maison', surface: 92.5, pieces: 4, chauffage: 'chaudiere', dpe: 'G', debut: '2023-12-01', duree: 36, loyer: 950, charges: 15, chargesMode: 'provision', jour: 1, depot: 950, clause: true, trim: 2, adresse: /4, impasse des Lilas/i, bailleur: /LILAS FICTIFS/i, locataire: /MAQUETTE/i, bailleurType: 'sci', ville: /Papierville/i } },

{ n: 'V4 commercial, loyer en principal, terme échu', com: true, pages: [
`BAIL COMMERCIAL – STATUT DES BAUX COMMERCIAUX (articles L. 145-1 et suivants du Code de commerce)
ENTRE :
La société INVEST-FICTION, SA au capital de 500 000 €, dont le siège social est 9 place Centrale 99983 VILLEMODÈLE, ci-après « le BAILLEUR »,
ET :
La société LIBRAIRIE DES PAGES FICTIVES, SARL, dont le siège social est 3 rue des Libraires 99983 VILLEMODÈLE, ci-après « le PRENEUR ».
Le BAILLEUR donne en location au PRENEUR, qui accepte, des locaux commerciaux situés 3 rue des Libraires 99983 VILLEMODÈLE, d'une surface d'environ 120 m².
DESTINATION : librairie, papeterie, vente de jeux de société.
DURÉE : neuf années à compter du 1er janvier 2025.
LOYER : le bail est consenti moyennant un loyer annuel en principal de 42 000 € HT HC, payable trimestriellement à terme échu.
Le loyer est assujetti à la TVA.
INDEXATION : le loyer sera indexé chaque année au 1er janvier sur l'indice des loyers commerciaux ; indice de base : ILC du 3e trimestre 2024.
CHARGES : le PRENEUR versera avec chaque terme une provision sur charges de 2 400 € HT par an.
TAXE FONCIÈRE : elle sera supportée par le PRENEUR.
DÉPÔT DE GARANTIE : 10 500 €.
Fait à Villemodèle, le 10 décembre 2024.`],
 e: { periode: 'trimestre', loyer: 10500, charges: 600, chargesMode: 'provision', duree: 108, debut: '2025-01-01', indice: 'ILC', trim: 3, idxAn: 2024, indexation: 'annuelle', tva: true, tfLoc: true, depot: 10500, activite: /librairie/i, adresse: /3 rue des Libraires/i, bailleur: /INVEST-FICTION/i, locataire: /LIBRAIRIE DES PAGES/i } },

{ n: 'V5 commercial mensuel, non assujetti, date d\'effet numérique', com: true, pages: [
`BAIL COMMERCIAL
Bailleur : Madame Agathe FICTIVE, demeurant 6 rue Calme 99984 BOURG-ESSAI.
Preneur : Monsieur Noé TESTEUR, exerçant sous l'enseigne « Au Thé Fictif », RCS 000 000 004.
Locaux : une boutique avec arrière-boutique, 21 Grand'Rue 99984 BOURG-ESSAI.
Destination : salon de thé – pâtisserie.
Date d'effet : 01/03/2025. Durée : 9 ans.
Loyer : 1 250 euros par mois, payable le 5 de chaque mois.
La bailleresse n'est pas assujettie à la TVA : le loyer est payé sans TVA.
Indexation annuelle selon l'ILC. Indice de référence : ILC du 4e trimestre 2024 (indice 135,30).
Charges : forfait mensuel de 80 euros.
Taxe foncière : le preneur en remboursera le montant au bailleur sur présentation de l'avis d'imposition.
Dépôt de garantie : 2 500 euros.`],
 e: { periode: 'mois', loyer: 1250, charges: 80, chargesMode: 'forfait', duree: 108, debut: '2025-03-01', indice: 'ILC', trim: 4, idxAn: 2024, indexation: 'annuelle', tva: false, tfLoc: true, depot: 2500, jour: 5, activite: /salon de th[ée]/i, bailleur: /AGATHE FICTIVE/i, locataire: /TESTEUR/i } },

{ n: 'V6 bureaux ILAT, révision triennale, dépôt en mois', com: true, pages: [
`BAIL DE LOCAUX À USAGE DE BUREAUX SOUMIS AU STATUT DES BAUX COMMERCIAUX
Entre la SCI BUREAUX FICTIFS, siège 2 avenue du Tertiaire 99985 TOURFICTIVE, ci-après dénommée le Bailleur,
et la SAS CABINET D'ÉTUDES FICTIF, siège 2 avenue du Tertiaire 99985 TOURFICTIVE, ci-après dénommée le Preneur,
il est convenu ce qui suit.
Article 1 – Désignation : bureaux de 90 m² au 3e étage, 2 avenue du Tertiaire 99985 TOURFICTIVE.
Article 2 – Destination : activité de bureau d'études techniques.
Article 3 – Durée : le bail est conclu pour neuf ans, à compter du 1er juin 2024.
Article 4 – Loyer : 2 000 € HT par mois, payable mensuellement d'avance.
Article 5 – Révision : révision triennale légale (article L. 145-38 du Code de commerce), sur la base de l'ILAT du 4e trimestre 2023.
Article 6 – TVA : le Bailleur a opté pour la TVA ; le loyer est majoré de la TVA au taux légal.
Article 7 – Impôts : la taxe foncière et la taxe d'enlèvement des ordures ménagères sont refacturées au Preneur au prorata des surfaces.
Article 8 – Charges : provision de 300 € HT par mois.
Article 9 – Dépôt de garantie : deux mois de loyer HT, soit 4 000 €.`],
 e: { periode: 'mois', loyer: 2000, charges: 300, chargesMode: 'provision', duree: 108, debut: '2024-06-01', indice: 'ILAT', trim: 4, idxAn: 2023, indexation: 'triennale', tva: true, tfLoc: true, depot: 4000, jour: 1, activite: /bureau d'[ée]tudes/i, adresse: /2 avenue du Tertiaire/i, bailleur: /BUREAUX FICTIFS/i, locataire: /CABINET D'[ÉE]TUDES/i } },

{ n: 'V7 habitation ancienne avec « preneur »', pages: [
`BAIL À LOYER
Les parties soussignées :
M. Lucien ANCIENBAIL, propriétaire, demeurant 8 rue du Vieux Puits 99986 VIEUXBOURG (le Bailleur),
et Mlle Jeanne NOUVELLE, étudiante (le Preneur),
conviennent de ce qui suit, conformément à la loi du 6 juillet 1989.
Le Bailleur donne à bail au Preneur, qui accepte, un logement de deux pièces situé 10 rue du Vieux Puits 99986 VIEUXBOURG, à usage d'habitation principale.
Le bail est consenti pour 3 années à compter du 1er novembre 2021.
Il est consenti moyennant un loyer mensuel de 430 €, charges en sus : 20 € par mois à titre de provision.
Le loyer est payable le 1er de chaque mois. Il sera révisé chaque année au 1er novembre selon la variation de l'IRL (3e trimestre 2021).
Un dépôt de garantie de 430 € est versé à la signature.`],
 e: { type: 'vide', pieces: 2, debut: '2021-11-01', duree: 36, loyer: 430, charges: 20, chargesMode: 'provision', jour: 1, depot: 430, clause: true, trim: 3, adresse: /10 rue du Vieux Puits/i, bailleur: /ANCIENBAIL/i, locataire: /NOUVELLE/i } },

{ n: 'V8 pavillon, superficie « environ », PAC, DPE avec kWh', pages: [
`CONTRAT DE LOCATION – LOGEMENT VIDE
Bailleurs : M. et Mme Alain et Brigitte PROPRIÉTÉ, demeurant 30 rue Éloignée 99000 AILLEURS.
Locataires : M. Cédric et Mme Diane LOCATION.
Le logement loué est un pavillon de plain-pied de 4 pièces, d'une superficie de 85 m² environ, avec jardin de 400 m², situé 7 chemin des Essais 99987 CAMPAGNE-FICTIVE.
Le chauffage est assuré par une pompe à chaleur. DPE : C (148 kWh/m²/an).
Prise d'effet du bail : le 1er août 2025. Durée : trois ans.
Loyer mensuel : 1 100 €. Aucune provision pour charges (le locataire souscrit directement ses contrats).
Le loyer est dû le 1er de chaque mois. Révision annuelle selon l'IRL du 1er trimestre 2025.
Dépôt de garantie : un mois de loyer hors charges, soit 1 100 €.
Fait à Aillers, le 20 juillet 2025.`],
 e: { type: 'vide', bien: 'maison', surface: 85, pieces: 4, chauffage: 'pac', dpe: 'C', debut: '2025-08-01', duree: 36, loyer: 1100, jour: 1, depot: 1100, clause: true, trim: 1, adresse: /7 chemin des Essais/i, bailleur: /PROPRI[ÉE]T[ÉE]/i, locataire: /LOCATION/i } },
];
