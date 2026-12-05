/* Les langues du monde d'Adam B. — chaque mot a un fichier audio (voix naturelle) */
window.LANGS = [
  { code: "en", nom: "Anglais", natif: "English", flag: "royaume-uni", bonjour: "Hello!", info: "L'anglais est parlé dans le monde entier : au Royaume-Uni, aux États-Unis, au Canada, en Australie, en Inde…", astuce: "En anglais, l'adjectif se place AVANT le nom : a blue car (une voiture bleue)." },
  { code: "es", nom: "Espagnol", natif: "Español", flag: "espagne", bonjour: "¡Hola!", info: "L'espagnol est parlé en Espagne et dans presque toute l'Amérique du Sud : Mexique, Argentine, Colombie, Chili, Pérou…", astuce: "En espagnol, les questions et les exclamations ont un point à l'envers au début : ¿Cómo estás? ¡Hola!" },
  { code: "it", nom: "Italien", natif: "Italiano", flag: "italie", bonjour: "Ciao!", info: "L'italien est parlé en Italie et en Suisse. C'est la langue de la pizza, des pâtes… et des Lamborghini !", astuce: "En italien, beaucoup de mots se terminent par une voyelle : macchina, stella, gatto." },
  { code: "pt", nom: "Portugais", natif: "Português", flag: "bresil", bonjour: "Olá!", info: "Le portugais est parlé au Portugal, au Brésil, en Angola, au Mozambique… La voix de ce site a l'accent du Brésil.", astuce: "Le « ão » se prononce un peu comme « an » dans le nez : pão (pain), avião (avion)." },
  { code: "zh", nom: "Chinois", natif: "中文", flag: "chine", bonjour: "你好！", info: "Le chinois (mandarin) est la langue la plus parlée au monde ! Il s'écrit avec des caractères. Le pinyin (lettres latines) aide à le prononcer.", astuce: "Le chinois a 4 tons : la même syllabe « ma » peut vouloir dire maman (mā) ou cheval (mǎ) selon la mélodie !" }
];

