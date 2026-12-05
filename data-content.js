/* Contenus des jeux et quiz du site d'Adam B. */
window.CONTENT = {};

/* ---------- ASTRONOMIE : quiz par niveau ---------- */
CONTENT.astroQuiz = {
  1: { titre: "Niveau 1 · Découverte", icon: "🌙", q: [
    { q: "Le Soleil est…", c: ["une étoile", "une planète", "un satellite"], a: 0, e: "Le Soleil produit sa propre lumière : c'est une étoile." },
    { q: "La Lune est…", c: ["le satellite de la Terre", "une étoile", "une planète"], a: 0, e: "La Lune tourne autour de la Terre : c'est son satellite." },
    { q: "Une étoile…", c: ["produit sa propre lumière", "est éclairée par le Soleil", "tourne autour d'une planète"], a: 0, e: "Une étoile produit sa lumière ; une planète et un satellite sont éclairés." },
    { q: "En combien de temps la Terre tourne-t-elle sur elle-même ?", c: ["24 heures", "1 mois", "1 an"], a: 0, e: "Un tour sur elle-même en 24 h : c'est une journée, avec le jour et la nuit." },
    { q: "En combien de temps la Terre fait-elle le tour du Soleil ?", c: ["1 an (365 jours ¼)", "1 jour", "1 mois"], a: 0, e: "Une révolution autour du Soleil dure un an." },
    { q: "Pourquoi y a-t-il le jour et la nuit ?", c: ["Parce que la Terre tourne sur elle-même", "Parce que le Soleil tourne autour de la Terre", "Parce que la Lune cache le Soleil"], a: 0, e: "Le Soleil ne bouge pas dans notre ciel : c'est la Terre qui tourne." },
    { q: "Combien de temps dure un cycle complet de phases de la Lune ?", c: ["Environ 29,5 jours", "7 jours", "365 jours"], a: 0, e: "De nouvelle Lune en nouvelle Lune : environ 29 jours et demi." },
    { q: "Quand on ne voit pas du tout la Lune, c'est…", c: ["la nouvelle Lune", "la pleine Lune", "le premier quartier"], a: 0, e: "À la nouvelle Lune, la face éclairée est tournée vers le Soleil, pas vers nous." },
    { q: "La Lune dessine un « C » dans le ciel. Elle est…", c: ["décroissante", "croissante"], a: 0, e: "La Lune est « menteuse » : un C veut dire qu'elle décroît !" },
    { q: "Combien y a-t-il de planètes dans le système solaire ?", c: ["8", "9", "12"], a: 0, e: "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune." },
    { q: "Quelle est la plus grande planète ?", c: ["Jupiter", "Saturne", "la Terre"], a: 0, e: "Jupiter est une planète géante : la plus grande de toutes." },
    { q: "Quelle est la planète la plus chaude ?", c: ["Vénus", "Mercure", "Mars"], a: 0, e: "Vénus, à cause de son épaisse atmosphère qui garde la chaleur." },
    { q: "Quelle planète est la plus proche du Soleil ?", c: ["Mercure", "Vénus", "Mars"], a: 0, e: "Mercure est la 1re planète, et aussi la plus petite." },
    { q: "Depuis 2006, Pluton est…", c: ["une planète naine", "la 9e planète", "une étoile"], a: 0, e: "Pluton est trop petite : on l'appelle planète naine." }
  ]},
  2: { titre: "Niveau 2 · Explorateur", icon: "🪐", q: [
    { q: "Quelles planètes sont rocheuses (telluriques) ?", c: ["Mercure, Vénus, Terre, Mars", "Jupiter, Saturne, Uranus, Neptune", "Terre, Jupiter, Mars, Neptune"], a: 0, e: "Les 4 premières sont petites et rocheuses, les 4 dernières sont géantes." },
    { q: "Où se trouve la ceinture d'astéroïdes ?", c: ["Entre Mars et Jupiter", "Entre la Terre et Mars", "Autour de la Lune"], a: 0, e: "Des milliers de rochers tournent entre Mars et Jupiter." },
    { q: "Une comète, c'est…", c: ["une boule de glace qui fait une queue près du Soleil", "une étoile qui tombe", "une petite planète rocheuse"], a: 0, e: "En s'approchant du Soleil, la glace se transforme en gaz : la queue apparaît." },
    { q: "1 unité astronomique (UA), c'est…", c: ["150 millions de km", "150 000 km", "1 million de km"], a: 0, e: "C'est la distance entre la Terre et le Soleil." },
    { q: "Une étoile bleue est…", c: ["très chaude", "moins chaude qu'une étoile rouge", "glacée"], a: 0, e: "Bleue = très chaude ; rouge = moins chaude." },
    { q: "Combien y a-t-il de constellations officielles ?", c: ["88", "12", "1 000"], a: 0, e: "Les astronomes ont découpé le ciel en 88 constellations." },
    { q: "Quelle constellation aide à trouver l'étoile polaire ?", c: ["La Grande Ourse", "Orion", "Le Lion"], a: 0, e: "On prolonge le bord de la « casserole » de la Grande Ourse." },
    { q: "L'étoile polaire indique…", c: ["le nord", "le sud", "l'ouest"], a: 0, e: "Elle est presque au-dessus du pôle Nord." },
    { q: "Pourquoi les étoiles scintillent-elles ?", c: ["À cause de l'air qui bouge", "Elles s'allument et s'éteignent", "Elles tournent très vite"], a: 0, e: "L'atmosphère de la Terre bouge et fait « trembler » leur lumière." },
    { q: "Comment s'appelle notre galaxie ?", c: ["La Voie lactée", "Andromède", "Le Sombrero"], a: 0, e: "Une spirale barrée de plus de 100 milliards d'étoiles." },
    { q: "Quelle est la grande galaxie la plus proche de nous ?", c: ["Andromède", "La Voie lactée", "Orion"], a: 0, e: "Andromède et la Voie lactée se rapprochent tout doucement." },
    { q: "Quelle est notre « adresse » dans l'Univers ?", c: ["Terre → système solaire → Voie lactée → Univers", "Terre → Voie lactée → système solaire → Univers", "Voie lactée → Terre → Univers"], a: 0, e: "Du plus petit au plus grand : la Terre est dans le système solaire, lui-même dans la Voie lactée." },
    { q: "Le télescope utilise…", c: ["un miroir", "uniquement des lentilles", "un aimant"], a: 0, e: "La lunette utilise des lentilles, le télescope un miroir." },
    { q: "Pour lire une carte du ciel la nuit, on utilise…", c: ["une lampe rouge", "une lampe blanche très forte", "le flash du téléphone"], a: 0, e: "La lumière rouge n'éblouit pas : les yeux restent habitués au noir." },
    { q: "La pollution lumineuse…", c: ["cache les étoiles et dérange les animaux", "aide à voir les étoiles", "n'existe qu'à la campagne"], a: 0, e: "Les lumières des villes éclairent le ciel et gaspillent de l'énergie." }
  ]},
  3: { titre: "Niveau 3 · Expert", icon: "🌌", q: [
    { q: "Où naît une étoile ?", c: ["Dans une nébuleuse", "Dans un trou noir", "Sur une planète"], a: 0, e: "Un nuage de gaz et de poussières se contracte grâce à la gravité." },
    { q: "Grâce à quoi une étoile brille-t-elle ?", c: ["La fusion de l'hydrogène en hélium", "Un énorme feu de bois", "L'électricité"], a: 0, e: "C'est la fusion nucléaire, au cœur de l'étoile." },
    { q: "Comment finira une étoile comme le Soleil ?", c: ["Géante rouge, puis naine blanche", "Supernova, puis trou noir", "Elle va geler"], a: 0, e: "Les étoiles moyennes gonflent en géante rouge, puis deviennent une naine blanche." },
    { q: "Une étoile très massive finit…", c: ["en supernova, puis étoile à neutrons ou trou noir", "en naine blanche tranquille", "en planète"], a: 0, e: "C'est sa masse qui décide de sa fin." },
    { q: "Où est la ceinture de Kuiper ?", c: ["Après Neptune (30 à 50 UA)", "Entre Mars et Jupiter", "Autour de la Lune"], a: 0, e: "Pluton y habite ! C'est un anneau plat, comme un donut." },
    { q: "Le nuage de Oort a la forme…", c: ["d'une bulle tout autour du système solaire", "d'un anneau plat", "d'une spirale"], a: 0, e: "Une immense sphère de noyaux de comètes." },
    { q: "Un trou noir, c'est…", c: ["une zone d'où même la lumière ne peut pas s'échapper", "un trou dans le sol de Mars", "une étoile éteinte toute froide"], a: 0, e: "Sa gravité est tellement forte que rien ne ressort." },
    { q: "La frontière d'un trou noir s'appelle…", c: ["l'horizon des événements", "la ceinture de Kuiper", "la couronne"], a: 0, e: "Une fois passé l'horizon des événements, impossible de revenir." },
    { q: "En quelle année a-t-on photographié un trou noir pour la première fois (M87*) ?", c: ["2019", "1969", "2001"], a: 0, e: "Puis Sagittarius A*, celui du centre de la Voie lactée, en 2022." },
    { q: "Une année-lumière, c'est…", c: ["une distance (environ 9 500 milliards de km)", "une durée d'un an", "la vitesse de la lumière"], a: 0, e: "C'est la distance parcourue par la lumière en un an." },
    { q: "Regarder très loin dans l'Univers, c'est…", c: ["voir le passé", "voir le futur", "voir le présent"], a: 0, e: "La lumière a mis du temps à arriver jusqu'à nous." },
    { q: "Quel âge a l'Univers ?", c: ["Environ 13,8 milliards d'années", "Environ 4 500 ans", "Il n'a pas d'âge"], a: 0, e: "Il est né du Big Bang." },
    { q: "« L'Univers est en expansion » veut dire que…", c: ["les galaxies s'éloignent les unes des autres", "les étoiles grossissent", "la Terre s'éloigne du Soleil"], a: 0, e: "Comme des points dessinés sur un ballon qu'on gonfle." },
    { q: "Où ont été fabriqués les éléments de notre corps ?", c: ["Dans les étoiles", "Sur la Lune", "Dans les océans"], a: 0, e: "Nous sommes faits de poussières d'étoiles !" }
  ]}
};

