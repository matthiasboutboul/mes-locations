// Baux d'habitation fictifs, formulations variées. « e » = valeurs attendues.
module.exports = [
{ n: 'H1 contrat type ALUR vide', pages: [
`CONTRAT DE LOCATION
(Soumis au titre Ier bis de la loi du 6 juillet 1989 tendant à améliorer les rapports locatifs et portant modification de la loi n° 86-1290 du 23 décembre 1986)
LOCAUX VIDES À USAGE D'HABITATION
I. DÉSIGNATION DES PARTIES
Le présent contrat est conclu entre les soussignés :
Nom et prénom du bailleur : Monsieur Bernard EXEMPLE
Domicile du bailleur : 10 rue des Tests, 99990 FICTIVILLE
Qualité du bailleur : personne physique
désigné (s) ci-après le bailleur ;
Nom et prénom du ou des locataires : Madame Julie ESSAI
désigné (s) ci-après le locataire ;
II. OBJET DU CONTRAT
A. Consistance du logement
Localisation du logement : 25 avenue du Modèle, 3e étage, 99990 FICTIVILLE
Type d'habitat : immeuble collectif
Régime juridique de l'immeuble : copropriété
Période de construction : de 1949 à 1974
Surface habitable : 41,5 m²
Nombre de pièces principales : 2
Modalité de production de chauffage : individuel, électrique
Modalité de production d'eau chaude sanitaire : individuelle`,
`III. DATE DE PRISE D'EFFET ET DURÉE DU CONTRAT
A. Date de prise d'effet du contrat : 01/02/2025
B. Durée du contrat : 3 ans
IV. CONDITIONS FINANCIÈRES
A. Loyer
1° Fixation du loyer initial :
a) Montant du loyer mensuel : 620,00 €
2° Modalités de révision :
a) Date de révision : 1er février
b) Date ou trimestre de référence de l'IRL : 3e trimestre 2024
B. Charges récupérables
1. Modalité de règlement des charges récupérables : Provisions sur charges avec régularisation annuelle
2. Montant des provisions sur charges : 40,00 €
E. Modalités de paiement
Périodicité du paiement : mensuelle
Paiement : à échoir
Date ou période de paiement : le 5 de chaque mois
VI. GARANTIES
Montant du dépôt de garantie de l'exécution des obligations du locataire : 620,00 €
Niveau de performance énergétique du logement : classe D
Fait à Fictiville, le 20 janvier 2025`],
 e: { type: 'vide', bien: 'appartement', surface: 41.5, pieces: 2, copro: true, chauffage: 'elec', dpe: 'D', debut: '2025-02-01', duree: 36, loyer: 620, charges: 40, chargesMode: 'provision', jour: 5, depot: 620, clause: true, trim: 3, adresse: /25 avenue du Mod[èe]le/i, bailleur: /EXEMPLE/i, locataire: /ESSAI/i, bailleurType: 'physique', ville: /Fictiville/i } },

{ n: 'H2 ancien modèle sous seing privé', pages: [
`BAIL D'HABITATION
Entre les soussignés : Monsieur et Madame Henri PROPRIO, demeurant ensemble 5 route de l'Exemple 99991 MODÈLEVILLE, ci-après dénommés « LE BAILLEUR »,
et Monsieur Kevin LOCATAIRE-FICTIF, ci-après dénommé « LE LOCATAIRE »,
il a été convenu et arrêté ce qui suit :
Le bailleur loue au locataire, qui accepte, un appartement de type T3 situé au 1er étage d'un immeuble sis 17 rue de la Maquette, 99991 MODÈLEVILLE, comprenant entrée, séjour, deux chambres, cuisine, salle de bains, WC, d'une superficie habitable de 63 m², ainsi qu'une cave.
Le présent contrat est consenti et accepté pour une durée de trois années entières et consécutives qui commenceront à courir le quinze septembre deux mille vingt-trois pour se terminer le quatorze septembre deux mille vingt-six.
Le présent bail est consenti moyennant un loyer mensuel de sept cent quarante euros (740 €), outre une provision sur charges de cinquante-cinq euros (55 €) par mois, payables d'avance le premier de chaque mois au domicile du bailleur.
Le loyer sera révisé chaque année à la date anniversaire du bail en fonction de la variation de l'indice de référence des loyers publié par l'INSEE. L'indice de référence est celui du deuxième trimestre 2023, soit 140,59.
Le locataire verse ce jour la somme de 740 euros à titre de dépôt de garantie.
Le logement est chauffé par une chaudière individuelle au gaz.
Diagnostic de performance énergétique : étiquette énergie E.
Fait à Modèleville, le 1er septembre 2023.`],
 e: { type: 'vide', bien: 'appartement', surface: 63, pieces: 3, chauffage: 'chaudiere', dpe: 'E', debut: '2023-09-15', duree: 36, loyer: 740, charges: 55, chargesMode: 'provision', jour: 1, depot: 740, clause: true, trim: 2, adresse: /17 rue de la Maquette/i, bailleur: /PROPRIO/i, locataire: /LOCATAIRE-FICTIF/i, ville: /Mod[èe]leville/i } },

{ n: 'H3 meublé étudiant 9 mois, forfait', pages: [
`CONTRAT DE LOCATION MEUBLÉE – BAIL ÉTUDIANT
Bailleur : SCI DU CAMPUS FICTIF, société civile immobilière familiale, siège social 2 place Universitaire 99992 SAVANVILLE, représentée par M. Louis SAVANT, gérant.
Locataire : Mademoiselle Emma ÉTUDIANTE, étudiante.
Objet : location d'un studio meublé de 19 m² (1 pièce principale), situé 8 rue des Écoles, 99992 SAVANVILLE, résidence principale du locataire.
Durée : le bail est conclu pour une durée de 9 mois, du 1er septembre 2025 au 31 mai 2026, sans tacite reconduction (article 25-7 de la loi du 6 juillet 1989).
Loyer : 450 € par mois, charges forfaitaires de 30 € en sus (forfait de charges non régularisable), soit 480 € par mois, payable avant le 5 du mois.
Révision : le loyer pourra être révisé à la date anniversaire selon l'IRL du 2e trimestre.
Dépôt de garantie : 900 € (deux mois de loyer hors charges).
Chauffage électrique individuel. DPE : classe C.
Fait à Savanville le 25 août 2025.`],
 e: { type: 'meuble', bien: 'appartement', surface: 19, pieces: 1, chauffage: 'elec', dpe: 'C', debut: '2025-09-01', duree: 9, loyer: 450, charges: 30, chargesMode: 'forfait', jour: 5, depot: 900, clause: true, trim: 2, adresse: /8 rue des [ÉE]coles/i, bailleur: /CAMPUS FICTIF/i, locataire: /[ÉE]TUDIANTE/i, bailleurType: 'sci', ville: /Savanville/i } },

{ n: 'H4 maison, société bailleur 6 ans', pages: [
`BAIL DE LOCATION D'UN LOGEMENT NU
LE BAILLEUR : SAS FONCIÈRE RÉSIDENTIELLE FICTIVE, au capital de 50 000 €, RCS 000 000 003, siège 100 avenue du Siège 99993 CAPITALE-FICTIVE, représentée par son directeur général.
LE LOCATAIRE : Monsieur et Madame Marc et Nadia FAMILLE.
DÉSIGNATION : une maison individuelle de 5 pièces principales, d'une surface habitable de 104,20 m², avec jardin et garage, située 3 allée des Pins, 99994 BOISFICTIF.
Chauffage : pompe à chaleur air/eau.
Classe énergie (DPE) : B
DURÉE : six ans à compter du 1er avril 2024, le bailleur étant une personne morale.
LOYER : 1 350 euros par mois, hors charges.
CHARGES : 25 euros par mois à titre de provision (entretien de la fosse septique).
Le loyer est payable mensuellement, d'avance, le 1er du mois.
RÉVISION : chaque année au 1er avril, selon l'indice de référence des loyers (IRL) du 4ème trimestre.
DÉPÔT DE GARANTIE : un mois de loyer hors charges, soit 1 350 euros.
Fait à Capitale-Fictive, le 18 mars 2024.`],
 e: { type: 'vide', bien: 'maison', surface: 104.2, pieces: 5, chauffage: 'pac', dpe: 'B', debut: '2024-04-01', duree: 72, loyer: 1350, charges: 25, chargesMode: 'provision', jour: 1, depot: 1350, clause: true, trim: 4, adresse: /3 all[ée]e des Pins/i, bailleur: /R[ÉE]SIDENTIELLE FICTIVE/i, locataire: /FAMILLE/i, bailleurType: 'societe', ville: /Capitale-Fictive/i } },

{ n: 'H5 agence, montants avec points et HC', pages: [
`AGENCE IMMOBILIÈRE FICTIVE – 4 rue du Mandat 99995 AGENCEVILLE – Carte professionnelle n° CPI 9999 0000 0000 0001
CONTRAT DE LOCATION – LOGEMENT VIDE
Entre : M. Pierre BAILLEUR-DÉMO, demeurant 9 rue Lointaine 99000 AILLEURS, représenté par l'Agence Immobilière Fictive, mandataire,
Et : M. Thomas PRENEUR-DÉMO, né le 3 mars 1995.
Adresse du logement : Résidence Les Érables, bâtiment C, appartement 12, 40 boulevard Fictif 99995 AGENCEVILLE.
Description : appartement T2 de 45,30 m² en copropriété, chauffage collectif, eau chaude collective.
Prise d'effet : 10/06/2024. Durée : 3 ans renouvelable.
Loyer mensuel HC : 1.050,00 €. Provisions sur charges : 120,00 €/mois (régularisation annuelle). Total : 1.170,00 €.
Le loyer est payable le 1er de chaque mois par virement.
Date de révision : 10 juin. IRL de référence : T1 2024 (143,46).
Dépôt de garantie : 1.050,00 €.
Classe énergie : C – Classe climat : C.
Fait à Agenceville le 3 juin 2024.`],
 e: { type: 'vide', bien: 'appartement', surface: 45.3, pieces: 2, copro: true, chauffage: 'collectif', dpe: 'C', debut: '2024-06-10', duree: 36, loyer: 1050, charges: 120, chargesMode: 'provision', jour: 1, depot: 1050, clause: true, trim: 1, adresse: /40 boulevard Fictif/i, bailleur: /BAILLEUR-D[ÉE]MO/i, locataire: /PRENEUR-D[ÉE]MO/i, ville: /Agenceville/i } },

{ n: 'H6 meublé 1 an, colocation, terme échu', pages: [
`BAIL DE LOCATION MEUBLÉE (résidence principale)
Le bailleur : Madame Sophie LOUEUSE, demeurant 6 rue de l'Exemple 99996 COLOCVILLE.
Les locataires : Monsieur Adam COLOC-UN et Monsieur Bruno COLOC-DEUX, colocataires solidaires.
Le logement : appartement meublé de 4 pièces, 78 m², 2 rue des Colocataires 99996 COLOCVILLE.
Le bail est conclu pour une durée d'un an à compter du 1er octobre 2024, renouvelable par tacite reconduction.
Loyer mensuel : 1 200 € hors charges, payable à terme échu le 30 de chaque mois.
Charges : forfait de 80 € par mois.
Indexation annuelle sur l'IRL, trimestre de référence : 2e trimestre 2024.
Dépôt de garantie : 2 400 €.
Chauffage individuel gaz. Performance énergétique : D.`],
 e: { type: 'meuble', bien: 'appartement', surface: 78, pieces: 4, chauffage: 'chaudiere', dpe: 'D', debut: '2024-10-01', duree: 12, loyer: 1200, charges: 80, chargesMode: 'forfait', jour: 30, depot: 2400, clause: true, trim: 2, adresse: /2 rue des Colocataires/i, bailleur: /LOUEUSE/i, locataire: /COLOC-UN/i } },

{ n: 'H7 bail sans révision, montants en toutes lettres', pages: [
`CONTRAT DE BAIL – LOCATION VIDE
Entre Monsieur Gérard SIMPLE, demeurant 1 place de la Mairie 99997 PETITBOURG, bailleur,
et Madame Lucie MODESTE, locataire.
Il est loué à la locataire une maison de village de 3 pièces située 11 rue Basse, 99997 PETITBOURG.
Surface habitable : 70 m². Chauffage au bois.
Le bail prend effet le 1er juillet 2022 pour une durée de trois ans.
Le loyer mensuel est fixé à cinq cents euros (500,00 €), payable le 10 de chaque mois.
Pas de charges.
Le loyer ne fera l'objet d'aucune révision pendant la durée du bail.
Dépôt de garantie : cinq cents euros (500,00 €).
Fait à Petitbourg, le 20 juin 2022.`],
 e: { type: 'vide', bien: 'maison', surface: 70, pieces: 3, chauffage: 'autre', debut: '2022-07-01', duree: 36, loyer: 500, jour: 10, depot: 500, clause: false, adresse: /11 rue Basse/i, bailleur: /SIMPLE/i, locataire: /MODESTE/i, ville: /Petitbourg/i } },

{ n: 'H8 dates numériques et loyer CC détaillé', pages: [
`CONTRAT DE LOCATION À USAGE D'HABITATION PRINCIPALE
Bailleur : M. Yves CHIFFRE, 3 rue du Calcul 99998 NOMBREVILLE.
Locataire : Mme Zoé VIRGULE.
Logement : appartement F2, 2ème étage, 15 rue des Décimales 99998 NOMBREVILLE. Superficie (loi Boutin) : 38,75 m2.
Le contrat prend effet le 15/01/2026 pour une durée de 3 ans.
Loyer hors charges : 585,50 euros
Provision pour charges : 64,50 euros
Loyer charges comprises : 650,00 euros
Le paiement s'effectue mensuellement, au plus tard le 3 du mois.
Le loyer est révisable annuellement au 15 janvier, en fonction de l'IRL du 3ème trimestre 2025.
Dépôt de garantie : 585,50 euros.
Chauffage : individuel au gaz. Consommation énergétique : 210 kWh/m²/an – classe D.
Fait à Nombreville le 10/01/2026`],
 e: { type: 'vide', bien: 'appartement', surface: 38.75, pieces: 2, chauffage: 'chaudiere', dpe: 'D', debut: '2026-01-15', duree: 36, loyer: 585.5, charges: 64.5, chargesMode: 'provision', jour: 3, depot: 585.5, clause: true, trim: 3, adresse: /15 rue des D[ée]cimales/i, bailleur: /CHIFFRE/i, locataire: /VIRGULE/i, ville: /Nombreville/i } },
];