/* Mots : [emoji, français, en, es, it, pt, [chinois, pinyin]] */
window.THEMES = [
  { id: "salut", titre: "Bonjour et politesse", emo: "👋", niveau: 1, mots: [
    ["👋", "bonjour", "hello", "hola", "buongiorno", "bom dia", ["你好", "nǐ hǎo"]],
    ["🚪", "au revoir", "goodbye", "adiós", "arrivederci", "tchau", ["再见", "zàijiàn"]],
    ["🙏", "merci", "thank you", "gracias", "grazie", "obrigado", ["谢谢", "xièxie"]],
    ["🥺", "s'il te plaît", "please", "por favor", "per favore", "por favor", ["请", "qǐng"]],
    ["✅", "oui", "yes", "sí", "sì", "sim", ["是的", "shì de"]],
    ["❌", "non", "no", "no", "no", "não", ["不是", "bú shì"]],
    ["🙇", "pardon", "sorry", "perdón", "scusa", "desculpa", ["对不起", "duìbuqǐ"]],
    ["🌙", "bonne nuit", "good night", "buenas noches", "buonanotte", "boa noite", ["晚安", "wǎn'ān"]]
  ]},
  { id: "nombres", titre: "Les nombres de 1 à 10", emo: "🔢", niveau: 1, mots: [
    ["1️⃣", "un", "one", "uno", "uno", "um", ["一", "yī"]], ["2️⃣", "deux", "two", "dos", "due", "dois", ["二", "èr"]],
    ["3️⃣", "trois", "three", "tres", "tre", "três", ["三", "sān"]], ["4️⃣", "quatre", "four", "cuatro", "quattro", "quatro", ["四", "sì"]],
    ["5️⃣", "cinq", "five", "cinco", "cinque", "cinco", ["五", "wǔ"]], ["6️⃣", "six", "six", "seis", "sei", "seis", ["六", "liù"]],
    ["7️⃣", "sept", "seven", "siete", "sette", "sete", ["七", "qī"]], ["8️⃣", "huit", "eight", "ocho", "otto", "oito", ["八", "bā"]],
    ["9️⃣", "neuf", "nine", "nueve", "nove", "nove", ["九", "jiǔ"]], ["🔟", "dix", "ten", "diez", "dieci", "dez", ["十", "shí"]]
  ]},
  { id: "couleurs", titre: "Les couleurs", emo: "🎨", niveau: 1, mots: [
    ["🔴", "rouge", "red", "rojo", "rosso", "vermelho", ["红色", "hóngsè"]], ["🔵", "bleu", "blue", "azul", "blu", "azul", ["蓝色", "lánsè"]],
    ["🟢", "vert", "green", "verde", "verde", "verde", ["绿色", "lǜsè"]], ["🟡", "jaune", "yellow", "amarillo", "giallo", "amarelo", ["黄色", "huángsè"]],
    ["⚫", "noir", "black", "negro", "nero", "preto", ["黑色", "hēisè"]], ["⚪", "blanc", "white", "blanco", "bianco", "branco", ["白色", "báisè"]],
    ["🟠", "orange", "orange", "naranja", "arancione", "laranja", ["橙色", "chéngsè"]], ["🩷", "rose", "pink", "rosa", "rosa", "rosa", ["粉色", "fěnsè"]]
  ]},
  { id: "famille", titre: "La famille", emo: "👨‍👩‍👦", niveau: 2, mots: [
    ["👩", "maman", "mum", "mamá", "mamma", "mamãe", ["妈妈", "māma"]], ["👨", "papa", "dad", "papá", "papà", "papai", ["爸爸", "bàba"]],
    ["👦", "frère", "brother", "hermano", "fratello", "irmão", ["哥哥", "gēge"]], ["👧", "sœur", "sister", "hermana", "sorella", "irmã", ["姐姐", "jiějie"]],
    ["👵", "grand-mère", "grandma", "abuela", "nonna", "avó", ["奶奶", "nǎinai"]], ["👴", "grand-père", "grandpa", "abuelo", "nonno", "avô", ["爷爷", "yéye"]],
    ["👶", "bébé", "baby", "bebé", "bebè", "bebê", ["宝宝", "bǎobao"]], ["🤝", "ami", "friend", "amigo", "amico", "amigo", ["朋友", "péngyou"]]
  ]},
  { id: "animaux", titre: "Les animaux", emo: "🐾", niveau: 2, mots: [
    ["🐱", "chat", "cat", "gato", "gatto", "gato", ["猫", "māo"]], ["🐶", "chien", "dog", "perro", "cane", "cachorro", ["狗", "gǒu"]],
    ["🐦", "oiseau", "bird", "pájaro", "uccello", "pássaro", ["鸟", "niǎo"]], ["🐟", "poisson", "fish", "pez", "pesce", "peixe", ["鱼", "yú"]],
    ["🐴", "cheval", "horse", "caballo", "cavallo", "cavalo", ["马", "mǎ"]], ["🐰", "lapin", "rabbit", "conejo", "coniglio", "coelho", ["兔子", "tùzi"]],
    ["🦁", "lion", "lion", "león", "leone", "leão", ["狮子", "shīzi"]], ["🐘", "éléphant", "elephant", "elefante", "elefante", "elefante", ["大象", "dàxiàng"]]
  ]},
  { id: "manger", titre: "À table !", emo: "🍎", niveau: 2, mots: [
    ["🍎", "pomme", "apple", "manzana", "mela", "maçã", ["苹果", "píngguǒ"]], ["🍌", "banane", "banana", "plátano", "banana", "banana", ["香蕉", "xiāngjiāo"]],
    ["🍞", "pain", "bread", "pan", "pane", "pão", ["面包", "miànbāo"]], ["🧀", "fromage", "cheese", "queso", "formaggio", "queijo", ["奶酪", "nǎilào"]],
    ["🥛", "lait", "milk", "leche", "latte", "leite", ["牛奶", "niúnǎi"]], ["💧", "eau", "water", "agua", "acqua", "água", ["水", "shuǐ"]],
    ["🍰", "gâteau", "cake", "pastel", "torta", "bolo", ["蛋糕", "dàngāo"]], ["🍓", "fraise", "strawberry", "fresa", "fragola", "morango", ["草莓", "cǎoméi"]]
  ]},
  { id: "espace", titre: "L'espace", emo: "🚀", niveau: 2, mots: [
    ["☀️", "soleil", "sun", "sol", "sole", "sol", ["太阳", "tàiyáng"]], ["🌙", "lune", "moon", "luna", "luna", "lua", ["月亮", "yuèliang"]],
    ["⭐", "étoile", "star", "estrella", "stella", "estrela", ["星星", "xīngxing"]], ["🪐", "planète", "planet", "planeta", "pianeta", "planeta", ["行星", "xíngxīng"]],
    ["🌍", "Terre", "Earth", "Tierra", "Terra", "Terra", ["地球", "dìqiú"]], ["🚀", "fusée", "rocket", "cohete", "razzo", "foguete", ["火箭", "huǒjiàn"]],
    ["☄️", "comète", "comet", "cometa", "cometa", "cometa", ["彗星", "huìxīng"]], ["👩‍🚀", "astronaute", "astronaut", "astronauta", "astronauta", "astronauta", ["宇航员", "yǔhángyuán"]]
  ]},
  { id: "transports", titre: "Les transports", emo: "🚗", niveau: 2, mots: [
    ["🚗", "voiture", "car", "coche", "macchina", "carro", ["汽车", "qìchē"]], ["🚌", "bus", "bus", "autobús", "autobus", "ônibus", ["公共汽车", "gōnggòng qìchē"]],
    ["🚲", "vélo", "bike", "bicicleta", "bicicletta", "bicicleta", ["自行车", "zìxíngchē"]], ["🚂", "train", "train", "tren", "treno", "trem", ["火车", "huǒchē"]],
    ["✈️", "avion", "plane", "avión", "aereo", "avião", ["飞机", "fēijī"]], ["⛵", "bateau", "boat", "barco", "barca", "barco", ["船", "chuán"]],
    ["🛞", "roue", "wheel", "rueda", "ruota", "roda", ["轮子", "lúnzi"]], ["🛣️", "route", "road", "carretera", "strada", "estrada", ["路", "lù"]]
  ]},
  { id: "jours", titre: "Les jours de la semaine", emo: "📅", niveau: 2, mots: [
    ["1️⃣", "lundi", "Monday", "lunes", "lunedì", "segunda-feira", ["星期一", "xīngqīyī"]], ["2️⃣", "mardi", "Tuesday", "martes", "martedì", "terça-feira", ["星期二", "xīngqī'èr"]],
    ["3️⃣", "mercredi", "Wednesday", "miércoles", "mercoledì", "quarta-feira", ["星期三", "xīngqīsān"]], ["4️⃣", "jeudi", "Thursday", "jueves", "giovedì", "quinta-feira", ["星期四", "xīngqīsì"]],
    ["5️⃣", "vendredi", "Friday", "viernes", "venerdì", "sexta-feira", ["星期五", "xīngqīwǔ"]], ["6️⃣", "samedi", "Saturday", "sábado", "sabato", "sábado", ["星期六", "xīngqīliù"]],
    ["7️⃣", "dimanche", "Sunday", "domingo", "domenica", "domingo", ["星期天", "xīngqītiān"]]
  ]}
];