CONTENT.planets = [
  { n: "Mercure", col: "#a8a29e", r: 14, type: "rocheuse", f: ["La plus proche du Soleil.", "La plus petite planète.", "Pas d'air : très chaude le jour, glacée la nuit."] },
  { n: "Vénus", col: "#f6c56b", r: 20, type: "rocheuse", f: ["La planète la plus chaude (plus de 450 °C).", "Couverte d'épais nuages.", "On la voit briller le soir : « l'étoile du Berger »."] },
  { n: "Terre", col: "#4f8ff7", r: 21, type: "rocheuse", img: "earth", f: ["Notre planète, la seule où l'on connaît la vie.", "Recouverte d'eau aux deux tiers.", "Elle a un satellite : la Lune."] },
  { n: "Mars", col: "#e2603b", r: 16, type: "rocheuse", img: "mars", f: ["La planète rouge, à cause de la rouille de son sol.", "Elle a le plus haut volcan : Olympus Mons.", "Des robots l'explorent en ce moment."] },
  { n: "Jupiter", col: "#d9a066", r: 44, type: "géante", img: "jupiter", f: ["La plus grande planète.", "Sa Grande Tache rouge est une tempête géante.", "Galilée a vu ses 4 grandes lunes en 1610."] },
  { n: "Saturne", col: "#e8cf8f", r: 38, ring: true, type: "géante", img: "saturn", f: ["Célèbre pour ses anneaux de glace et de roche.", "Si légère qu'elle flotterait dans une baignoire géante !", "Sa plus grande lune s'appelle Titan."] },
  { n: "Uranus", col: "#8fd8e0", r: 28, type: "géante", f: ["Une géante de glace bleu-vert.", "Elle tourne couchée sur le côté !", "Découverte en 1781 par William Herschel."] },
  { n: "Neptune", col: "#4166f5", r: 27, type: "géante", f: ["La plus éloignée du Soleil.", "Les vents les plus forts du système solaire.", "Une année y dure environ 165 ans terrestres."] }
];

