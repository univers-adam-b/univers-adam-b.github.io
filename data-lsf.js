/* La langue des signes française (LSF) — vidéos de signes : Laura Jauvert, projet Lingua Libre (Wikimedia Commons, CC BY 3.0).
   Alphabet dactylologique : images « LSF Lettre » mises en ligne par Beao sur Wikimedia Commons (CC BY-SA 3.0). */
window.LSF = {
  alpha: { A: "9/92", B: "2/24", C: "0/0c", D: "8/88", E: "b/b0", F: "6/6c", G: "b/b7", H: "1/1c", I: "f/fc", J: "c/cb", K: "9/93", L: "5/53", M: "b/bd", N: "a/aa", O: "e/e0", P: "c/c7", Q: "0/05", R: "7/7a", S: "2/27", T: "e/e0", U: "1/1e", V: "1/15", W: "a/ae", X: "a/a7", Y: "2/2e", Z: "a/af" },
  alphaTip: {
    A: "Le poing fermé, le pouce levé sur le côté, comme pour faire du stop.", B: "La main bien droite, les 4 doigts serrés, le pouce replié dans la paume.", C: "La main forme un grand C, comme si on tenait un verre.",
    D: "L'index levé, les autres doigts forment un rond avec le pouce.", E: "Les doigts sont pliés en crochet, comme une petite griffe.", F: "Le pouce et l'index se touchent, les 3 autres doigts sont écartés.",
    G: "L'index pointe vers le haut, les autres doigts sont fermés dans la main.", H: "L'index et l'auriculaire (le petit doigt) sont levés, comme des cornes.", I: "Seul le petit doigt est levé.",
    J: "On fait la forme du Y (pouce et petit doigt) et on tourne le poignet.", K: "L'index et le majeur sont levés et écartés, le pouce vient toucher le majeur.", L: "Le pouce et l'index forment un L.",
    M: "La main est couchée : trois doigts (index, majeur, annulaire) pointent sur le côté.", N: "La main est couchée : deux doigts (index et majeur) pointent sur le côté.", O: "Tous les doigts se touchent pour former un rond, un O.",
    P: "Comme le K, mais les doigts pointent vers le bas et la main descend.", Q: "Le pouce et l'index pointent vers le bas, comme un bec.", R: "L'index et le majeur sont croisés, comme pour « croiser les doigts ».",
    S: "Le poing fermé, le pouce posé devant les doigts.", T: "Comme le F (3 doigts levés et écartés), mais l'index se plie et vient se cacher derrière le pouce.", U: "L'index et le majeur sont levés et collés.",
    V: "L'index et le majeur levés et écartés : le V de la victoire !", W: "Trois doigts levés et écartés : index, majeur, annulaire.", X: "L'index et le majeur sont pliés en crochet.",
    Y: "Le pouce et le petit doigt sont tendus, les autres pliés.", Z: "L'index dessine un Z dans l'air."
  },
  /* [emoji, mot affiché, nom du fichier (Laura Jauvert), chemin, version mp4 dispo (1/0)] */
  themes: [
    { id: "politesse", titre: "Bonjour et politesse", emo: "👋", niveau: 1, s: [
      ["👋", "bonjour", "Bonjour", "9/98", 1], ["🚪", "au revoir", "Au revoir", "1/16", 0], ["🙏", "merci", "Merci", "6/6e", 1], ["🥺", "s'il vous plaît", "S'il vous plait", "e/e6", 0],
      ["😊", "de rien", "De rien", "8/86", 1], ["🙇", "pardon", "Pardon", "f/f5", 0], ["🙂", "ça va ?", "Ça va", "5/53", 1], ["🌆", "bonsoir", "Bonsoir", "0/00", 1],
      ["👋", "à bientôt", "À bientôt", "c/cb", 1], ["🍽️", "bon appétit", "Bon appétit", "7/75", 1], ["✅", "oui", "Oui", "a/a1", 1], ["❌", "non", "Non", "9/94", 0],
      ["🙅", "non merci", "Non merci", "4/42", 1], ["🤗", "pas grave", "Pas grave", "8/86", 1]] },
    { id: "moi", titre: "Moi et les autres", emo: "🙋", niveau: 1, s: [
      ["👉", "moi", "Moi", "a/a2", 1], ["🫵", "toi", "Toi", "f/ff", 1], ["🤝", "ami, amie", "Ami·e", "a/ad", 1], ["📛", "prénom", "Prénom", "f/f5", 1],
      ["🧏", "sourd", "Sourd", "2/2c", 1], ["👂", "entendant", "Entendant", "a/a5", 1], ["👦", "garçon", "Garçon", "b/b0", 1], ["👧", "fille", "Fille", "a/ab", 1]] },
    { id: "famille", titre: "La famille", emo: "👨‍👩‍👦", niveau: 2, s: [
      ["👨‍👩‍👧", "famille", "Famille", "9/90", 1], ["👫", "parents", "Parent", "0/07", 1], ["👨", "papa", "Papa", "8/85", 1], ["👦", "frère", "Frère", "7/7e", 1],
      ["👧", "sœur", "Soeur", "3/3d", 1], ["👶", "bébé", "Bébé", "7/70", 1], ["🧒", "enfant", "Enfant", "6/6c", 1], ["👵", "grand-mère", "Grand-mère", "8/84", 1],
      ["👴", "grand-père", "Grand-père", "8/83", 1], ["🧔", "oncle", "Oncle", "6/61", 1], ["👩", "tante", "Tante", "2/20", 1], ["🧑", "cousin", "Cousin", "7/74", 1]] },
    { id: "ecole", titre: "À l'école", emo: "🏫", niveau: 2, s: [
      ["🏫", "école", "École", "2/2d", 1], ["👩‍🏫", "maîtresse", "Maîtresse", "5/58", 1], ["🧑‍🎓", "élève", "Élève", "8/82", 0], ["📖", "livre", "Livre", "6/6e", 1],
      ["✏️", "crayon", "Crayon", "1/14", 1], ["✍️", "écrire", "Écrire", "4/41", 1], ["🧠", "apprendre", "Apprendre", "e/e7", 1], ["💡", "comprendre", "Comprendre", "3/34", 1],
      ["🟩", "tableau", "Tableau", "a/a3", 1], ["🔤", "mot", "Mot", "4/45", 1], ["💬", "phrase", "Phrase", "f/f3", 1], ["📚", "réviser", "Réviser", "1/1f", 0]] },
    { id: "couleurs", titre: "Les couleurs", emo: "🎨", niveau: 2, s: [
      ["🎨", "couleur", "Couleur", "1/1b", 1], ["🔴", "rouge", "Rouge", "2/2e", 1], ["🔵", "bleu", "Bleu", "f/fe", 1], ["🟢", "vert", "Vert", "4/44", 1],
      ["⚪", "blanc", "Blanc", "2/2d", 1], ["⚫", "noir", "Noir", "0/0d", 1], ["🩷", "rose", "Rose", "3/37", 1], ["🟠", "orange", "Orange", "9/92", 1],
      ["🟣", "violet", "Violet", "8/8c", 1], ["🟤", "marron", "Marron", "0/00", 1], ["🟡", "doré", "Doré", "a/af", 1]] },
    { id: "animaux", titre: "Les animaux", emo: "🐾", niveau: 3, s: [
      ["🐱", "chat", "Chat", "5/5e", 1], ["🐶", "chien", "Chien", "1/1b", 0], ["🐝", "abeille", "Abeille", "3/3d", 0], ["🐟", "poisson", "Poisson", "2/2f", 0],
      ["🐭", "souris", "Souris", "1/1f", 0], ["🐻", "ours", "Ours", "5/50", 0], ["🦒", "girafe", "Girafe", "3/3c", 0], ["🐄", "vache", "Vache", "8/89", 1],
      ["🦆", "canard", "Canard", "1/18", 1], ["🐌", "escargot", "Escargot", "6/6d", 0], ["🐢", "tortue de mer", "Tortue de mer", "6/68", 0], ["🐔", "poule", "Poule", "c/cf", 1]] },
    { id: "manger", titre: "À table !", emo: "🍎", niveau: 3, s: [
      ["🍞", "pain", "Pain", "4/41", 1], ["💧", "eau", "Eau", "8/89", 0], ["🥤", "boire", "Boire", "8/81", 1], ["🍎", "pomme", "Pomme", "5/5a", 1],
      ["🍌", "banane", "Banane", "4/44", 1], ["🥕", "carotte", "Carotte", "8/8d", 1], ["🧀", "fromage", "Fromage", "5/56", 0], ["🍫", "chocolat", "Chocolat", "7/7e", 1],
      ["🎂", "gâteau", "Gâteau", "4/41", 1], ["🥐", "croissant", "Croissant", "f/f9", 1], ["🥚", "œuf", "Oeuf", "4/41", 1], ["🍇", "fruit", "Fruit", "c/c3", 0]] },
    { id: "emotions", titre: "Ce que je ressens, ce que je fais", emo: "😀", niveau: 3, s: [
      ["😀", "content", "Content", "5/56", 1], ["😢", "triste", "Triste", "7/7f", 1], ["😴", "fatigué", "Fatigué", "8/82", 1], ["😱", "peur", "Peur", "a/ab", 1],
      ["😂", "rire", "Rire", "7/7a", 1], ["😭", "pleurer", "Pleurer", "1/17", 1], ["🛌", "dormir", "Dormir", "1/11", 1], ["🏃", "courir", "Courir", "8/8e", 1],
      ["🏊", "nager", "Nager", "5/5e", 1], ["💃", "danser", "Danser", "d/dd", 1], ["🤩", "super !", "Super", "5/57", 1], ["😇", "gentil", "Gentil", "4/40", 1]] },
    { id: "monde", titre: "Voyager et découvrir", emo: "🚀", niveau: 4, s: [
      ["✈️", "avion", "Avion", "f/f0", 1], ["🚆", "train", "Train", "6/63", 1], ["🚌", "bus", "Bus", "c/cb", 1], ["🏍️", "moto", "Moto", "8/85", 1],
      ["🚚", "camion", "Camion", "3/35", 1], ["🎈", "montgolfière", "Montgolfière", "2/2b", 0], ["🛸", "soucoupe volante", "Soucoupe volante", "5/57", 0], ["🛳️", "sous-marin", "Sous-marin", "3/33", 0],
      ["☀️", "soleil", "Soleil", "9/91", 1], ["🌍", "Terre", "Terre", "5/53", 1], ["🪐", "planète", "Planète", "b/b7", 1], ["🌊", "mer", "Mer", "e/ec", 1],
      ["🏖️", "plage", "Plage", "d/d9", 0], ["⛰️", "montagne", "Montagne", "a/aa", 1], ["⚓", "Marseille", "Marseille", "d/d7", 1], ["🏘️", "Aubagne", "Aubagne", "b/bd", 1]] },
    { id: "questions", titre: "Poser des questions", emo: "❓", niveau: 4, s: [
      ["🧑", "qui ?", "Qui ?", "a/a8", 1], ["📦", "quoi ?", "Quoi ?", "8/8e", 1], ["📍", "où ?", "Où ?", "4/47", 1], ["📅", "quand ?", "Quand ?", "7/77", 1],
      ["🤔", "pourquoi ?", "Pourquoi ?", "1/11", 1], ["🛠️", "comment ?", "Comment", "a/a3", 1], ["🔢", "combien ?", "Combien", "f/f3", 1]] }
  ],
  niveaux: { 1: ["🌱", "Niveau 1 · Premiers signes"], 2: ["🚀", "Niveau 2 · Ma vie de tous les jours"], 3: ["🐾", "Niveau 3 · Animaux, repas et émotions"], 4: ["🧭", "Niveau 4 · Voyager et poser des questions"] },
  infos: [
    ["🧏", "Une vraie langue", "La langue des signes française (LSF) est une langue à part entière, avec son vocabulaire et sa grammaire. En France, la loi l'a reconnue comme une langue le 11 février 2005."],
    ["🌍", "Une langue par pays", "Il n'y a pas une seule langue des signes dans le monde : chaque pays a la sienne. Les Américains utilisent l'ASL, les Anglais la BSL… et ces langues sont différentes !"],
    ["🇫🇷", "Une histoire française", "Au XVIIIe siècle, à Paris, l'abbé de l'Épée a ouvert l'une des premières écoles pour enfants sourds. Plus tard, Laurent Clerc, un professeur sourd français, est parti aux États-Unis : c'est pour ça que la langue des signes américaine ressemble un peu à la nôtre."],
    ["😮", "Le visage parle aussi", "En LSF, on ne signe pas seulement avec les mains : les yeux, les sourcils et la bouche comptent beaucoup. Pour poser une question, on lève ou on fronce les sourcils."],
    ["🔤", "L'alphabet des doigts", "Pour épeler un prénom ou un mot qui n'a pas encore de signe, on utilise l'alphabet dactylologique : une forme de main pour chaque lettre, faite avec une seule main."],
    ["👀", "Toujours se regarder", "Pour parler en langue des signes, on se regarde dans les yeux. Pour appeler un ami sourd, on peut lui toucher doucement l'épaule ou faire un signe de la main dans son champ de vision."]
  ]
};
