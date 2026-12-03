/* Mechanical engineering catalog, MSc, PhD and exam courses: French text, keyed by course code. */
Object.assign(window.FAZAYAH.mechanicalText.fr, {
  "ME-501": {
    title: "Mathématiques avancées pour l'ingénieur et méthodes numériques",
    summary: "Forgez les outils mathématiques et numériques dont dépendent tous les cours de master en mécanique des solides, en mécanique des fluides et en thermique.",
    prereq: "Un diplôme de premier cycle (licence) en ingénierie, ou ME-103, ME-201 et ME-203, ainsi que le calcul différentiel et intégral, l'algèbre linéaire et les équations différentielles ordinaires.",
    outcome: "Vos propres solveurs pour un problème aux limites et pour une équation aux dérivées partielles dépendant du temps, vérifiés par comparaison avec des solutions exactes.",
    modules: [
      ["Algèbre linéaire pour l'ingénieur", "Espaces vectoriels, problèmes aux valeurs propres, décomposition en valeurs singulières, conditionnement des systèmes linéaires"],
      ["Calcul vectoriel et tensoriel", "Notation indicielle, tenseurs et leurs invariants, gradient, divergence et rotationnel, théorèmes intégraux"],
      ["Équations différentielles ordinaires", "Systèmes d'équations, plan de phase et stabilité, problèmes de Sturm–Liouville, fonctions spéciales"],
      ["Équations aux dérivées partielles", "Classification ; équations de la chaleur, des ondes et de Laplace ; séparation des variables ; transformées de Fourier et de Laplace ; fonctions de Green"],
      ["Méthodes variationnelles et méthodes de perturbation", "Calcul des variations, formulations faibles, perturbations régulières et singulières, développements de couche limite"],
      ["Méthodes numériques", "Solveurs linéaires directs et itératifs, différences finies, intégration temporelle et stabilité, méthodes spectrales, erreur et convergence"]
    ]
  },
  "ME-502": {
    title: "Mécanique des milieux continus et élasticité",
    summary: "Décrivez les déformations et les contraintes dans un matériau quelconque à l'aide d'une théorie unique et cohérente, puis résolvez les problèmes classiques de l'élasticité.",
    prereq: "ME-201 et ME-501.",
    outcome: "Les solutions analytiques de trois problèmes d'élasticité, dont une concentration de contraintes et un problème de contact, comparées à des résultats éléments finis.",
    modules: [
      ["Cinématique de la déformation", "Mouvement et gradient de la transformation, mesures de déformation, taux de déformation, compatibilité"],
      ["Contraintes et lois de bilan", "Contraintes de Cauchy, contraintes de Piola–Kirchhoff, conservation de la masse, de la quantité de mouvement et de l'énergie, inégalité de l'entropie"],
      ["Lois de comportement", "Objectivité, symétries matérielles, élasticité linéaire, hyperélasticité, fluides newtoniens"],
      ["Problèmes plans en élasticité", "Contraintes planes et déformations planes, fonction d'Airy, concentration de contraintes au voisinage des trous et des entailles"],
      ["Torsion, flexion et contact", "Torsion de Saint-Venant, flexion des plaques, contact de Hertz"],
      ["Principes énergétiques et variationnels", "Travaux virtuels, minimum de l'énergie potentielle, théorèmes de Castigliano, méthode de Rayleigh–Ritz"]
    ]
  },
  "ME-503": {
    title: "Dynamique des fluides avancée",
    summary: "Partez des équations générales pour traiter les écoulements visqueux, non visqueux et compressibles, jusqu'au point où les écoulements deviennent instables.",
    prereq: "ME-203 et ME-501.",
    outcome: "L'analyse complète d'un écoulement, analytique et numérique : sa couche limite, sa stabilité et ses pertes.",
    modules: [
      ["Équations générales", "Établissement des équations de Navier–Stokes, dynamique de la vorticité, analyse d'échelle et nombres sans dimension"],
      ["Solutions exactes et écoulements à faible nombre de Reynolds", "Écoulements de Couette et de Poiseuille, écoulement de Stokes, théorie de la lubrification"],
      ["Écoulements potentiels", "Fonction de courant et potentiel des vitesses, potentiel complexe, portance et circulation, théorie des profils minces"],
      ["Couches limites", "Équations de Prandtl, solutions de Blasius et de Falkner–Skan, méthodes intégrales, décollement"],
      ["Écoulements compressibles", "Écoulement isentropique, chocs droits et obliques, faisceaux de détente, écoulements avec frottement et transfert de chaleur, tuyères"],
      ["Stabilité et transition", "Théorie de la stabilité linéaire, équation d'Orr–Sommerfeld, instabilités de Kelvin–Helmholtz et de Rayleigh–Taylor, routes vers la turbulence"]
    ]
  },
  "ME-504": {
    title: "Thermodynamique avancée et combustion",
    summary: "Reliez le comportement moléculaire aux propriétés utiles à l'ingénieur, puis analysez les écoulements réactifs, les flammes et leurs émissions.",
    prereq: "ME-202 et ME-501.",
    outcome: "Un modèle de chambre de combustion : produits à l'équilibre, température de flamme, vitesse de flamme et formation des polluants, avec une étude de sensibilité.",
    modules: [
      ["Relations thermodynamiques et fluides réels", "Relations de Maxwell, équations d'état, grandeurs résiduelles, équilibre de phases des mélanges"],
      ["Thermodynamique statistique", "Micro-états et entropie, fonctions de partition, propriétés des gaz parfaits, théorie cinétique"],
      ["Thermodynamique chimique", "Stœchiométrie, enthalpie de formation, température adiabatique de flamme, équilibre chimique"],
      ["Cinétique chimique", "Vitesses de réaction, réactions en chaîne, mécanismes réactionnels et leur réduction, allumage"],
      ["Flammes", "Flammes laminaires de prémélange et de diffusion, vitesse de flamme, limites d'inflammabilité, régimes de combustion turbulente"],
      ["Moteurs, émissions et carburants bas carbone", "Formation des oxydes d'azote et des suies, post-traitement, hydrogène, ammoniac et carburants de synthèse"]
    ]
  },
  "ME-505": {
    title: "Transferts de chaleur et de masse avancés",
    summary: "Résolvez les problèmes de conduction, de convection, de rayonnement et de transfert de masse que les corrélations du premier cycle ne permettent pas de traiter.",
    prereq: "ME-302 et ME-501. ME-503 est recommandé.",
    outcome: "Une étude de conception thermique d'un système de refroidissement associant calcul analytique, simulation numérique et estimation des incertitudes.",
    modules: [
      ["Conduction multidimensionnelle et transitoire", "Séparation des variables, transformations intégrales, frontières mobiles et changement de phase, problèmes inverses"],
      ["Convection laminaire", "Équation de l'énergie, solutions de similitude et solutions intégrales, écoulements internes, convection naturelle"],
      ["Convection turbulente", "Analogie de Reynolds, diffusivité turbulente, fonctions de paroi, intensification des transferts thermiques"],
      ["Rayonnement", "Propriétés spectrales et directionnelles, analyse des enceintes, milieux participants, équation du transfert radiatif"],
      ["Transfert de masse", "Loi de Fick, diffusion avec convection, analogie entre transferts de chaleur et de masse, évaporation et séchage"],
      ["Changement de phase et transferts thermiques diphasiques", "Ébullition nucléée et ébullition convective, condensation, flux critique, caloducs et refroidissement de l'électronique"]
    ]
  },
  "ME-506": {
    title: "Dynamique avancée et vibrations non linéaires",
    summary: "Modélisez les systèmes multicorps par la mécanique analytique et comprenez les vibrations lorsque la théorie linéaire cesse d'être valable.",
    prereq: "ME-303 et ME-501.",
    outcome: "Les équations du mouvement et une simulation d'une machine multicorps, et une analyse de vibrations non linéaires mettant en évidence des sauts et des bifurcations.",
    modules: [
      ["Dynamique tridimensionnelle du solide rigide", "Matrices de rotation, angles d'Euler et quaternions, équations d'Euler, effets gyroscopiques"],
      ["Mécanique analytique", "Coordonnées généralisées, liaisons, équations de Lagrange, principe de Hamilton"],
      ["Vibrations des systèmes continus", "Cordes, barres, poutres et plaques, décomposition modale, méthodes approchées"],
      ["Vibrations non linéaires", "Oscillateur de Duffing, méthodes de perturbation, phénomènes de saut, vibrations paramétriques et auto-entretenues"],
      ["Stabilité, bifurcations et chaos", "Portraits de phase, stabilité au sens de Lyapunov, bifurcations, sections de Poincaré"],
      ["Vibrations aléatoires et dynamique des rotors", "Densité spectrale de puissance, réponse à des chargements aléatoires, précession et vitesses critiques, diagramme de Campbell"]
    ]
  },
  "ME-507": {
    title: "Rupture, fatigue et matériaux composites",
    summary: "Prévoyez la ruine des structures fissurées ou soumises à des chargements cycliques, et concevez avec des composites à renfort fibreux.",
    prereq: "ME-201 et ME-301. ME-502 est recommandé.",
    outcome: "Une évaluation de la tolérance aux dommages d'une pièce fissurée et un stratifié composite dimensionné puis vérifié au regard de critères de rupture.",
    modules: [
      ["Mécanique linéaire élastique de la rupture", "Taux de restitution d'énergie, facteurs d'intensité de contraintes, ténacité et ses méthodes d'essai"],
      ["Rupture élastoplastique", "Plasticité en pointe de fissure, ouverture en fond de fissure, intégrale J, courbes de résistance"],
      ["Propagation des fissures de fatigue", "Loi de Paris, fermeture de fissure, chargements d'amplitude variable, conception tolérante aux dommages"],
      ["Fatigue avancée", "Méthodes fondées sur la relation déformation–durée de vie, fatigue multiaxiale, fatigue des assemblages soudés, fatigue à très grand nombre de cycles"],
      ["Mécanique des composites", "Micromécanique, rigidité du pli, théorie classique des stratifiés, effets hygrothermiques"],
      ["Rupture et fabrication des composites", "Critères de rupture, délaminage, endommagement par impact, procédés de fabrication, contrôle non destructif"]
    ]
  },
  "ME-508": {
    title: "Commande moderne, estimation et robotique",
    summary: "Concevez des lois de commande et des estimateurs multivariables, et appliquez-les aux robots manipulateurs et aux robots mobiles.",
    prereq: "ME-303 et ME-305, ainsi que l'algèbre linéaire.",
    outcome: "Un estimateur d'état et une commande optimale pour un robot, testés en simulation en présence de bruit, de perturbations et d'erreurs de modèle.",
    modules: [
      ["Analyse dans l'espace d'état", "Commandabilité et observabilité, formes canoniques, placement de pôles, observateurs"],
      ["Commande optimale", "Régulateur linéaire quadratique, principe du minimum, programmation dynamique"],
      ["Estimation", "Moindres carrés, filtre de Kalman, filtres de Kalman étendu et sans parfum, fusion de capteurs"],
      ["Commande robuste et non linéaire", "Incertitudes et marges de robustesse, aperçu de la commande H-infini, synthèse par la méthode de Lyapunov, linéarisation par bouclage, commande par modes glissants"],
      ["Commande prédictive", "Optimisation à horizon glissant, contraintes, stabilité, mise en œuvre en temps réel"],
      ["Dynamique et commande des robots", "Dynamique des manipulateurs, commande par couple calculé et commande en impédance, aperçu de la localisation et de la cartographie"]
    ]
  },
  "ME-509": {
    title: "Méthodologie de la recherche et mémoire de master",
    summary: "Planifiez, menez et rédigez un travail de recherche au niveau d'exigence d'un mémoire de master.",
    prereq: "Quatre cours de niveau master, au choix.",
    outcome: "Un projet de mémoire, une revue de la littérature et un rapport complet, au format d'un mémoire, sur un projet personnel.",
    modules: [
      ["Formuler une question de recherche", "Repérage d'une lacune, objectifs et hypothèses, périmètre, éthique et intégrité scientifique"],
      ["Revue de la littérature", "Recherche dans les bases de données, lecture critique, gestion des références, rédaction d'une revue"],
      ["Conception des expériences", "Plans d'expériences, instrumentation et étalonnage, incertitudes de mesure"],
      ["Analyse des données", "Inférence statistique, régression, tests d'hypothèses, analyse reproductible"],
      ["Études de modélisation", "Vérification et validation, analyse de sensibilité, présentation des travaux de simulation"],
      ["Rédiger et soutenir", "Structure du mémoire, figures et tableaux, rédaction scientifique, présentation orale et réponses aux questions"]
    ]
  },
  "ME-701": {
    title: "Turbulence : théorie, modélisation et simulation",
    summary: "Étudiez la turbulence, de ses fondements statistiques aux modèles et aux simulations employés dans la recherche actuelle.",
    prereq: "ME-503.",
    outcome: "Une comparaison critique de modèles de turbulence avec des données de simulation numérique directe pour un écoulement, rédigée sous la forme d'un article de recherche.",
    modules: [
      ["Description statistique", "Moyennes, corrélations et spectres, équations de Navier–Stokes moyennées au sens de Reynolds, problème de fermeture"],
      ["Échelles de la turbulence", "Cascade d'énergie, hypothèses de Kolmogorov, intermittence"],
      ["Écoulements cisaillés libres", "Jets, sillages et couches de mélange, autosimilitude, entraînement"],
      ["Écoulements de paroi", "Loi de paroi, structure des écoulements de canal et de couche limite, structures cohérentes, rugosité"],
      ["Modélisation en moyenne de Reynolds", "Modèles à viscosité turbulente, modèles de transport des tensions de Reynolds, limites de validité de chacun"],
      ["Simulations résolvant les échelles", "Simulation des grandes échelles et modèles de sous-maille, méthodes hybrides, simulation numérique directe, fermetures fondées sur les données"]
    ]
  },
  "ME-702": {
    title: "Mécanique des solides non linéaire et numérique",
    summary: "Formulez et implémentez les modèles de matériaux et de structures sur lesquels reposent les codes éléments finis de recherche.",
    prereq: "ME-502 et ME-304.",
    outcome: "Votre propre implémentation d'une loi de comportement non linéaire dans un code éléments finis, vérifiée sur des cas tests de référence.",
    modules: [
      ["Formulation éléments finis non linéaire", "Formulations lagrangiennes totale et actualisée, linéarisation, méthodes de Newton et de longueur d'arc"],
      ["Plasticité", "Surfaces de charge, lois d'écoulement, écrouissages isotrope et cinématique, algorithmes de retour sur la surface de charge"],
      ["Inélasticité en grandes déformations", "Décomposition multiplicative, dérivées objectives des contraintes, viscoplasticité et fluage"],
      ["Endommagement et rupture", "Mécanique de l'endommagement continu, zones cohésives, méthode des éléments finis étendue, rupture par champ de phase"],
      ["Mécanique multi-échelle", "Homogénéisation, volumes élémentaires représentatifs, plasticité cristalline"],
      ["Dynamique, contact et instabilités", "Intégration temporelle explicite, algorithmes de contact, flambement et post-flambement"]
    ]
  },
  "ME-703": {
    title: "Écoulements multiphasiques et transferts aux échelles micro et nanométriques",
    summary: "Modélisez les écoulements avec interfaces, particules et changement de phase, ainsi que les transferts aux échelles où les hypothèses des milieux continus ne tiennent plus.",
    prereq: "ME-503 et ME-505.",
    outcome: "Une étude par simulation d'un problème multiphasique ou à micro-échelle, validée par comparaison avec des expériences publiées.",
    modules: [
      ["Interfaces et capillarité", "Tension superficielle, mouillage et lignes de contact, écoulements capillaires, instabilités interfaciales"],
      ["Écoulements dispersés", "Gouttes, bulles et particules ; forces de traînée et de portance ; modèles Euler–Euler et Euler–Lagrange"],
      ["Méthodes de résolution des interfaces", "Méthodes VOF (volume de fluide), level-set (lignes de niveau) et de suivi de front, méthode de Boltzmann sur réseau"],
      ["Écoulements avec changement de phase", "Ébullition et condensation à l'échelle de l'interface, cavitation, sprays et atomisation"],
      ["Microfluidique", "Écoulements à faible nombre de Reynolds en canal, électrocinétique, microfluidique de gouttes, glissement et raréfaction"],
      ["Transport d'énergie à l'échelle nanométrique", "Phonons et électrons, équation de transport de Boltzmann, résistance thermique d'interface, dynamique moléculaire"]
    ]
  },
  "ME-704": {
    title: "Apprentissage automatique scientifique, optimisation et incertitudes",
    summary: "Associez données, modèles physiques et optimisation pour concevoir et prévoir en présence d'incertitudes.",
    prereq: "ME-501 et la programmation en Python.",
    outcome: "Un modèle de substitution, une conception optimisée et une analyse d'incertitudes pour un système d'ingénierie, avec un code reproductible.",
    modules: [
      ["Apprentissage statistique pour l'ingénieur", "Régression et régularisation, processus gaussiens, sélection de modèles, validation"],
      ["Modèles réduits et modèles de substitution", "Décomposition orthogonale aux valeurs propres, décomposition en modes dynamiques, modèles réduits par projection"],
      ["Réseaux de neurones pour les systèmes physiques", "Entraînement et généralisation, réseaux informés par la physique, opérateurs neuronaux, leurs limites"],
      ["Optimisation de la conception", "Méthodes à gradient, sensibilités par la méthode adjointe, contraintes, optimisation multi-objectif"],
      ["Optimisation topologique et optimisation de forme", "Méthodes de densité et méthodes level-set, contraintes de fabrication, conception pour la fabrication additive"],
      ["Quantification des incertitudes", "Méthodes d'échantillonnage, chaos polynomial, inférence et calibration bayésiennes, analyse de fiabilité"]
    ]
  },
  "ME-705": {
    title: "La recherche doctorale : du projet de thèse à la soutenance",
    summary: "Parcourez les étapes d'un doctorat : définir une contribution originale, la publier et la soutenir.",
    prereq: "ME-509, ou un master comportant un mémoire de recherche.",
    outcome: "Un projet de recherche doctorale complet et un manuscrit au format d'un article de revue, chacun révisé à l'issue d'une évaluation structurée par les pairs.",
    modules: [
      ["Une contribution originale", "Cartographie d'un domaine, repérage des problèmes ouverts, nouveauté et portée"],
      ["Le projet de recherche", "Objectifs, méthodes, risques et solutions de repli, calendrier, moyens et financement"],
      ["Rigueur et reproductibilité", "Rigueur expérimentale et numérique, gestion des données, code ouvert, bon usage des statistiques"],
      ["Publier", "Choix d'une revue, rédaction d'un article, réponse aux rapporteurs, qualité d'auteur et éthique de la recherche"],
      ["Communiquer ses travaux", "Communications orales et posters en congrès, écrire pour les non-spécialistes, enseignement"],
      ["La thèse et la soutenance", "Structure de la thèse, thèse sur articles, préparation de la soutenance, carrières après le doctorat"]
    ]
  },
  "ME-901": {
    title: "Préparation aux examens : mathématiques de l'ingénieur et aptitudes",
    summary: "Révisez les épreuves de mathématiques et de raisonnement communes aux concours d'ingénieurs et aux tests d'admission en master et en doctorat.",
    prereq: "Mathématiques de première et de deuxième année d'université.",
    outcome: "Vos résultats, en temps limité, à trois épreuves complètes de mathématiques et d'aptitudes, avec une liste personnelle des points faibles à revoir.",
    modules: [
      ["Algèbre linéaire et analyse", "Matrices et valeurs propres, limites, dérivation et intégration, intégrales multiples, calcul vectoriel"],
      ["Équations différentielles et transformées", "Équations du premier ordre et d'ordre supérieur, transformées de Laplace, aperçu des équations aux dérivées partielles"],
      ["Probabilités et statistiques", "Variables aléatoires, lois usuelles, espérance et variance, régression, tests d'hypothèses"],
      ["Méthodes numériques et variable complexe", "Recherche de racines, intégration numérique, résolution numérique des équations différentielles, fonctions analytiques et résidus"],
      ["Raisonnement quantitatif et logique", "Arithmétique et interprétation de données, raisonnement logique et spatial, aptitude verbale"],
      ["Technique d'examen", "Lecture du programme et du barème, répartition du temps, notation négative, entraînement à la calculatrice et au formulaire de référence"]
    ]
  },
  "ME-902": {
    title: "Préparation aux examens : mécanique, matériaux et conception",
    summary: "Entraînez-vous aux questions de mécanique appliquée et de conception posées à des examens tels que le GATE en génie mécanique et les examens FE et PE en génie mécanique.",
    prereq: "ME-103, ME-201, ME-205 et ME-301, ou les cours universitaires équivalents.",
    outcome: "Des tests thématiques en temps limité sur chaque sujet et une fiche de révision des formules et des résultats classiques, rédigée par vos soins.",
    modules: [
      ["Mécanique générale", "Équilibre, treillis et portiques, frottement, cinématique et cinétique, travail et énergie, impulsion et quantité de mouvement"],
      ["Résistance des matériaux", "Contraintes et déformations, torsion, flexion et cisaillement, flèche, poteaux, réservoirs sous pression, cercle de Mohr"],
      ["Théorie des mécanismes et des machines", "Mécanismes, analyse des vitesses et des accélérations, engrenages et trains d'engrenages, volants d'inertie, régulateurs centrifuges, équilibrage"],
      ["Vibrations", "Vibrations libres et forcées, amortissement, vitesses critiques, isolation vibratoire"],
      ["Construction mécanique", "Critères de résistance, fatigue, assemblages boulonnés et soudés, arbres, roulements, engrenages, embrayages et freins"],
      ["Exercices de synthèse et bilan", "Problèmes portant sur plusieurs sujets, questions à réponse numérique, erreurs fréquentes, plan de révision final"]
    ]
  },
  "ME-903": {
    title: "Préparation aux examens : thermique et mécanique des fluides",
    summary: "Entraînez-vous aux questions de thermodynamique, de mécanique des fluides et de transfert thermique qui rapportent le plus de points aux concours.",
    prereq: "ME-202, ME-203 et ME-302, ou les cours universitaires équivalents.",
    outcome: "Des tests thématiques en temps limité sur chaque sujet et une fiche de révision des formules, des diagrammes et des résultats classiques, rédigée par vos soins.",
    modules: [
      ["Thermodynamique", "Propriétés et transformations, premier et second principes, entropie, exergie"],
      ["Cycles moteurs et cycles frigorifiques", "Cycles de Rankine, d'Otto, de Diesel et de Brayton, réfrigération à compression de vapeur, psychrométrie"],
      ["Mécanique des fluides", "Statique des fluides, équation de Bernoulli, bilans de quantité de mouvement, écoulement visqueux en conduite, couches limites"],
      ["Turbomachines", "Triangles des vitesses, turbines Pelton, Francis et Kaplan, pompes et compresseurs centrifuges"],
      ["Transfert thermique", "Conduction et ailettes, corrélations de convection, échanges radiatifs, calcul des échangeurs de chaleur"],
      ["Exercices de synthèse et bilan", "Problèmes portant sur plusieurs sujets, utilisation rapide des tables et des diagrammes, erreurs fréquentes, plan de révision final"]
    ]
  },
  "ME-904": {
    title: "Préparation aux examens : fabrication, génie industriel et examens blancs",
    summary: "Parcourez le programme de production et de génie industriel, puis passez des examens blancs complets dans les conditions réelles.",
    prereq: "ME-204, ou le cours universitaire équivalent. Suivez d'abord les cours ME-901 à ME-903.",
    outcome: "Cinq examens blancs complets avec analyse des résultats, et un plan de préparation pour les dernières semaines avant votre examen.",
    modules: [
      ["Matériaux de l'ingénieur", "Structure et propriétés, diagrammes de phases, traitements thermiques, essais mécaniques"],
      ["Fonderie, mise en forme et assemblage", "Conception des pièces moulées et défauts de fonderie, calculs de laminage, de forgeage, d'extrusion et de travail des tôles, procédés de soudage"],
      ["Usinage et métrologie", "Mécanique de la coupe, durée de vie des outils et économie de l'usinage, procédés d'usinage non conventionnels, tolérances, ajustements et mesure"],
      ["Gestion de production et recherche opérationnelle", "Prévision, modèles de gestion des stocks, ordonnancement, programmation linéaire, files d'attente, réseaux de projet (PERT et CPM)"],
      ["Examens blancs complets", "Épreuves en temps limité au format de votre examen, analyse des résultats, révision à partir de votre journal d'erreurs"],
      ["Entretiens et admissions", "Entretiens techniques, dossiers de candidature en master et en doctorat, lettres de motivation, choix d'un programme"]
    ]
  }
});