/* ---------- MON GARAGE ---------- */
CONTENT.cars = [
  { id: "01", nom: "Bugatti Chiron", marque: "Bugatti", pays: "France", flag: "france", type: "Hypercar", miniature: "bleue",
    f: ["Fabriquée à Molsheim, en Alsace.", "Son moteur W16 développe 1 500 chevaux !", "Elle porte le nom du pilote Louis Chiron."], credit: "MrWalkr — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Blue_Bugatti_Chiron.jpg" },
  { id: "02", nom: "Lamborghini Sián", marque: "Lamborghini", pays: "Italie", flag: "italie", type: "Supercar hybride", miniature: "vert bouteille",
    f: ["La première Lamborghini hybride.", "« Sián » veut dire « éclair » dans le dialecte de Bologne.", "Fabriquée en très petite série."], credit: "Johannes Maximilian — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Lamborghini_Si%C3%A1n_IAA_2019_JM_1094.jpg" },
  { id: "03", nom: "Toyota Alphard", marque: "Toyota", pays: "Japon", flag: "japon", type: "Grand monospace de luxe", miniature: "blanche",
    f: ["Un salon sur roues, avec des fauteuils très confortables.", "Très populaire au Japon et en Asie.", "Toyota est le plus grand constructeur japonais."], credit: "Chanokchon — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2023_Toyota_Alphard_2.5_HEV_Luxury.jpg" },
  { id: "04", nom: "Audi RS 7 Sportback", marque: "Audi", pays: "Allemagne", flag: "allemagne", type: "Berline sportive", miniature: "noire",
    f: ["Un moteur V8 de 600 chevaux environ.", "Les 4 anneaux d'Audi rappellent 4 marques réunies.", "« RS » veut dire RennSport : sport de course."], credit: "Wilfredo Rodríguez (Wilfredor) — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Black_Audi_RS_7_on_Avenue_Calixa-Lavall%C3%A9e,_Quebec_City.jpg" },
  { id: "05", nom: "Range Rover SV 2022", marque: "Land Rover", pays: "Royaume-Uni", flag: "royaume-uni", type: "4x4 de luxe", miniature: "blanche, toit bronze",
    f: ["Un 4x4 anglais très luxueux.", "Il peut rouler sur les chemins comme sur la route.", "La version SV est faite sur mesure."], credit: "Damian B Oh — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Land_Rover_Range_Rover_P615_SV_LWB_L460_Ostuni_Pearl_White_(11).jpg" },
  { id: "06", nom: "Honda Accord", marque: "Honda", pays: "Japon", flag: "japon", type: "Berline familiale", miniature: "blanche",
    f: ["Une berline familiale fabriquée depuis 1976.", "Honda fabrique aussi des motos et même des robots !", "Elle existe en version hybride."], credit: "Cutlass — CC0 (domaine public)", url: "https://commons.wikimedia.org/wiki/File:2023_Honda_Accord_EX_in_Platinum_White_Pearl,_front_right,_04-26-2025.jpg" },
  { id: "07", nom: "BMW 530 Li", marque: "BMW", pays: "Allemagne", flag: "allemagne", type: "Grande berline", miniature: "blanche",
    f: ["Le « L » veut dire « longue » : plus de place à l'arrière.", "BMW vient de Munich, en Bavière.", "Le logo bleu et blanc rappelle le drapeau de la Bavière."], credit: "JamesYoung8167 — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:BMW_5-Series_G38_Li_Facelift_Xiamen_01_2022-06-03.jpg" },
  { id: "08", nom: "Volkswagen Tiguan L Pro", marque: "Volkswagen", pays: "Allemagne", flag: "allemagne", type: "SUV familial", miniature: "bleu clair",
    f: ["Une version longue du Tiguan, vendue en Chine.", "Volkswagen veut dire « voiture du peuple ».", "Le siège de Volkswagen est à Wolfsburg."], credit: "Dinkun Chen — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:VOLKSWAGEN_TIGUAN_L_PRO_China_(3).jpg" },
  { id: "09", nom: "Volkswagen Polo Plus", marque: "Volkswagen", pays: "Allemagne", flag: "allemagne", type: "Citadine", miniature: "dorée",
    f: ["Une petite voiture pratique pour la ville.", "La Polo existe depuis 1975.", "La version « Plus » est un peu plus grande."], credit: "Jengtingchen — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Volkswagen_Polo_Plus_001.jpg" },
  { id: "10", nom: "Škoda Rapid", marque: "Škoda", pays: "Tchéquie", flag: "tchequie", type: "Berline compacte", miniature: "gris clair",
    f: ["Škoda est une marque tchèque très ancienne (1895).", "Elle a commencé par fabriquer des vélos !", "Son usine est à Mladá Boleslav."], credit: "Rutger van der Maar — CC BY 2.0 (photo recadrée)", url: "https://commons.wikimedia.org/wiki/File:%C5%A0koda_Rapid_rear.jpg" },
  { id: "11", nom: "BYD Atto 3", marque: "BYD", pays: "Chine", flag: "chine", type: "SUV 100 % électrique", miniature: "bleu foncé",
    f: ["Elle roule à l'électricité : aucun pot d'échappement !", "BYD veut dire « Build Your Dreams » : construis tes rêves.", "BYD fabrique aussi des batteries et des bus."], credit: "Alexander-93 — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:BYD_Atto_3_1X7A7106.jpg" },
  { id: "12", nom: "Toyota Land Cruiser 300", marque: "Toyota", pays: "Japon", flag: "japon", type: "4x4 tout-terrain", miniature: "noire",
    f: ["Un 4x4 robuste qui traverse déserts et montagnes.", "Le Land Cruiser existe depuis 1951.", "On le voit partout dans le monde."], credit: "Captainmorlypogi1959 — CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_300_4x4_VXR_2025_(15).jpg" }
];