/* Phrases : [emoji, français, en, es, it, pt, [chinois (mots séparés par |), pinyin]] */
window.PHRASES = [
  { id: "presenter", titre: "Je me présente", emo: "🙋", niveau: 3, ph: [
    ["👋", "Bonjour, comment ça va ?", "Hello, how are you?", "Hola, ¿cómo estás?", "Ciao, come stai?", "Olá, como você está?", ["你好|，|你|好|吗|？", "Nǐ hǎo, nǐ hǎo ma?"]],
    ["😀", "Très bien, merci !", "Very well, thank you!", "¡Muy bien, gracias!", "Molto bene, grazie!", "Muito bem, obrigado!", ["很|好|，|谢谢|！", "Hěn hǎo, xièxie!"]],
    ["❓", "Comment tu t'appelles ?", "What's your name?", "¿Cómo te llamas?", "Come ti chiami?", "Qual é o seu nome?", ["你|叫|什么|名字|？", "Nǐ jiào shénme míngzi?"]],
    ["🙋", "Je m'appelle Adam.", "My name is Adam.", "Me llamo Adam.", "Mi chiamo Adam.", "Meu nome é Adam.", ["我|叫|亚当|。", "Wǒ jiào Yàdāng."]],
    ["🎂", "J'ai huit ans.", "I am eight years old.", "Tengo ocho años.", "Ho otto anni.", "Eu tenho oito anos.", ["我|八|岁|。", "Wǒ bā suì."]],
    ["🏙️", "J'habite à Marseille.", "I live in Marseille.", "Vivo en Marsella.", "Abito a Marsiglia.", "Eu moro em Marselha.", ["我|住|在|马赛|。", "Wǒ zhù zài Mǎsài."]],
    ["🏎️", "J'aime les voitures.", "I like cars.", "Me gustan los coches.", "Mi piacciono le macchine.", "Eu gosto de carros.", ["我|喜欢|汽车|。", "Wǒ xǐhuan qìchē."]],
    ["🔭", "J'adore l'astronomie.", "I love astronomy.", "Me encanta la astronomía.", "Adoro l'astronomia.", "Eu adoro astronomia.", ["我|很|喜欢|天文学|。", "Wǒ hěn xǐhuan tiānwénxué."]]
  ]},
  { id: "ecole", titre: "À l'école", emo: "🏫", niveau: 3, ph: [
    ["📐", "J'aime les maths.", "I like maths.", "Me gustan las matemáticas.", "Mi piace la matematica.", "Eu gosto de matemática.", ["我|喜欢|数学|。", "Wǒ xǐhuan shùxué."]],
    ["🤔", "Je ne comprends pas.", "I don't understand.", "No entiendo.", "Non capisco.", "Eu não entendo.", ["我|不|明白|。", "Wǒ bù míngbai."]],
    ["🔁", "Tu peux répéter, s'il te plaît ?", "Can you repeat, please?", "¿Puedes repetir, por favor?", "Puoi ripetere, per favore?", "Você pode repetir, por favor?", ["请|再|说|一遍|。", "Qǐng zài shuō yí biàn."]],
    ["🌙", "Où est la Lune ?", "Where is the Moon?", "¿Dónde está la Luna?", "Dov'è la Luna?", "Onde está a Lua?", ["月亮|在|哪里|？", "Yuèliang zài nǎlǐ?"]],
    ["☀️", "Il fait beau aujourd'hui.", "It's sunny today.", "Hoy hace sol.", "Oggi c'è il sole.", "Hoje está fazendo sol.", ["今天|天气|很|好|。", "Jīntiān tiānqì hěn hǎo."]],
    ["🎉", "Bravo !", "Well done!", "¡Muy bien!", "Bravo!", "Muito bem!", ["太棒了|！", "Tài bàng le!"]],
    ["🎂", "Joyeux anniversaire !", "Happy birthday!", "¡Feliz cumpleaños!", "Buon compleanno!", "Feliz aniversário!", ["生日|快乐|！", "Shēngrì kuàilè!"]],
    ["👋", "À demain !", "See you tomorrow!", "¡Hasta mañana!", "A domani!", "Até amanhã!", ["明天|见|！", "Míngtiān jiàn!"]]
  ]}
];
