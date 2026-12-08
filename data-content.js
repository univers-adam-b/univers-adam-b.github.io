/* Contenus des jeux et quiz du site d'Adam B. */
window.CONTENT = {};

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

/* ---------- ASTRONOMIE : quiz par niveau (questions simples + corrigé expliqué) ---------- */
CONTENT.astroQuiz = {
  1: { titre: "Niveau 1 · Découverte", icon: "🌙", q: [
    { img: "img/astro/sun.jpg", q: "Le Soleil fabrique sa propre lumière. Alors, le Soleil, c'est…", c: ["⭐ une étoile", "🪐 une planète", "🌙 une lune"], a: 0,
      h: "Les étoiles brillent toutes seules, comme une lampe allumée.",
      e: "Le Soleil est une ÉTOILE. Une étoile est une énorme boule de gaz très chaude qui produit sa propre lumière. Les planètes, comme la Terre, ne brillent pas toutes seules : c'est le Soleil qui les éclaire." },
    { img: "img/astro/moon.jpg", q: "La Lune tourne autour de la Terre. Comment appelle-t-on un astre qui tourne autour d'une planète ?", c: ["🛰️ un satellite", "⭐ une étoile", "☄️ une comète"], a: 0,
      h: "Les objets qu'on envoie autour de la Terre pour la télévision portent le même nom.",
      e: "Un SATELLITE tourne autour d'une planète. La Lune est le satellite naturel de la Terre : elle fait le tour de la Terre en environ un mois." },
    { q: "Pourquoi fait-il jour, puis nuit ?", c: ["🌍 parce que la Terre tourne sur elle-même", "☀️ parce que le Soleil s'éteint le soir", "🌙 parce que la Lune cache le Soleil"], a: 0,
      h: "Pense à une toupie qui tourne devant une lampe.",
      e: "La Terre tourne sur elle-même comme une toupie. Le côté tourné vers le Soleil est éclairé : il y fait JOUR. Le côté opposé est dans l'ombre : il y fait NUIT. Le Soleil, lui, ne s'éteint jamais !" },
    { q: "Combien de temps met la Terre pour faire un tour complet sur elle-même ?", c: ["⏰ 24 heures (une journée)", "📅 une semaine", "🎂 un an"], a: 0,
      h: "Un jour et une nuit, mis bout à bout.",
      e: "La Terre fait un tour sur elle-même en 24 heures : c'est une journée entière, avec le jour ET la nuit." },
    { q: "Combien de temps met la Terre pour faire le tour du Soleil ?", c: ["🎂 un an", "⏰ un jour", "📅 un mois"], a: 0,
      h: "C'est le temps entre deux anniversaires !",
      e: "La Terre fait le tour du Soleil en UN AN (365 jours et un quart). C'est pour ça qu'on fête son anniversaire une fois par an : la Terre a fait un tour complet du Soleil !" },
    { img: "img/astro/moon.jpg", q: "Un soir, on ne voit pas du tout la Lune dans le ciel. Comment s'appelle cette phase ?", c: ["🌑 la nouvelle Lune", "🌕 la pleine Lune", "🌓 le premier quartier"], a: 0,
      h: "C'est le début d'un nouveau cycle.",
      e: "C'est la NOUVELLE LUNE. La Lune est entre la Terre et le Soleil : sa face éclairée regarde le Soleil, et la face tournée vers nous est dans le noir. On ne la voit donc pas." },
    { q: "La Lune toute ronde et toute éclairée, c'est…", c: ["🌕 la pleine Lune", "🌑 la nouvelle Lune", "🌘 le dernier croissant"], a: 0,
      e: "C'est la PLEINE LUNE : on voit toute sa face éclairée par le Soleil. Elle revient environ tous les 29 jours et demi." },
    { q: "Combien de jours faut-il pour voir toutes les phases de la Lune, d'une nouvelle Lune à la suivante ?", c: ["environ 29 jours et demi (presque un mois)", "7 jours (une semaine)", "365 jours (un an)"], a: 0,
      h: "Le mot « mois » vient du mot Lune !",
      e: "Un cycle de la Lune dure environ 29 jours et demi, presque un mois. D'ailleurs, autrefois, on comptait les mois avec la Lune !" },
    { q: "Combien y a-t-il de planètes autour de notre Soleil ?", c: ["8 planètes", "9 planètes", "100 planètes"], a: 0,
      h: "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune… compte-les !",
      e: "Il y a 8 planètes : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus et Neptune. Pour retenir l'ordre : « Me Voici Tout Mouillé, J'ai Suivi Un Nuage »." },
    { img: "img/astro/jupiter.jpg", q: "Quelle est la plus GRANDE planète ?", c: ["Jupiter", "la Terre", "Mars"], a: 0,
      e: "C'est JUPITER, une planète géante faite surtout de gaz. On pourrait mettre plus de 1 000 Terre à l'intérieur ! La tache rouge que tu vois sur la photo est une tempête plus grande que la Terre." },
    { q: "Quelle planète est la plus PROCHE du Soleil ?", c: ["Mercure", "Neptune", "la Terre"], a: 0,
      h: "C'est la première de la liste « Me Voici Tout Mouillé… ».",
      e: "C'est MERCURE, la 1re planète. C'est aussi la plus petite des 8 planètes." },
    { img: "img/astro/saturn.jpg", q: "Quelle planète est célèbre pour ses magnifiques anneaux ?", c: ["Saturne", "Mars", "Vénus"], a: 0,
      e: "C'est SATURNE. Ses anneaux sont faits de milliards de morceaux de glace et de roche. Adam l'a vue dans le télescope de l'Observatoire de Marseille !" }
  ]},
  2: { titre: "Niveau 2 · Explorateur", icon: "🪐", q: [
    { q: "Les planètes « rocheuses » ont un sol dur, comme la Terre. Lesquelles sont rocheuses ?", c: ["Mercure, Vénus, Terre et Mars", "Jupiter, Saturne, Uranus et Neptune", "toutes les 8 planètes"], a: 0,
      h: "Ce sont les 4 planètes les plus proches du Soleil.",
      e: "Les 4 premières planètes (Mercure, Vénus, Terre, Mars) sont petites et ROCHEUSES : on pourrait marcher dessus. Les 4 suivantes sont des GÉANTES faites de gaz et de glace : impossible de s'y poser !" },
    { img: "img/astro/mars.jpg", q: "Mars est surnommée « la planète rouge ». Pourquoi est-elle rouge ?", c: ["son sol est couvert de rouille", "elle est en feu", "elle est peinte en rouge"], a: 0,
      e: "Le sol de Mars contient beaucoup de fer qui a ROUILLÉ, comme un vieux vélo laissé dehors. La rouille est rouge-orange : voilà pourquoi Mars est rouge !" },
    { q: "Une comète, qu'est-ce que c'est ?", c: ["une boule de glace et de poussière qui fait une longue queue près du Soleil", "une étoile qui tombe du ciel", "une petite planète en feu"], a: 0,
      h: "Quand elle s'approche du Soleil, elle se réchauffe…",
      e: "Une COMÈTE est une grosse boule de glace sale. Quand elle s'approche du Soleil, la glace chauffe et se transforme en gaz : cela forme une longue QUEUE brillante dans le ciel." },
    { q: "Où se trouve la ceinture d'astéroïdes ?", c: ["entre Mars et Jupiter", "autour de la Lune", "à l'intérieur du Soleil"], a: 0,
      e: "Des milliers de rochers, les ASTÉROÏDES, tournent autour du Soleil ENTRE MARS ET JUPITER. On appelle cette zone la ceinture d'astéroïdes." },
    { q: "La distance entre la Terre et le Soleil est d'environ…", c: ["150 millions de kilomètres", "150 kilomètres", "1 000 kilomètres"], a: 0,
      h: "C'est très, très loin : il faudrait plus de 100 ans pour y aller en voiture !",
      e: "Le Soleil est à environ 150 MILLIONS de km de la Terre. Les astronomes appellent cette distance « 1 unité astronomique » (1 UA)." },
    { img: "img/astro/orion.jpg", q: "Une constellation, c'est…", c: ["un dessin imaginaire qu'on fait en reliant des étoiles", "une planète entourée d'étoiles", "un groupe de comètes"], a: 0,
      e: "Une CONSTELLATION est un dessin que les humains ont imaginé en reliant des étoiles, comme un jeu de points à relier. Sur la photo, c'est Orion, le chasseur. Il y a 88 constellations." },
    { q: "Quelle étoile indique toujours la direction du NORD ?", c: ["l'étoile polaire", "le Soleil", "l'étoile du Berger"], a: 0,
      h: "Son nom ressemble au pôle Nord…",
      e: "L'ÉTOILE POLAIRE est presque au-dessus du pôle Nord : elle indique toujours le nord. Pour la trouver, on part de la Grande Ourse (la grande « casserole »)." },
    { q: "Pourquoi les étoiles semblent-elles scintiller (clignoter) ?", c: ["à cause de l'air de la Terre qui bouge", "parce qu'elles s'allument et s'éteignent", "parce qu'elles tournent très vite"], a: 0,
      e: "Les étoiles brillent tout le temps. Mais leur lumière traverse l'AIR de la Terre, qui bouge sans arrêt. Cet air fait « trembloter » la lumière : on a l'impression qu'elles clignotent." },
    { img: "img/astro/milky.jpg", q: "Comment s'appelle notre galaxie, la grande famille d'étoiles dans laquelle nous vivons ?", c: ["la Voie lactée", "la Grande Ourse", "Andromède"], a: 0,
      e: "Notre galaxie est la VOIE LACTÉE. Elle contient plus de 100 milliards d'étoiles, dont notre Soleil. La nuit, loin des villes, on la voit comme une bande blanche dans le ciel (lactée = « de lait »)." },
    { q: "Quelle est notre « adresse » dans l'Univers, de la plus petite à la plus grande ?", c: ["Terre → système solaire → Voie lactée → Univers", "Univers → Terre → Voie lactée → système solaire", "Voie lactée → Terre → Univers → système solaire"], a: 0,
      h: "Commence par l'endroit où tu habites !",
      e: "La Terre fait partie du SYSTÈME SOLAIRE (le Soleil et ses planètes), qui est dans la VOIE LACTÉE (notre galaxie), qui est dans l'UNIVERS. Comme une adresse : ma rue → ma ville → mon pays → la Terre !" },
    { q: "Quel instrument utilise un miroir pour observer le ciel ?", c: ["le télescope", "la loupe", "les jumelles"], a: 0,
      e: "Le TÉLESCOPE utilise un grand MIROIR courbé pour récolter la lumière. La lunette, elle, utilise des lentilles (comme des verres de lunettes)." },
    { img: "img/astro/lightpol.jpg", q: "En ville, on voit très peu d'étoiles. Pourquoi ?", c: ["les lumières de la ville éclairent le ciel et cachent les étoiles", "il n'y a pas d'étoiles au-dessus des villes", "les étoiles ont peur du bruit"], a: 0,
      e: "C'est la POLLUTION LUMINEUSE : les lampadaires et les enseignes éclairent le ciel, qui devient moins noir, et les étoiles disparaissent. Pour les voir, il faut aller dans un endroit sombre, à la campagne." }
  ]},
  3: { titre: "Niveau 3 · Expert", icon: "🌌", q: [
    { img: "img/astro/pillars.jpg", q: "Où naissent les étoiles ?", c: ["dans de grands nuages de gaz et de poussière appelés nébuleuses", "dans les trous noirs", "sur les planètes"], a: 0,
      e: "Les étoiles naissent dans des NÉBULEUSES, d'immenses nuages de gaz et de poussière. Petit à petit, le gaz se regroupe et chauffe jusqu'à s'allumer : une étoile est née ! La photo montre les « Piliers de la création », une vraie pouponnière d'étoiles." },
    { img: "img/astro/sun.jpg", q: "Qu'est-ce qui fait briller une étoile comme le Soleil ?", c: ["la fusion nucléaire : l'hydrogène se transforme en hélium au centre de l'étoile", "un énorme feu de bois", "l'électricité"], a: 0,
      h: "Ce n'est pas un feu comme dans une cheminée…",
      e: "Au cœur d'une étoile, il fait des millions de degrés. Les petites particules d'HYDROGÈNE se collent ensemble pour former de l'HÉLIUM : c'est la FUSION NUCLÉAIRE. Elle libère une énergie gigantesque, qui fait briller l'étoile." },
    { q: "Comment finira notre Soleil, dans des milliards d'années ?", c: ["il gonflera (géante rouge), puis deviendra une petite naine blanche", "il explosera en trou noir", "il gèlera d'un coup"], a: 0,
      e: "Le Soleil est une étoile moyenne. À la fin de sa vie, il gonflera en GÉANTE ROUGE, puis il ne restera qu'un petit cœur très chaud : une NAINE BLANCHE. Pas d'inquiétude : cela arrivera dans environ 5 milliards d'années !" },
    { q: "Et une étoile ÉNORME, beaucoup plus grosse que le Soleil, comment finit-elle ?", c: ["elle explose en supernova, et peut devenir un trou noir", "elle devient une planète", "elle reste toujours pareille"], a: 0,
      h: "C'est la fin la plus spectaculaire !",
      e: "Les étoiles géantes finissent par une explosion gigantesque : une SUPERNOVA. Ce qui reste peut devenir une étoile à neutrons ou un TROU NOIR. C'est la MASSE (le « poids ») de l'étoile qui décide de sa fin." },
    { img: "img/astro/m87.jpg", q: "Un trou noir, c'est…", c: ["un endroit qui attire tellement fort que même la lumière ne peut pas en sortir", "un trou creusé dans le sol de la Lune", "une étoile éteinte et toute froide"], a: 0,
      e: "Un TROU NOIR attire tout ce qui s'approche trop près, même la lumière ! Comme la lumière ne peut pas en ressortir, il est noir. Cette photo de 2019 est la toute première image d'un trou noir (M87*) : on voit le gaz brillant qui tourne autour." },
    { q: "Comment appelle-t-on la « frontière » d'un trou noir, d'où l'on ne peut plus revenir ?", c: ["l'horizon des événements", "la ceinture de Kuiper", "la Voie lactée"], a: 0,
      e: "C'est l'HORIZON DES ÉVÉNEMENTS. Avant cette frontière, on peut encore s'échapper. Après, plus rien ne peut ressortir, même pas la lumière." },
    { q: "Où se trouve la ceinture de Kuiper, où vit Pluton ?", c: ["après Neptune, tout au bout du système solaire", "entre la Terre et Mars", "au centre du Soleil"], a: 0,
      e: "La CEINTURE DE KUIPER est un grand anneau de petits mondes glacés, situé APRÈS NEPTUNE. Pluton, une planète naine, y habite." },
    { q: "Le nuage de Oort entoure tout le système solaire. Il a la forme…", c: ["d'une immense bulle, comme une coquille", "d'un anneau plat, comme un donut", "d'un cube"], a: 0,
      h: "Kuiper = un donut. Oort = ?",
      e: "Le NUAGE DE OORT est une énorme BULLE remplie de comètes, tout autour du système solaire. Retiens : Kuiper = un anneau plat (donut) ; Oort = une bulle (coquille)." },
    { q: "Une année-lumière, c'est…", c: ["une DISTANCE : le chemin parcouru par la lumière en un an", "une durée d'un an", "une lampe très puissante"], a: 0,
      h: "Attention au piège : malgré le mot « année », ce n'est pas un temps !",
      e: "C'est une DISTANCE : celle que parcourt la lumière en un an, environ 9 500 milliards de km ! On l'utilise parce que les étoiles sont tellement loin que les kilomètres ne suffisent plus." },
    { img: "img/astro/webb.jpg", q: "Quand on regarde une galaxie très lointaine, que voit-on ?", c: ["la galaxie telle qu'elle était il y a très longtemps (le passé)", "la galaxie telle qu'elle sera demain", "la galaxie exactement en ce moment"], a: 0,
      e: "La lumière met du temps à voyager. Si une galaxie est très loin, sa lumière a voyagé pendant des millions d'années avant d'arriver jusqu'à nous. On la voit donc comme elle était AUTREFOIS : regarder loin, c'est regarder le PASSÉ !" },
    { q: "Quel âge a l'Univers ?", c: ["environ 13,8 milliards d'années", "environ 2 000 ans", "il vient de naître"], a: 0,
      e: "L'Univers a environ 13,8 MILLIARDS d'années. Il est né du BIG BANG : au début, tout était très chaud et très serré, puis tout s'est étendu." },
    { q: "Dire que « l'Univers est en expansion », ça veut dire que…", c: ["les galaxies s'éloignent les unes des autres", "les étoiles deviennent plus petites", "la Terre se rapproche du Soleil"], a: 0,
      h: "Imagine des points dessinés sur un ballon qu'on gonfle…",
      e: "L'Univers grandit : les galaxies s'ÉLOIGNENT les unes des autres, comme des points dessinés sur un ballon de baudruche que l'on gonfle. C'est l'astronome Edwin Hubble qui l'a montré en 1929." }
  ]}
};