CONTENT.garageMaths = [
  { q: "Dans mon garage, il y a 12 voitures. Combien sont japonaises ? (Indice : cherche Toyota et Honda !)", c: ["3", "2", "4"], a: 0, e: "Alphard + Accord + Land Cruiser = 3 voitures japonaises." },
  { q: "J'ai 4 voitures allemandes (Audi, BMW et 2 Volkswagen). Combien de voitures ne sont PAS allemandes sur 12 ?", c: ["8", "6", "4"], a: 0, e: "12 − 4 = 8." },
  { q: "Une voiture miniature au 1:18 est 18 fois plus petite que la vraie. Si ma miniature mesure 25 cm, combien mesure la vraie voiture ?", c: ["450 cm (4,50 m)", "43 cm", "250 cm"], a: 0, e: "25 × 18 = 450 cm, soit 4,50 m." },
  { q: "Chaque voiture a 4 roues. Combien de roues dans tout mon garage de 12 voitures ?", c: ["48", "16", "44"], a: 0, e: "12 × 4 = 48 roues." },
  { q: "Je range mes 12 voitures sur 3 étagères, avec le même nombre sur chacune. Combien par étagère ?", c: ["4", "3", "6"], a: 0, e: "12 ÷ 3 = 4 voitures par étagère." },
  { q: "La Bugatti Chiron a 1 500 chevaux. Une petite citadine en a 100. Combien de fois plus ?", c: ["15 fois", "150 fois", "5 fois"], a: 0, e: "1 500 ÷ 100 = 15." },
  { q: "Quelle fraction de mon garage est japonaise ? (3 voitures sur 12)", c: ["1/4", "1/3", "1/2"], a: 0, e: "3/12 = 1/4 : un quart du garage." },
  { q: "Une voiture roule à 90 km/h. Quelle distance parcourt-elle en 2 heures ?", c: ["180 km", "92 km", "45 km"], a: 0, e: "90 × 2 = 180 km." }
];

