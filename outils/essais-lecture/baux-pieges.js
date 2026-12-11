// Baux fictifs remplis de pièges : d'autres montants, dates et adresses qui ne sont pas ceux qu'on cherche.
module.exports = [
{ n: 'P1 zone tendue : loyer du précédent locataire, loyer de référence', pages: [
`CONTRAT DE LOCATION – LOGEMENT VIDE (loi du 6 juillet 1989)
Bailleur : Mme Fanny LEURRE, 3 rue de la Ruse 75010 PARIS.
Locataire : M. Gaspard PIÈGE.
Adresse du logement : 18 rue du Faux-Semblant, 75011 PARIS. Surface habitable : 30 m². Nombre de pièces principales : 1.
Date de prise d'effet : 01/04/2025. Durée : 3 ans.
Le logement est situé dans une zone où s'applique l'encadrement des loyers.
Loyer de référence : 28,40 €/m² ; loyer de référence majoré : 34,08 €/m², soit 1 022,40 € par mois.
Montant du loyer mensuel : 950,00 €.
Montant et date de versement du dernier loyer appliqué au précédent locataire : 900,00 €, le 1er janvier 2025.
Provisions sur charges : 60,00 € par mois.
Honoraires de location à la charge du locataire : 300,00 €. Honoraires d'état des lieux : 90,00 €.
Le loyer est payable le 3 de chaque mois.
Révision au 1er avril, IRL du 4e trimestre 2024.
Dépôt de garantie : 950,00 €.
Classe énergie : E.`],
 e: { type: 'vide', surface: 30, pieces: 1, debut: '2025-04-01', duree: 36, loyer: 950, charges: 60, chargesMode: 'provision', jour: 3, depot: 950, clause: true, trim: 4, dpe: 'E', adresse: /18 rue du Faux-Semblant/i, bailleur: /LEURRE/i, locataire: /PI[ÈE]GE/i } },

{ n: 'P2 adresse du bailleur avant celle du logement, caution', pages: [
`BAIL DE LOCATION
Entre M. Hector ADRESSE-PIÈGE, demeurant 99 boulevard du Bailleur 99970 AUTREVILLE, ci-après le bailleur,
et Mme Iris VRAIE, ci-après le locataire,
avec la caution solidaire de M. Jules GARANT, demeurant 5 rue de la Caution 99971 GARANTVILLE, qui s'engage à hauteur de 15 000 €.
Le bailleur loue un appartement de 2 pièces, d'une surface habitable de 40 m², situé 7 place du Vrai Logement 99972 BONNEVILLE.
Le bail prend effet le 1er octobre 2024 pour trois ans.
Le loyer mensuel est de 560 €, auquel s'ajoute une provision sur charges de 45 €.
Le loyer est payable le 1er de chaque mois. Révision annuelle sur l'IRL du 2e trimestre 2024.
Dépôt de garantie : 560 €.
Fait à Autreville, le 25 septembre 2024.`],
 e: { loyer: 560, charges: 45, depot: 560, debut: '2024-10-01', duree: 36, jour: 1, trim: 2, surface: 40, pieces: 2, adresse: /7 place du Vrai Logement/i, bailleur: /ADRESSE-PI[ÈE]GE/i, locataire: /VRAIE/i, ville: /Autreville/i } },

{ n: 'P3 avenant : ancien et nouveau loyer', pages: [
`CONTRAT DE LOCATION MEUBLÉE
Le bailleur : M. Igor CHANGEANT, 1 rue Mobile 99973 VARIABLE.
Le locataire : Mme Kim STABLE.
Logement meublé : 3 rue Mobile 99973 VARIABLE, studio de 22 m².
Prise d'effet : 1er juin 2023. Durée : un an renouvelable.
Loyer mensuel hors charges : 520 €. Charges forfaitaires : 40 € par mois.
Le loyer sera révisé le 1er juin de chaque année selon l'IRL du 1er trimestre 2023, sans que le nouveau loyer puisse dépasser la variation de l'indice.
À titre indicatif, le loyer révisé au 1er juin 2024 serait de 538,20 €.
Paiement le 5 de chaque mois.
Dépôt de garantie : 1 040 € (deux mois).
En cas de retard de paiement, une pénalité de 50 € pourra être réclamée.`],
 e: { type: 'meuble', loyer: 520, charges: 40, chargesMode: 'forfait', depot: 1040, debut: '2023-06-01', duree: 12, jour: 5, trim: 1, surface: 22, pieces: 1, adresse: /3 rue Mobile/i, bailleur: /CHANGEANT/i, locataire: /STABLE/i } },

{ n: 'P4 dates de naissance et de signature avant la prise d\'effet', pages: [
`CONTRAT DE LOCATION
Bailleur : Mme Léonie DATÉE, née le 12/03/1958 à Lyon, demeurant 2 rue du Calendrier 99974 AGENDAVILLE.
Locataire : M. Marius TEMPS, né le 30/07/1999 à Nantes.
Fait à Agendaville le 15/02/2026, en deux exemplaires.
Le présent contrat est conclu pour une durée de trois ans. Il prendra effet le 01/03/2026.
Logement : appartement, 6 rue des Saisons 99974 AGENDAVILLE, surface habitable 51 m², 3 pièces principales.
Loyer : 700 € par mois, payable le 2 du mois.
Charges : provision de 50 € par mois.
Dépôt de garantie versé le 15/02/2026 : 700 €.
Révision chaque année au 1er mars, IRL du 3e trimestre 2025.`],
 e: { debut: '2026-03-01', duree: 36, loyer: 700, charges: 50, chargesMode: 'provision', depot: 700, jour: 2, trim: 3, surface: 51, pieces: 3, adresse: /6 rue des Saisons/i, bailleur: /DAT[ÉE]E/i, locataire: /TEMPS/i, ville: /Agendaville/i } },

{ n: 'P5 commercial : loyer progressif et droit d\'entrée', com: true, pages: [
`BAIL COMMERCIAL
ENTRE : SCI DES PALIERS FICTIFS, siège 4 rue de l'Escalier 99975 MARCHEVILLE, ci-après dénommée « le Bailleur »,
ET : SAS PAS-À-PAS FICTIVE, siège 10 rue de l'Escalier 99975 MARCHEVILLE, ci-après dénommée « le Preneur ».
DÉSIGNATION : local commercial de 65 m² situé 10 rue de l'Escalier 99975 MARCHEVILLE.
DESTINATION : vente de chaussures et maroquinerie.
DURÉE : neuf années à compter du 1er février 2025.
DROIT D'ENTRÉE : le Preneur verse au Bailleur un droit d'entrée de 30 000 € HT.
LOYER : le loyer annuel hors taxes et hors charges est fixé à 19 200 €, payable trimestriellement et d'avance. Par exception, le loyer de la première année est réduit à 14 400 € HT.
Les loyers seront assujettis à la TVA.
INDEXATION : indexation annuelle à la date anniversaire, sur l'ILC ; indice de base : 2e trimestre 2024.
CHARGES : provision trimestrielle sur charges de 750 €.
IMPÔTS : la taxe foncière est remboursée par le Preneur.
DÉPÔT DE GARANTIE : 4 800 €.
En cas de retard, les sommes dues porteront intérêt au taux de 10 % l'an.`],
 e: { periode: 'trimestre', loyer: 4800, charges: 750, chargesMode: 'provision', duree: 108, debut: '2025-02-01', indice: 'ILC', trim: 2, idxAn: 2024, indexation: 'annuelle', tva: true, tfLoc: true, depot: 4800, jour: 1, activite: /chaussures/i, adresse: /10 rue de l'Escalier/i, bailleur: /PALIERS FICTIFS/i, locataire: /PAS-[ÀA]-PAS/i } },

{ n: 'P6 commercial : loyer « plancher », clause recettes, ancien bail', com: true, pages: [
`BAIL COMMERCIAL
Le Bailleur : M. Paul RECETTE, demeurant 1 avenue du Chiffre 99976 CALCULVILLE.
Le Preneur : SARL CAFÉ DES CALCULS FICTIF, siège 12 avenue du Chiffre 99976 CALCULVILLE.
Les locaux, situés 12 avenue du Chiffre 99976 CALCULVILLE, étaient précédemment loués à une autre société moyennant un loyer annuel de 10 000 €.
Les lieux sont destinés à l'activité de café, brasserie.
Le bail est consenti pour une durée de neuf ans à compter du 1er mai 2024.
Le loyer annuel est fixé à 12 000 € hors taxes, payable par mois et d'avance, le 1er de chaque mois. Il ne pourra en aucun cas être inférieur à un loyer minimum garanti de 11 000 €.
Le bailleur n'a pas opté pour la TVA.
Le loyer sera révisé tous les trois ans selon la variation de l'ILC, indice de base du 4e trimestre 2023.
Le Preneur remboursera au Bailleur la taxe foncière.
Charges : forfait de 100 € par mois.
Dépôt de garantie : 3 000 €.`],
 e: { periode: 'mois', loyer: 1000, charges: 100, chargesMode: 'forfait', duree: 108, debut: '2024-05-01', indice: 'ILC', trim: 4, idxAn: 2023, indexation: 'triennale', tva: false, tfLoc: true, depot: 3000, jour: 1, activite: /caf[ée]/i, adresse: /12 avenue du Chiffre/i, bailleur: /RECETTE/i, locataire: /CAF[ÉE] DES CALCULS/i } },

{ n: 'P7 texte de loi recopié avant le bail', pages: [
`CONTRAT DE LOCATION
Rappel : en application de l'article 22 de la loi du 6 juillet 1989, le dépôt de garantie ne peut être supérieur à un mois de loyer en principal. À compter du 1er août 2015, la durée minimale est de trois ans pour un bailleur personne physique. Le loyer de référence majoré peut atteindre 1 200 €.
Bailleur : M. Noël JURISTE, 4 rue du Code 99977 LOIVILLE.
Locataire : Mme Olga ALINÉA.
Le bien loué est un appartement de 3 pièces, surface habitable 64 m², situé 9 rue du Code 99977 LOIVILLE.
Le bail prend effet le 15 avril 2025 pour une durée de 3 ans.
Loyer mensuel : 820 €. Provision sur charges : 70 €.
Le loyer est payable le 1er de chaque mois. Révision annuelle sur l'IRL du 4e trimestre 2024.
Dépôt de garantie : 820 €.`],
 e: { debut: '2025-04-15', duree: 36, loyer: 820, charges: 70, depot: 820, jour: 1, trim: 4, surface: 64, pieces: 3, adresse: /9 rue du Code/i, bailleur: /JURISTE/i, locataire: /ALIN[ÉE]A/i } },

{ n: 'P8 garage et cave loués avec le logement', pages: [
`CONTRAT DE LOCATION – LOGEMENT VIDE
Bailleur : SCI DES ANNEXES FICTIVES, société civile immobilière familiale, 1 rue Principale 99978 DÉPENDANCE.
Locataire : M. Rémi SOUSSOL.
Logement : appartement de 4 pièces principales, surface habitable de 82 m², 5 rue Principale 99978 DÉPENDANCE, avec une cave de 6 m² et un garage de 15 m².
Loyer du logement : 900 € par mois. Loyer du garage : 60 € par mois. Soit un loyer total de 960 € par mois.
Provision sur charges : 80 € par mois.
Prise d'effet : 1er janvier 2026. Durée : trois ans.
Payable le 5 de chaque mois. IRL de référence : 3e trimestre 2025.
Dépôt de garantie : 960 €.`],
 e: { surface: 82, pieces: 4, loyer: 960, charges: 80, depot: 960, debut: '2026-01-01', duree: 36, jour: 5, trim: 3, adresse: /5 rue Principale/i, bailleur: /ANNEXES FICTIVES/i, bailleurType: 'sci', locataire: /SOUSSOL/i } },
];