/* ---------- POÉSIES ET FABLES (textes du domaine public) ---------- */
CONTENT.poems = [
  { id: "lune", type: "poesie", niveau: "CE2", titre: "Au clair de la lune", auteur: "Chanson traditionnelle française", dates: "XVIIIe siècle", img: "🌙🕯️✒️", vers: [
    "Au clair de la lune,", "Mon ami Pierrot,", "Prête-moi ta plume", "Pour écrire un mot.", "Ma chandelle est morte,", "Je n'ai plus de feu ;", "Ouvre-moi ta porte", "Pour l'amour de Dieu."],
    mots: { "au clair de la lune": "éclairé par la lumière de la Lune", "une plume": "autrefois, on écrivait avec une plume d'oiseau trempée dans l'encre", "ma chandelle est morte": "ma bougie s'est éteinte" } },
  { id: "planetes", type: "poesie", niveau: "CE2", titre: "La comptine des planètes", auteur: "Petit poème du site", dates: "pour retenir l'ordre des planètes", img: "☀️🪐✨", vers: [
    "Mercure file, toute petite et pressée,", "Vénus brûle, dans ses nuages cachée,", "La Terre est bleue, c'est notre maison,", "Mars est rouge comme un vieux blouson.", "",
    "Jupiter, géante, garde sa tempête,", "Saturne et ses anneaux font la fête,", "Uranus roule couchée sur le côté,", "Neptune, au bout, souffle un vent glacé.", "",
    "Et pour les retenir, dis-le sans te tromper :", "« Me Voici Tout Mouillé, J'ai Suivi Un Nuage ! »"],
    mots: { "Me Voici Tout Mouillé…": "Me = Mercure, Voici = Vénus, Tout = Terre, Mouillé = Mars, J'ai = Jupiter, Suivi = Saturne, Un = Uranus, Nuage = Neptune" } },
  { id: "automne", type: "poesie", niveau: "CE2", titre: "Chanson d'automne", auteur: "Paul Verlaine", dates: "1844-1896", img: "🍂🎻🍁", vers: [
    "Les sanglots longs", "Des violons", "De l'automne", "Blessent mon cœur", "D'une langueur", "Monotone.", "",
    "Tout suffocant", "Et blême, quand", "Sonne l'heure,", "Je me souviens", "Des jours anciens", "Et je pleure ;", "",
    "Et je m'en vais", "Au vent mauvais", "Qui m'emporte", "Deçà, delà,", "Pareil à la", "Feuille morte."],
    mots: { "sanglots": "les pleurs", "langueur": "une tristesse qui rend tout mou", "monotone": "toujours pareil", "blême": "tout pâle", "deçà, delà": "de-ci, de-là, dans tous les sens" } },
  { id: "feuille", type: "poesie", niveau: "CM1", titre: "La Feuille", auteur: "Antoine-Vincent Arnault", dates: "1766-1834", img: "🍂🌬️🌳", vers: [
    "De la tige détachée,", "Pauvre feuille desséchée,", "Où vas-tu ? — Je n'en sais rien.", "L'orage a brisé le chêne", "Qui seul était mon soutien.",
    "De son inconstante haleine", "Le zéphyr ou l'aquilon", "Depuis ce jour me promène", "De la forêt à la plaine,", "De la montagne au vallon.",
    "Je vais où le vent me mène,", "Sans me plaindre ou m'effrayer :", "Je vais où va toute chose,", "Où va la feuille de rose", "Et la feuille de laurier."],
    mots: { "la tige": "la petite branche qui tient la feuille", "desséchée": "toute sèche", "son inconstante haleine": "son souffle qui change tout le temps", "le zéphyr": "un vent doux", "l'aquilon": "un vent froid du nord", "le vallon": "une petite vallée", "le laurier": "un arbuste aux feuilles toujours vertes" },
    note: "Le destin d'une feuille emportée par le vent : c'est le thème de ce poème de 1815. Le poète parle aussi de lui-même, obligé de quitter la France." },
  { id: "coccinelle", type: "poesie", niveau: "CM1", titre: "La Coccinelle", auteur: "Victor Hugo", dates: "1802-1885", img: "🐞🌹🐦", vers: [
    "Elle me dit : « Quelque chose", "Me tourmente. » Et j'aperçus", "Son cou de neige, et, dessus,", "Un petit insecte rose.", "",
    "J'aurais dû — mais, sage ou fou,", "À seize ans on est farouche, —", "Voir le baiser sur sa bouche", "Plus que l'insecte à son cou.", "",
    "On eût dit un coquillage ;", "Dos rose et taché de noir.", "Les fauvettes pour nous voir", "Se penchaient dans le feuillage.", "",
    "Sa bouche fraîche était là :", "Je me courbai sur la belle,", "Et je pris la coccinelle ;", "Mais le baiser s'envola.", "",
    "« Fils, apprends comme on me nomme, »", "Dit l'insecte du ciel bleu,", "« Les bêtes sont au bon Dieu,", "Mais la bêtise est à l'homme. »"],
    mots: { "me tourmente": "m'embête, m'inquiète", "farouche": "timide", "les fauvettes": "de petits oiseaux chanteurs", "la bêtise est à l'homme": "jeu de mots : ce sont les humains qui font des bêtises, pas les bêtes !" } },
  { id: "ciel", type: "poesie", niveau: "CM1", titre: "Le ciel est, par-dessus le toit…", auteur: "Paul Verlaine", dates: "1844-1896", img: "🏠🌳🔔", vers: [
    "Le ciel est, par-dessus le toit,", "Si bleu, si calme !", "Un arbre, par-dessus le toit,", "Berce sa palme.", "",
    "La cloche, dans le ciel qu'on voit,", "Doucement tinte.", "Un oiseau sur l'arbre qu'on voit", "Chante sa plainte.", "",
    "Mon Dieu, mon Dieu, la vie est là,", "Simple et tranquille.", "Cette paisible rumeur-là", "Vient de la ville.", "",
    "Qu'as-tu fait, ô toi que voilà", "Pleurant sans cesse,", "Dis, qu'as-tu fait, toi que voilà,", "De ta jeunesse ?"],
    mots: { "berce sa palme": "balance doucement ses branches", "tinte": "sonne doucement", "sa plainte": "un chant un peu triste", "rumeur": "un bruit léger qui vient de loin" } },
  { id: "aube", type: "poesie", niveau: "CM2", titre: "Demain, dès l'aube…", auteur: "Victor Hugo", dates: "1802-1885", img: "🌅🌲🌸", vers: [
    "Demain, dès l'aube, à l'heure où blanchit la campagne,", "Je partirai. Vois-tu, je sais que tu m'attends.", "J'irai par la forêt, j'irai par la montagne.", "Je ne puis demeurer loin de toi plus longtemps.", "",
    "Je marcherai les yeux fixés sur mes pensées,", "Sans rien voir au dehors, sans entendre aucun bruit,", "Seul, inconnu, le dos courbé, les mains croisées,", "Triste, et le jour pour moi sera comme la nuit.", "",
    "Je ne regarderai ni l'or du soir qui tombe,", "Ni les voiles au loin descendant vers Harfleur,", "Et quand j'arriverai, je mettrai sur ta tombe", "Un bouquet de houx vert et de bruyère en fleur."],
    mots: { "l'aube": "le tout début du matin", "demeurer": "rester", "les voiles": "les voiles des bateaux", "Harfleur": "un port de Normandie", "houx, bruyère": "des plantes" },
    note: "Victor Hugo a écrit ce poème pour sa fille Léopoldine, morte en 1843. Il se rend sur sa tombe : on ne le comprend qu'au dernier vers !" },
  { id: "albatros", type: "poesie", niveau: "CM2", titre: "L'Albatros", auteur: "Charles Baudelaire", dates: "1821-1867", img: "🕊️🌊⛵", vers: [
    "Souvent, pour s'amuser, les hommes d'équipage", "Prennent des albatros, vastes oiseaux des mers,", "Qui suivent, indolents compagnons de voyage,", "Le navire glissant sur les gouffres amers.", "",
    "À peine les ont-ils déposés sur les planches,", "Que ces rois de l'azur, maladroits et honteux,", "Laissent piteusement leurs grandes ailes blanches", "Comme des avirons traîner à côté d'eux.", "",
    "Ce voyageur ailé, comme il est gauche et veule !", "Lui, naguère si beau, qu'il est comique et laid !", "L'un agace son bec avec un brûle-gueule,", "L'autre mime, en boitant, l'infirme qui volait !", "",
    "Le Poète est semblable au prince des nuées", "Qui hante la tempête et se rit de l'archer ;", "Exilé sur le sol au milieu des huées,", "Ses ailes de géant l'empêchent de marcher."],
    mots: { "l'équipage": "les marins d'un bateau", "indolents": "tranquilles, sans se presser", "les gouffres amers": "la mer profonde et salée", "l'azur": "le ciel bleu", "des avirons": "des rames", "veule": "sans force", "un brûle-gueule": "une pipe", "les huées": "les cris moqueurs" },
    note: "Baudelaire compare le poète à l'albatros : magnifique dans le ciel, mais maladroit et moqué sur le pont du bateau." },
  { id: "corbeau", type: "fable", niveau: "CE2", titre: "Le Corbeau et le Renard", auteur: "Jean de La Fontaine", dates: "1621-1695", img: "🐦‍⬛🧀🦊", vers: [
    "Maître Corbeau, sur un arbre perché,", "Tenait en son bec un fromage.", "Maître Renard, par l'odeur alléché,", "Lui tint à peu près ce langage :",
    "« Hé ! bonjour, Monsieur du Corbeau.", "Que vous êtes joli ! que vous me semblez beau !", "Sans mentir, si votre ramage", "Se rapporte à votre plumage,",
    "Vous êtes le Phénix des hôtes de ces bois. »", "À ces mots le Corbeau ne se sent pas de joie ;", "Et pour montrer sa belle voix,", "Il ouvre un large bec, laisse tomber sa proie.",
    "Le Renard s'en saisit, et dit : « Mon bon Monsieur,", "Apprenez que tout flatteur", "Vit aux dépens de celui qui l'écoute :", "Cette leçon vaut bien un fromage, sans doute. »",
    "Le Corbeau, honteux et confus,", "Jura, mais un peu tard, qu'on ne l'y prendrait plus."],
    morale: "Il ne faut pas écouter les flatteurs : ceux qui nous font trop de compliments veulent souvent quelque chose.",
    mots: { "alléché": "attiré", "ramage": "le chant d'un oiseau", "plumage": "l'ensemble des plumes", "les hôtes de ces bois": "les animaux qui habitent la forêt", "aux dépens de": "en profitant de" } },
  { id: "cigale", type: "fable", niveau: "CE2", titre: "La Cigale et la Fourmi", auteur: "Jean de La Fontaine", dates: "1621-1695", img: "🦗🐜❄️", vers: [
    "La Cigale, ayant chanté", "Tout l'été,", "Se trouva fort dépourvue", "Quand la bise fut venue :", "Pas un seul petit morceau", "De mouche ou de vermisseau.",
    "Elle alla crier famine", "Chez la Fourmi sa voisine,", "La priant de lui prêter", "Quelque grain pour subsister", "Jusqu'à la saison nouvelle.",
    "« Je vous paierai, lui dit-elle,", "Avant l'Oût, foi d'animal,", "Intérêt et principal. »", "La Fourmi n'est pas prêteuse :", "C'est là son moindre défaut.",
    "« Que faisiez-vous au temps chaud ?", "Dit-elle à cette emprunteuse.", "— Nuit et jour à tout venant", "Je chantais, ne vous déplaise.", "— Vous chantiez ? j'en suis fort aise.", "Eh bien ! dansez maintenant. »"],
    morale: "Il faut penser à l'avenir et travailler avant de s'amuser.",
    mots: { "dépourvue": "qui n'a plus rien", "la bise": "le vent froid de l'hiver", "vermisseau": "un petit ver", "subsister": "survivre", "l'Oût": "le mois d'août, la moisson" } },
  { id: "lievre", type: "fable", niveau: "CM1", titre: "Le Lièvre et la Tortue", auteur: "Jean de La Fontaine", dates: "1621-1695", img: "🐇🐢🏁", vers: [
    "Rien ne sert de courir ; il faut partir à point.", "Le Lièvre et la Tortue en sont un témoignage.", "« Gageons, dit celle-ci, que vous n'atteindrez point", "Sitôt que moi ce but. — Sitôt ? Êtes-vous sage ?",
    "Repartit l'animal léger.", "Ma commère, il vous faut purger", "Avec quatre grains d'ellébore.", "— Sage ou non, je parie encore. »",
    "Ainsi fut fait : et de tous deux", "On mit près du but les enjeux :", "Savoir quoi, ce n'est pas l'affaire,", "Ni de quel juge l'on convint.",
    "Notre Lièvre n'avait que quatre pas à faire ;", "J'entends de ceux qu'il fait lorsque prêt d'être atteint", "Il s'éloigne des chiens, les renvoie aux calendes,", "Et leur fait arpenter les landes.",
    "Ayant, dis-je, du temps de reste pour brouter,", "Pour dormir, et pour écouter", "D'où vient le vent, il laisse la Tortue", "Aller son train de sénateur.",
    "Elle part, elle s'évertue ;", "Elle se hâte avec lenteur.", "Lui cependant méprise une telle victoire,", "Tient la gageure à peu de gloire,",
    "Croit qu'il y va de son honneur", "De partir tard. Il broute, il se repose,", "Il s'amuse à toute autre chose", "Qu'à la gageure. À la fin quand il vit",
    "Que l'autre touchait presque au bout de la carrière,", "Il partit comme un trait ; mais les élans qu'il fit", "Furent vains : la Tortue arriva la première.",
    "« Eh bien ! lui cria-t-elle, avais-je pas raison ?", "De quoi vous sert votre vitesse ?", "Moi l'emporter ! et que serait-ce", "Si vous portiez une maison ? »"],
    morale: "Rien ne sert de courir ; il faut partir à point : mieux vaut être régulier et sérieux que rapide et prétentieux.",
    mots: { "gageons": "parions", "l'ellébore": "une plante qu'on croyait capable de soigner la folie", "les enjeux": "ce que l'on gagne au pari", "son train de sénateur": "lentement, tranquillement", "s'évertue": "fait de gros efforts", "la gageure": "le pari", "la carrière": "ici, le parcours de la course" } },
  { id: "lion", type: "fable", niveau: "CM1", titre: "Le Lion et le Rat", auteur: "Jean de La Fontaine", dates: "1621-1695", img: "🦁🐀🪢", vers: [
    "Il faut, autant qu'on peut, obliger tout le monde :", "On a souvent besoin d'un plus petit que soi.", "De cette vérité deux fables feront foi,", "Tant la chose en preuves abonde.",
    "Entre les pattes d'un Lion", "Un Rat sortit de terre assez à l'étourdie.", "Le Roi des animaux, en cette occasion,", "Montra ce qu'il était, et lui donna la vie.",
    "Ce bienfait ne fut pas perdu.", "Quelqu'un aurait-il jamais cru", "Qu'un Lion d'un Rat eût affaire ?", "Cependant il advint qu'au sortir des forêts",
    "Ce Lion fut pris dans des rets,", "Dont ses rugissements ne le purent défaire.", "Sire Rat accourut, et fit tant par ses dents", "Qu'une maille rongée emporta tout l'ouvrage.",
    "Patience et longueur de temps", "Font plus que force ni que rage."],
    morale: "On a souvent besoin d'un plus petit que soi. Et : patience et longueur de temps font plus que force ni que rage.",
    mots: { "obliger": "rendre service", "à l'étourdie": "sans faire attention", "les rets": "un filet de chasseur", "une maille": "un petit trou du filet" } },
  { id: "grenouille", type: "fable", niveau: "CM2", titre: "La Grenouille qui se veut faire aussi grosse que le Bœuf", auteur: "Jean de La Fontaine", dates: "1621-1695", img: "🐸🐂💥", vers: [
    "Une Grenouille vit un Bœuf", "Qui lui sembla de belle taille.", "Elle, qui n'était pas grosse en tout comme un œuf,", "Envieuse, s'étend, et s'enfle, et se travaille,",
    "Pour égaler l'animal en grosseur,", "Disant : « Regardez bien, ma sœur ;", "Est-ce assez ? dites-moi ; n'y suis-je point encore ?", "— Nenni. — M'y voici donc ? — Point du tout. — M'y voilà ?",
    "— Vous n'en approchez point. » La chétive pécore", "S'enfla si bien qu'elle creva.", "Le monde est plein de gens qui ne sont pas plus sages :", "Tout bourgeois veut bâtir comme les grands seigneurs,",
    "Tout petit prince a des ambassadeurs,", "Tout marquis veut avoir des pages."],
    morale: "Il ne faut pas vouloir paraître plus important qu'on ne l'est, ni être jaloux des autres.",
    mots: { "envieuse": "jalouse", "s'enfle": "gonfle", "nenni": "non (vieux mot)", "la chétive pécore": "la pauvre petite bête", "des pages": "de jeunes serviteurs" } },
  { id: "grillon", type: "fable", niveau: "CM2", titre: "Le Grillon", auteur: "Jean-Pierre Claris de Florian", dates: "1755-1794", img: "🦗🦋🌼", vers: [
    "Un pauvre petit grillon", "Caché dans l'herbe fleurie", "Regardait un papillon", "Voltigeant dans la prairie.",
    "L'insecte ailé brillait des plus vives couleurs ;", "L'azur, la pourpre et l'or éclataient sur ses ailes ;", "Jeune, beau, petit maître, il court de fleurs en fleurs,", "Prenant et quittant les plus belles.",
    "Ah ! disait le grillon, que son sort et le mien", "Sont différents ! Dame nature", "Pour lui fit tout, et pour moi rien.", "Je n'ai point de talent, encor moins de figure.",
    "Nul ne prend garde à moi, l'on m'ignore ici-bas :", "Autant vaudrait n'exister pas.", "Comme il parlait, dans la prairie", "Arrive une troupe d'enfants :",
    "Aussitôt les voilà courants", "Après ce papillon dont ils ont tous envie.", "Chapeaux, mouchoirs, bonnets, servent à l'attraper.", "L'insecte vainement cherche à leur échapper,",
    "Il devient bientôt leur conquête.", "L'un le saisit par l'aile, un autre par le corps ;", "Un troisième survient, et le prend par la tête :", "Il ne fallait pas tant d'efforts",
    "Pour déchirer la pauvre bête.", "Oh ! oh ! dit le grillon, je ne suis plus fâché ;", "Il en coûte trop cher pour briller dans le monde.", "Combien je vais aimer ma retraite profonde !", "Pour vivre heureux, vivons caché."],
    morale: "Pour vivre heureux, vivons caché : être admiré de tous n'apporte pas toujours le bonheur.",
    mots: { "voltigeant": "volant de-ci de-là", "l'azur, la pourpre et l'or": "le bleu, le rouge foncé et le doré", "petit maître": "un jeune homme qui veut briller", "la figure": "ici, la beauté", "ma retraite": "ma cachette tranquille" } },
  { id: "esope", type: "fable", niveau: "CE2", titre: "Le Lion et la Souris", auteur: "D'après Ésope (fable racontée en prose)", dates: "Grèce antique, VIe siècle avant J.-C.", img: "🦁🐭🏛️", prose: true, vers: [
    "Un lion dormait tranquillement. Une petite souris, en courant, grimpa sur lui et le réveilla.",
    "Furieux, le lion l'attrapa avec sa grosse patte et voulut la manger.",
    "« Laisse-moi partir, supplia la souris. Un jour, je pourrai peut-être t'aider. »",
    "Le lion éclata de rire : comment une si petite bête pourrait-elle aider le roi des animaux ? Mais il la laissa partir.",
    "Quelques jours plus tard, des chasseurs capturèrent le lion et l'attachèrent avec de grosses cordes.",
    "La souris entendit ses rugissements. Elle accourut et rongea les cordes, jusqu'à ce que le lion soit libre.",
    "« Tu t'es moqué de moi, dit-elle. Mais tu vois : même une petite souris peut sauver un lion ! »"],
    morale: "Même les plus petits peuvent rendre de grands services. La Fontaine s'est inspiré de cette fable pour écrire « Le Lion et le Rat » !",
    mots: { "supplia": "demanda en priant très fort", "rongea": "grignota avec ses dents" } }
];