/* ---------- FRANÇAIS ---------- */
CONTENT.homophones = [
  ["Adam ___ un télescope.", "a", ["a", "à"]], ["Je vais ___ l'école à pied.", "à", ["a", "à"]], ["Elle ___ vu la Lune hier soir.", "a", ["a", "à"]],
  ["On joue ___ la marelle dans la cour.", "à", ["a", "à"]], ["Le pilote ___ gagné la course.", "a", ["a", "à"]], ["Nous partons ___ Marseille.", "à", ["a", "à"]],
  ["Le ciel ___ tout noir ce soir.", "est", ["et", "est"]], ["J'aime les maths ___ la poésie.", "et", ["et", "est"]], ["Saturne ___ une planète géante.", "est", ["et", "est"]],
  ["Le chat ___ le chien dorment.", "et", ["et", "est"]], ["La voiture ___ bleue ___ rapide.", "est … et", ["est … et", "et … est"]],
  ["Les planètes ___ rondes.", "sont", ["son", "sont"]], ["Il range ___ cartable.", "son", ["son", "sont"]], ["Mes amis ___ très gentils.", "sont", ["son", "sont"]],
  ["Paul prête ___ livre à Léa.", "son", ["son", "sont"]], ["Les étoiles ___ loin de nous.", "sont", ["son", "sont"]],
  ["___ regarde les étoiles avec papa.", "On", ["On", "Ont"]], ["Les élèves ___ fini leur travail.", "ont", ["on", "ont"]], ["Ils ___ une maîtresse au top !", "ont", ["on", "ont"]],
  ["Demain, ___ ira au planétarium.", "on", ["on", "ont"]], ["Mes cousins ___ trois chats.", "ont", ["on", "ont"]]
];

CONTENT.conjugaison = [
  { q: "Être au présent : nous…", c: ["sommes", "sont", "êtes"], a: 0 },
  { q: "Avoir au présent : ils…", c: ["ont", "on", "avons"], a: 0 },
  { q: "Aller au présent : je…", c: ["vais", "va", "allons"], a: 0 },
  { q: "Faire au présent : vous…", c: ["faites", "faisez", "font"], a: 0 },
  { q: "Jouer au présent : tu…", c: ["joues", "joue", "jouent"], a: 0 },
  { q: "Finir au présent : nous…", c: ["finissons", "finons", "finissez"], a: 0 },
  { q: "Chanter au futur : je…", c: ["chanterai", "chanterais", "chantais"], a: 0 },
  { q: "Être au futur : tu…", c: ["seras", "sera", "es"], a: 0 },
  { q: "Aller au futur : nous…", c: ["irons", "allerons", "allons"], a: 0 },
  { q: "Avoir à l'imparfait : il…", c: ["avait", "avais", "aura"], a: 0 },
  { q: "Être à l'imparfait : nous…", c: ["étions", "étaient", "sommes"], a: 0 },
  { q: "Manger à l'imparfait : je…", c: ["mangeais", "mangais", "mangerai"], a: 0 },
  { q: "Jouer au passé composé : j'…", c: ["ai joué", "suis joué", "ai jouer"], a: 0 },
  { q: "Aller au passé composé : elle…", c: ["est allée", "a allé", "est allé"], a: 0 },
  { q: "Voir au passé composé : nous…", c: ["avons vu", "sommes vus", "avons voir"], a: 0 },
  { q: "« Demain, je ___ à la piscine. » (aller)", c: ["irai", "vais aller", "allais"], a: 0, e: "« Demain » → futur : j'irai." },
  { q: "« Hier, nous ___ au parc. » (jouer, passé composé)", c: ["avons joué", "jouons", "jouerons"], a: 0 },
  { q: "« Autrefois, les enfants ___ à la plume. » (écrire)", c: ["écrivaient", "écrivent", "écriront"], a: 0, e: "« Autrefois » → imparfait." }
];

