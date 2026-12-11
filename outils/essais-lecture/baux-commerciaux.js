// Baux commerciaux fictifs, formulations variées. « e » = valeurs attendues (loyer et charges : par période de paiement).
module.exports = [
{ n: 'C1 notaire trimestriel ILC TVA', com: true, pages: [
`BAIL COMMERCIAL
PAR-DEVANT Maître Alain FICTIF, notaire à NULLEVILLE (99999), soussigné,
ONT COMPARU :
La société dénommée SCI DU MOULIN FICTIF, société civile immobilière au capital de 1.000,00 €, dont le siège est à NULLEVILLE (99999), 3 place de l'Essai, identifiée au SIREN sous le numéro 000 000 001 et immatriculée au RCS de NULLEVILLE, représentée par Monsieur Jean MODELE, son gérant,
Ci-après dénommée « LE BAILLEUR »,
D'UNE PART,
ET :
La société dénommée BOULANGERIE DU PONT FICTIF, société à responsabilité limitée au capital de 5.000,00 €, dont le siège est à NULLEVILLE (99999), 14 rue du Pont, représentée par Madame Claire ESSAI, sa gérante,
Ci-après dénommée « LE PRENEUR »,
D'AUTRE PART.`,
`DÉSIGNATION
Dans un ensemble immobilier situé à NULLEVILLE (99999), 14 rue du Pont :
Un local commercial situé au rez-de-chaussée, d'une surface d'environ 85 m², comprenant une boutique, un fournil et une réserve.
DESTINATION DES LIEUX
Les locaux sont destinés exclusivement à l'exploitation d'un commerce de boulangerie-pâtisserie, viennoiserie et vente de boissons non alcoolisées.
DURÉE
Le présent bail est consenti et accepté pour une durée de NEUF (9) ANNÉES entières et consécutives qui commenceront à courir le 1er octobre 2022 pour se terminer le 30 septembre 2031.`,
`LOYER
Le présent bail est consenti et accepté moyennant un loyer annuel hors taxes et hors charges de VINGT-QUATRE MILLE EUROS (24.000,00 €), que le preneur s'oblige à payer au bailleur en quatre termes égaux, trimestriellement et d'avance, les 1er janvier, 1er avril, 1er juillet et 1er octobre de chaque année.
TAXE SUR LA VALEUR AJOUTÉE
Le bailleur déclare avoir opté pour l'assujettissement des loyers à la taxe sur la valeur ajoutée. En conséquence, le loyer sera majoré de la TVA au taux en vigueur.
CLAUSE D'ÉCHELLE MOBILE
Le loyer sera automatiquement indexé chaque année à la date anniversaire de la prise d'effet du bail, en fonction de la variation de l'indice des loyers commerciaux (ILC) publié trimestriellement par l'INSEE. L'indice de base retenu est celui du 2ème trimestre 2022.
CHARGES
En sus du loyer, le preneur versera chaque trimestre une provision sur charges de NEUF CENTS EUROS (900,00 €), régularisée chaque année.
IMPÔTS ET TAXES
Le preneur remboursera au bailleur la taxe foncière afférente aux locaux loués.
DÉPÔT DE GARANTIE
Le preneur verse ce jour au bailleur une somme de SIX MILLE EUROS (6.000,00 €) correspondant à un trimestre de loyer hors taxes, à titre de dépôt de garantie.
Fait à NULLEVILLE, le 20 septembre 2022.`],
 e: { periode: 'trimestre', loyer: 6000, charges: 900, chargesMode: 'provision', duree: 108, debut: '2022-10-01', indice: 'ILC', trim: 2, idxAn: 2022, indexation: 'annuelle', tva: true, tfLoc: true, depot: 6000, jour: 1, activite: /boulangerie/i, adresse: /14 rue du Pont/i, bailleur: /MOULIN FICTIF/i, locataire: /BOULANGERIE DU PONT/i } },

{ n: 'C2 mensuel sans TVA, TF bailleur, ILC base chiffrée', com: true, pages: [
`CONTRAT DE BAIL COMMERCIAL
(Articles L.145-1 et suivants du Code de commerce)
Entre les soussignés :
Madame Anne-Marie EXEMPLE, née le 2 mai 1960 à Fictiville, demeurant 22 avenue des Tests, 99990 FICTIVILLE,
ci-après dénommée « le Bailleur »
Et :
Monsieur Paul DÉMO, coiffeur, inscrit au répertoire des métiers, demeurant 4 impasse Modèle, 99990 FICTIVILLE,
ci-après dénommé « le Preneur »
Il a été convenu et arrêté ce qui suit :
Article 1 – Désignation
Le Bailleur donne à bail au Preneur un local commercial sis 9 rue des Ciseaux, 99990 FICTIVILLE, au rez-de-chaussée de l'immeuble, d'une superficie de 40 m².
Article 2 – Destination
Les locaux loués sont destinés à usage exclusif de salon de coiffure mixte et vente de produits capillaires.
Article 3 – Durée
Le bail est conclu pour une durée de 9 ans à compter du 15 mars 2021.`,
`Article 4 – Loyer
Le loyer mensuel est fixé à la somme de 1.250 € (mille deux cent cinquante euros) hors charges, payable mensuellement et d'avance le 5 de chaque mois.
Le Bailleur n'a pas opté pour la TVA : le loyer est stipulé net de toute taxe.
Article 5 – Charges
Le Preneur paiera en sus du loyer une provision mensuelle sur charges de 60 €, régularisée annuellement.
La taxe foncière restera à la charge du Bailleur.
Article 6 – Indexation
Le loyer sera indexé tous les ans, à la date anniversaire du bail, sur la variation de l'Indice des Loyers Commerciaux (ILC). L'indice de référence est l'ILC du 4e trimestre 2020, soit 115,79.
Article 7 – Dépôt de garantie
Le Preneur verse ce jour un dépôt de garantie de 2.500 €, représentant deux mois de loyer.
Fait à Fictiville, le 1er mars 2021, en deux exemplaires.`],
 e: { periode: 'mois', loyer: 1250, charges: 60, chargesMode: 'provision', duree: 108, debut: '2021-03-15', indice: 'ILC', trim: 4, idxAn: 2020, indexation: 'annuelle', tva: false, tfLoc: false, depot: 2500, jour: 5, activite: /coiffure/i, adresse: /9 rue des Ciseaux/i, bailleur: /EXEMPLE/i, locataire: /DÉMO|DEMO/i } },

{ n: 'C3 bureaux ILAT triennale, loyer annuel HT', com: true, pages: [
`BAIL COMMERCIAL DE LOCAUX À USAGE DE BUREAUX
ENTRE
LA SOCIÉTÉ FONCIÈRE DES ESSAIS, SAS au capital de 100.000 euros, siège social 1 cours du Prototype, 99991 MODÈLEVILLE, représentée par son Président,
Ci-après « LE BAILLEUR »
ET
LA SOCIÉTÉ CONSEIL FICTIF, SARL, siège social 1 cours du Prototype, 99991 MODÈLEVILLE,
Ci-après « LE PRENEUR »
1. OBJET – Le Bailleur loue au Preneur des bureaux d'une surface de 150 m² au 2e étage de l'immeuble situé 1 cours du Prototype, 99991 MODÈLEVILLE.
2. DESTINATION – Usage exclusif de bureaux, pour l'activité de conseil en gestion.
3. DURÉE – Le bail est consenti pour neuf années à compter du 1er janvier 2024. Le Preneur aura la faculté de donner congé à l'expiration de chaque période triennale.`,
`4. LOYER – Le loyer annuel est fixé à 36.000 euros hors taxes et hors charges, payable par trimestre civil et d'avance.
5. TVA – Le loyer est soumis à la TVA, que le Preneur s'oblige à acquitter en sus.
6. RÉVISION – Le loyer pourra être révisé à l'expiration de chaque période triennale, dans les conditions prévues aux articles L.145-37 et L.145-38 du Code de commerce, en fonction de la variation de l'indice des loyers des activités tertiaires (ILAT). Indice de base : ILAT du 3e trimestre 2023.
7. CHARGES – Le Preneur versera, en même temps que chaque terme de loyer, une provision pour charges de 1.500 € HT par trimestre.
8. IMPÔTS – Le Preneur remboursera au Bailleur le montant de la taxe foncière et de la taxe d'enlèvement des ordures ménagères.
9. DÉPÔT DE GARANTIE – 9.000 € (neuf mille euros).
Fait à Modèleville, le 15 décembre 2023.`],
 e: { periode: 'trimestre', loyer: 9000, charges: 1500, chargesMode: 'provision', duree: 108, debut: '2024-01-01', indice: 'ILAT', trim: 3, idxAn: 2023, indexation: 'triennale', tva: true, tfLoc: true, depot: 9000, jour: 1, activite: /bureaux|conseil/i, adresse: /1 cours du Prototype/i, bailleur: /FONCI[ÈE]RE DES ESSAIS/i, locataire: /CONSEIL FICTIF/i } },

{ n: 'C4 ancien bail ICC, loyer trimestriel, terme', com: true, pages: [
`BAIL COMMERCIAL
Les soussignés :
Monsieur Robert ANCIEN, retraité, demeurant 7 chemin des Archives, 99992 VIEILLEVILLE, ci-après dénommé le bailleur,
Et la société LE BISTROT FICTIF, SARL au capital de 7.622,45 €, dont le siège est 2 place du Marché, 99992 VIEILLEVILLE, ci-après dénommée le preneur,
Ont convenu ce qui suit :
Le bailleur donne à bail commercial au preneur, qui accepte, les locaux dépendant d'un immeuble sis 2 place du Marché à VIEILLEVILLE (99992), comprenant une salle de café, une cuisine et une cave.
Les lieux sont loués pour l'exploitation d'un fonds de commerce de café, bar, restauration rapide.
Le présent bail est fait pour neuf années entières et consécutives qui ont commencé à courir le premier avril deux mille douze (1er avril 2012).`,
`Le présent bail est en outre consenti et accepté moyennant un loyer annuel de 14.400 € (quatorze mille quatre cents euros), payable en quatre termes égaux de 3.600 € chacun, les premiers janvier, avril, juillet et octobre de chaque année, d'avance.
Le loyer sera révisé tous les trois ans en fonction de la variation de l'indice du coût de la construction publié par l'INSEE, l'indice de base étant celui du quatrième trimestre 2011.
Le preneur acquittera ses contributions personnelles et remboursera au bailleur l'impôt foncier.
Il versera en outre une provision pour charges de 150 € par trimestre.
À titre de garantie, le preneur verse la somme de 3.600 €.
Le bailleur n'est pas assujetti à la TVA pour cette location.
Fait en double exemplaire à Vieilleville, le 25 mars 2012.`],
 e: { periode: 'trimestre', loyer: 3600, charges: 150, chargesMode: 'provision', duree: 108, debut: '2012-04-01', indice: 'ICC', trim: 4, idxAn: 2011, indexation: 'triennale', tva: false, tfLoc: true, depot: 3600, jour: 1, activite: /caf[ée]|bar/i, adresse: /2 place du March[ée]/i, bailleur: /ANCIEN/i, locataire: /BISTROT FICTIF/i } },

{ n: 'C5 renouvellement, loyer mensuel HT HC, TVA, forfait charges', com: true, pages: [
`BAIL COMMERCIAL EN RENOUVELLEMENT
ENTRE : SCI LES TILLEULS FICTIFS, société civile immobilière, siège 18 boulevard Imaginaire 99993 SONGEVILLE, représentée par sa gérante, Madame Inès RÊVE, ci-après « le Bailleur » ;
ET : SAS OPTIQUE FICTIVE, siège 6 rue de la Lunette 99993 SONGEVILLE, ci-après « le Preneur ».
EXPOSÉ : Par acte sous seing privé, le Bailleur a donné à bail au Preneur les locaux ci-après désignés. Ce bail étant arrivé à expiration, les parties ont convenu de le renouveler aux conditions suivantes.
ARTICLE 1 – DÉSIGNATION : Une boutique de 55 m² au rez-de-chaussée de l'immeuble sis 6 rue de la Lunette 99993 SONGEVILLE.
ARTICLE 2 – DESTINATION : Commerce d'optique, lunetterie et audioprothèse.
ARTICLE 3 – DURÉE : Le bail renouvelé est consenti pour une durée de neuf ans, à compter rétroactivement du 1er juillet 2025, pour expirer le 30 juin 2034.`,
`ARTICLE 4 – LOYER : Le loyer du bail renouvelé est fixé à 1.800 € HT HC par mois, soit 21.600 € HT HC par an, payable mensuellement à terme à échoir le premier jour de chaque mois.
ARTICLE 5 – TVA : Les parties conviennent de soumettre le loyer à la TVA, le Bailleur ayant opté conformément à l'article 260 2° du CGI.
ARTICLE 6 – CHARGES : Le Preneur versera un forfait mensuel de charges de 100 € HT, non régularisable.
ARTICLE 7 – INDEXATION : Le loyer sera indexé annuellement le 1er juillet de chaque année selon la variation de l'ILC, l'indice de référence étant le dernier indice publié à la date de prise d'effet, soit celui du 1er trimestre 2025.
ARTICLE 8 – TAXE FONCIÈRE : La taxe foncière est refacturée au Preneur.
ARTICLE 9 – DÉPÔT DE GARANTIE : Le dépôt de garantie, porté à 5.400 €, correspond à trois mois de loyer HT.
Fait à Songeville le 12 juin 2025`],
 e: { periode: 'mois', loyer: 1800, charges: 100, chargesMode: 'forfait', duree: 108, debut: '2025-07-01', indice: 'ILC', trim: 1, idxAn: 2025, indexation: 'annuelle', tva: true, tfLoc: true, depot: 5400, jour: 1, activite: /optique/i, adresse: /6 rue de la Lunette/i, bailleur: /TILLEULS FICTIFS/i, locataire: /OPTIQUE FICTIVE/i } },

{ n: 'C6 dérogatoire 36 mois', com: true, pages: [
`CONVENTION D'OCCUPATION – BAIL DÉROGATOIRE
(article L.145-5 du Code de commerce)
Entre Monsieur Hugo TEST, demeurant 1 rue Pilote 99994 ESSAIBOURG (le Bailleur)
et Madame Léa CRÉATION, entrepreneur individuel, demeurant 3 rue Pilote 99994 ESSAIBOURG (le Preneur).
Les parties déclarent expressément vouloir déroger au statut des baux commerciaux.
Objet : un atelier de 60 m² situé 5 rue Pilote 99994 ESSAIBOURG, pour l'activité de fabrication et vente de bijoux artisanaux.
Durée : 36 mois à compter du 1er février 2025, soit jusqu'au 31 janvier 2028.
Loyer : 700 € par mois charges comprises, payable le 1er de chaque mois.
Dépôt de garantie : 700 €.
Fait à Essaibourg, le 20 janvier 2025.`],
 e: { periode: 'mois', loyer: 700, duree: 36, debut: '2025-02-01', depot: 700, jour: 1, activite: /bijoux/i, adresse: /5 rue Pilote/i, bailleur: /TEST/i, locataire: /CR[ÉE]ATION/i } },

{ n: 'C7 restaurant, loyer en lettres puis chiffres, indice valeur', com: true, pages: [
`BAIL COMMERCIAL
LE BAILLEUR : La SCI PATRIMOINE FICTIF, au capital de 10 000 euros, ayant son siège social 30 quai des Maquettes 99995 RIVEFICTIVE, RCS RIVEFICTIVE 000 000 002.
LE PRENEUR : La SARL CHEZ GASTON FICTIF, au capital de 8 000 euros, ayant son siège social 12 quai des Maquettes 99995 RIVEFICTIVE.
CHAPITRE I – DÉSIGNATION
Les locaux, objet du présent bail, dépendent d'un immeuble situé 12 quai des Maquettes 99995 RIVEFICTIVE et comprennent : au rez-de-chaussée une salle de restaurant de 70 m², une cuisine ; au sous-sol une cave.
CHAPITRE II – DESTINATION
Le Preneur ne pourra exercer dans les lieux loués que l'activité de restaurant traditionnel, avec vente à emporter.
CHAPITRE III – DURÉE
Le bail est consenti pour une durée de 9 années entières et consécutives qui prendront effet le 1er septembre 2023.`,
`CHAPITRE IV – LOYER
Le bail est consenti moyennant un loyer annuel de base de DIX-HUIT MILLE EUROS (18 000 €) hors taxes et hors charges, payable par trimestre d'avance.
Le loyer sera augmenté de la TVA au taux en vigueur.
CHAPITRE V – INDEXATION
Le loyer variera automatiquement chaque année au 1er septembre en fonction de la variation de l'Indice des Loyers Commerciaux publié par l'INSEE. L'indice de base est celui du 1er trimestre 2023, soit 128,68. 
CHAPITRE VI – CHARGES, IMPÔTS ET TAXES
Le Preneur remboursera au Bailleur, en sus du loyer, la taxe foncière et les charges de copropriété afférentes aux lieux loués, au moyen d'une provision trimestrielle de 600 euros.
CHAPITRE VII – DÉPÔT DE GARANTIE
Le Preneur a versé au Bailleur une somme de 4 500 euros à titre de dépôt de garantie.
Fait à Rivefictive le 25 août 2023.`],
 e: { periode: 'trimestre', loyer: 4500, charges: 600, chargesMode: 'provision', duree: 108, debut: '2023-09-01', indice: 'ILC', trim: 1, idxAn: 2023, indexation: 'annuelle', tva: true, tfLoc: true, depot: 4500, jour: 1, activite: /restaurant/i, adresse: /12 quai des Maquettes/i, bailleur: /PATRIMOINE FICTIF/i, locataire: /GASTON FICTIF/i } },

{ n: 'C8 bail 10 ans, loyer mensuel TTC mention HT, ILC T3', com: true, pages: [
`BAIL COMMERCIAL
D'une part, la société IMMO-DÉMO SARL, dont le siège social est situé 2 allée du Spécimen 99996 DÉMOVILLE, ci-après dénommée « le bailleur »,
Et d'autre part, la société FLEURS & CO FICTIVE SAS, dont le siège social est situé 8 allée du Spécimen 99996 DÉMOVILLE, ci-après dénommée « le locataire »,
Il a été convenu ce qui suit.
I – Locaux loués : boutique de 32 m² et réserve, situées 8 allée du Spécimen 99996 DÉMOVILLE.
II – Activité : fleuriste, vente de plantes et articles de décoration.
III – Durée : dix ans, à compter du 1er mai 2024.
IV – Loyer : 950 € HT par mois (soit 1 140 € TTC), payable le 1er de chaque mois. TVA en sus au taux de 20 %.
V – Charges : provision mensuelle de 50 € HT, régularisée chaque année au vu des dépenses réelles.
VI – Indexation annuelle sur l'ILC, indice de base : 3e trimestre 2023.
VII – Taxe foncière : à la charge du locataire.
VIII – Dépôt de garantie : 2 850 € HT, soit trois mois de loyer.
Fait à Démoville, le 15 avril 2024.`],
 e: { periode: 'mois', loyer: 950, charges: 50, chargesMode: 'provision', duree: 120, debut: '2024-05-01', indice: 'ILC', trim: 3, idxAn: 2023, indexation: 'annuelle', tva: true, tfLoc: true, depot: 2850, jour: 1, activite: /fleuriste/i, adresse: /8 all[ée]e du Sp[ée]cimen/i, bailleur: /IMMO-D[ÉE]MO/i, locataire: /FLEURS/i } },
];