CONTENT.grammaire = [
  { q: "Dans « Le petit chat dort », quel mot est le verbe ?", c: ["dort", "chat", "petit"], a: 0 },
  { q: "Dans « Le petit chat dort », quel est le sujet ?", c: ["Le petit chat", "dort", "petit"], a: 0, e: "C'est qui qui dort ? Le petit chat." },
  { q: "« rapide » est…", c: ["un adjectif", "un nom", "un verbe"], a: 0 },
  { q: "« planète » est…", c: ["un nom commun", "un nom propre", "un adjectif"], a: 0 },
  { q: "« Marseille » est…", c: ["un nom propre", "un nom commun", "un verbe"], a: 0, e: "Un nom propre commence par une majuscule." },
  { q: "Dans « les voitures rouges », « les » est…", c: ["un déterminant", "un adjectif", "un nom"], a: 0 },
  { q: "Quelle phrase est interrogative ?", c: ["As-tu vu la Lune ?", "J'ai vu la Lune.", "Regarde la Lune !"], a: 0, e: "Elle pose une question et se termine par « ? »." },
  { q: "Quelle phrase est négative ?", c: ["Je ne vois pas Saturne.", "Je vois Saturne.", "Vois-tu Saturne ?"], a: 0, e: "On reconnaît « ne… pas »." },
  { q: "Le contraire de « rapide » est…", c: ["lent", "vite", "fort"], a: 0 },
  { q: "Un synonyme de « content » est…", c: ["joyeux", "triste", "fâché"], a: 0 },
  { q: "Accorde : « des étoiles ___ »", c: ["brillantes", "brillant", "brillante"], a: 0, e: "Étoiles est féminin pluriel → brillantes." },
  { q: "Quel mot est de la même famille que « terre » ?", c: ["terrain", "tête", "tard"], a: 0 }
];

/* ---------- MATHS : problèmes ---------- */
CONTENT.problemes = [
  { q: "Un paquet contient 6 gâteaux. Combien de gâteaux dans 7 paquets ?", c: ["42", "13", "36"], a: 0, e: "7 × 6 = 42." },
  { q: "Adam a 25 €. Il achète un livre à 9 €. Combien lui reste-t-il ?", c: ["16 €", "34 €", "14 €"], a: 0, e: "25 − 9 = 16." },
  { q: "On partage 24 billes entre 4 enfants. Combien chacun ?", c: ["6", "8", "20"], a: 0, e: "24 ÷ 4 = 6." },
  { q: "Le film commence à 14 h 30 et dure 1 h 45. À quelle heure finit-il ?", c: ["16 h 15", "15 h 75", "16 h 45"], a: 0, e: "14 h 30 + 1 h = 15 h 30 ; + 45 min = 16 h 15." },
  { q: "Un rectangle mesure 5 cm sur 3 cm. Quel est son périmètre ?", c: ["16 cm", "15 cm", "8 cm"], a: 0, e: "5 + 3 + 5 + 3 = 16 cm." },
  { q: "Quelle est la moitié de 50 ?", c: ["25", "20", "100"], a: 0 },
  { q: "Combien de minutes dans 2 heures ?", c: ["120", "200", "60"], a: 0, e: "2 × 60 = 120 minutes." },
  { q: "1 kg, c'est combien de grammes ?", c: ["1 000 g", "100 g", "10 g"], a: 0 },
  { q: "Quel nombre est le plus grand ?", c: ["4 102", "4 021", "4 012"], a: 0 },
  { q: "Combien de côtés a un hexagone ?", c: ["6", "5", "8"], a: 0 },
  { q: "Un quart de 20, c'est…", c: ["5", "4", "10"], a: 0, e: "20 ÷ 4 = 5." },
  { q: "Le car part avec 38 élèves. 12 descendent, 5 montent. Combien d'élèves dans le car ?", c: ["31", "45", "21"], a: 0, e: "38 − 12 + 5 = 31." }
];

/* ---------- GÉOGRAPHIE ---------- */
CONTENT.continents = [
  { q: "Quel est le plus grand océan du monde ?", c: ["L'océan Pacifique", "L'océan Atlantique", "L'océan Indien"], a: 0 },
  { q: "Quel est le plus grand continent ?", c: ["L'Asie", "L'Afrique", "L'Europe"], a: 0 },
  { q: "Sur quel continent se trouve Marseille ?", c: ["L'Europe", "L'Afrique", "L'Asie"], a: 0 },
  { q: "Quelle mer borde Marseille ?", c: ["La mer Méditerranée", "La Manche", "La mer du Nord"], a: 0 },
  { q: "Sur quel continent est l'Égypte ?", c: ["L'Afrique", "L'Asie", "L'Europe"], a: 0 },
  { q: "Sur quel continent est le Brésil ?", c: ["L'Amérique du Sud", "L'Amérique du Nord", "L'Afrique"], a: 0 },
  { q: "Sur quel continent est le Japon ?", c: ["L'Asie", "L'Océanie", "L'Europe"], a: 0 },
  { q: "Sur quel continent est l'Australie ?", c: ["L'Océanie", "L'Asie", "L'Amérique du Sud"], a: 0 },
  { q: "Quel continent glacé se trouve au pôle Sud ?", c: ["L'Antarctique", "L'Arctique", "Le Groenland"], a: 0, e: "L'Arctique (au nord) est un océan, pas un continent." },
  { q: "Quel océan sépare l'Europe de l'Amérique ?", c: ["L'océan Atlantique", "L'océan Pacifique", "L'océan Indien"], a: 0 },
  { q: "Combien y a-t-il d'océans sur la Terre ?", c: ["5", "3", "7"], a: 0, e: "Pacifique, Atlantique, Indien, Arctique et Austral." },
  { q: "Quel est le plus long fleuve de France ?", c: ["La Loire", "La Seine", "Le Rhône"], a: 0 },
  { q: "Quel fleuve passe à Paris ?", c: ["La Seine", "La Garonne", "La Loire"], a: 0 },
  { q: "Quel est le plus haut sommet de France ?", c: ["Le mont Blanc", "Le mont Ventoux", "Le pic du Midi"], a: 0 },
  { q: "Quelle mer se trouve entre la France et l'Angleterre ?", c: ["La Manche", "La Méditerranée", "La mer Noire"], a: 0 },
  { q: "Quel fleuve se jette dans la Méditerranée, près de Marseille ?", c: ["Le Rhône", "La Seine", "La Loire"], a: 0 }
];

CONTENT.regions = [
  ["Auvergne-Rhône-Alpes", "Lyon"], ["Bourgogne-Franche-Comté", "Dijon"], ["Bretagne", "Rennes"], ["Centre-Val de Loire", "Orléans"],
  ["Corse", "Ajaccio"], ["Grand Est", "Strasbourg"], ["Hauts-de-France", "Lille"], ["Île-de-France", "Paris"], ["Normandie", "Rouen"],
  ["Nouvelle-Aquitaine", "Bordeaux"], ["Occitanie", "Toulouse"], ["Pays de la Loire", "Nantes"], ["Provence-Alpes-Côte d'Azur", "Marseille"]
];

/* ---------- ANGLAIS ---------- */
CONTENT.english = {
  "Colours": [["🔴", "red", "rouge"], ["🔵", "blue", "bleu"], ["🟢", "green", "vert"], ["🟡", "yellow", "jaune"], ["🟠", "orange", "orange"], ["🟣", "purple", "violet"], ["⚫", "black", "noir"], ["⚪", "white", "blanc"], ["🟤", "brown", "marron"]],
  "Animals": [["🐱", "cat", "chat"], ["🐶", "dog", "chien"], ["🐦", "bird", "oiseau"], ["🐟", "fish", "poisson"], ["🐴", "horse", "cheval"], ["🐰", "rabbit", "lapin"], ["🦁", "lion", "lion"], ["🐘", "elephant", "éléphant"], ["🐵", "monkey", "singe"]],
  "Food": [["🍎", "apple", "pomme"], ["🍌", "banana", "banane"], ["🍞", "bread", "pain"], ["🧀", "cheese", "fromage"], ["🥛", "milk", "lait"], ["🍕", "pizza", "pizza"], ["🥕", "carrot", "carotte"], ["🍰", "cake", "gâteau"], ["🍓", "strawberry", "fraise"]],
  "Space": [["☀️", "sun", "Soleil"], ["🌙", "moon", "Lune"], ["⭐", "star", "étoile"], ["🪐", "planet", "planète"], ["🚀", "rocket", "fusée"], ["🌍", "Earth", "Terre"], ["☄️", "comet", "comète"], ["🔭", "telescope", "télescope"], ["👩‍🚀", "astronaut", "astronaute"]],
  "Cars & town": [["🚗", "car", "voiture"], ["🚌", "bus", "bus"], ["🚲", "bike", "vélo"], ["🚂", "train", "train"], ["✈️", "plane", "avion"], ["🏫", "school", "école"], ["🏠", "house", "maison"], ["🏥", "hospital", "hôpital"], ["🛞", "wheel", "roue"]],
  "Numbers": [["1️⃣", "one", "un"], ["2️⃣", "two", "deux"], ["3️⃣", "three", "trois"], ["4️⃣", "four", "quatre"], ["5️⃣", "five", "cinq"], ["6️⃣", "six", "six"], ["7️⃣", "seven", "sept"], ["8️⃣", "eight", "huit"], ["🔟", "ten", "dix"]]
};

/* ---------- POÉSIE (textes du domaine public) ---------- */
CONTENT.poems = [
  { titre: "Le Corbeau et le Renard", auteur: "Jean de La Fontaine (1668)", img: "🐦‍⬛🧀🦊", vers: [
    "Maître Corbeau, sur un arbre perché,", "Tenait en son bec un fromage.", "Maître Renard, par l'odeur alléché,", "Lui tint à peu près ce langage :",
    "« Hé ! bonjour, Monsieur du Corbeau.", "Que vous êtes joli ! que vous me semblez beau !", "Sans mentir, si votre ramage", "Se rapporte à votre plumage,",
    "Vous êtes le Phénix des hôtes de ces bois. »", "À ces mots le Corbeau ne se sent pas de joie ;", "Et pour montrer sa belle voix,", "Il ouvre un large bec, laisse tomber sa proie.",
    "Le Renard s'en saisit, et dit : « Mon bon Monsieur,", "Apprenez que tout flatteur", "Vit aux dépens de celui qui l'écoute :", "Cette leçon vaut bien un fromage, sans doute. »",
    "Le Corbeau, honteux et confus,", "Jura, mais un peu tard, qu'on ne l'y prendrait plus."],
    mots: { "ramage": "le chant d'un oiseau", "plumage": "l'ensemble des plumes", "alléché": "attiré", "hôtes de ces bois": "les animaux qui habitent la forêt", "aux dépens de": "en profitant de" } },
  { titre: "La Cigale et la Fourmi", auteur: "Jean de La Fontaine (1668)", img: "🦗🐜❄️", vers: [
    "La Cigale, ayant chanté", "Tout l'été,", "Se trouva fort dépourvue", "Quand la bise fut venue :", "Pas un seul petit morceau", "De mouche ou de vermisseau.",
    "Elle alla crier famine", "Chez la Fourmi sa voisine,", "La priant de lui prêter", "Quelque grain pour subsister", "Jusqu'à la saison nouvelle.",
    "« Je vous paierai, lui dit-elle,", "Avant l'Oût, foi d'animal,", "Intérêt et principal. »", "La Fourmi n'est pas prêteuse :", "C'est là son moindre défaut.",
    "« Que faisiez-vous au temps chaud ?", "Dit-elle à cette emprunteuse.", "— Nuit et jour à tout venant", "Je chantais, ne vous déplaise.", "— Vous chantiez ? j'en suis fort aise.", "Eh bien ! dansez maintenant. »"],
    mots: { "dépourvue": "qui n'a plus rien", "la bise": "le vent froid de l'hiver", "vermisseau": "un petit ver", "subsister": "survivre", "l'Oût": "le mois d'août, la moisson" } },
  { titre: "La comptine des planètes", auteur: "Petit poème du site, pour retenir l'ordre des planètes", img: "☀️🪐✨", vers: [
    "Mercure file, toute petite et pressée,", "Vénus brûle, dans ses nuages cachée,", "La Terre est bleue, c'est notre maison,", "Mars est rouge comme un vieux blouson.",
    "Jupiter, géante, garde sa tempête,", "Saturne et ses anneaux font la fête,", "Uranus roule couchée sur le côté,", "Neptune, au bout, souffle un vent glacé.",
    "Et pour les retenir, dis-le sans te tromper :", "« Me Voici Tout Mouillé, J'ai Suivi Un Nuage ! »"],
    mots: { "Me Voici Tout Mouillé…": "Me = Mercure, Voici = Vénus, Tout = Terre, Mouillé = Mars, J'ai = Jupiter, Suivi = Saturne, Un = Uranus, Nuage = Neptune" } }
];
