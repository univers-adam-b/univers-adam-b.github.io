/* Les langues du monde d'Adam B. — chaque mot a un fichier audio (voix naturelle) */
window.LANGS = [
  { code: "en", nom: "Anglais", natif: "English", flag: "royaume-uni", bonjour: "Hello!", info: "L'anglais est parlé dans le monde entier : au Royaume-Uni, aux États-Unis, au Canada, en Australie, en Inde…", astuce: "En anglais, l'adjectif se place AVANT le nom : a blue car (une voiture bleue)." },
  { code: "es", nom: "Espagnol", natif: "Español", flag: "espagne", bonjour: "¡Hola!", info: "L'espagnol est parlé en Espagne et dans presque toute l'Amérique du Sud : Mexique, Argentine, Colombie, Chili, Pérou…", astuce: "En espagnol, les questions et les exclamations ont un point à l'envers au début : ¿Cómo estás? ¡Hola!" },
  { code: "it", nom: "Italien", natif: "Italiano", flag: "italie", bonjour: "Ciao!", info: "L'italien est parlé en Italie et en Suisse. C'est la langue de la pizza, des pâtes… et des Lamborghini !", astuce: "En italien, beaucoup de mots se terminent par une voyelle : macchina, stella, gatto." },
  { code: "ar", nom: "Arabe littéraire", natif: "العربية", flag: "arabe.svg", rtl: true, bonjour: "مَرْحَبًا", info: "L'arabe littéraire (on dit aussi arabe standard) est compris dans plus de 20 pays, de l'Algérie à l'Arabie saoudite. C'est la langue des livres, de l'école et des journaux. Il s'écrit de droite à gauche !", astuce: "Les petits signes au-dessus et au-dessous des lettres (les voyelles courtes, ou « harakat ») aident à bien prononcer. Les lettres changent de forme selon leur place dans le mot." },
  { code: "dz", nom: "Arabe algérien", natif: "الدارجة الجزائرية", flag: "algerie", rtl: true, bonjour: "صباح الخير", info: "L'arabe algérien, la « derja », est la langue de tous les jours en Algérie. Il mélange l'arabe avec des mots berbères, français et espagnols : on dit « tonobil » pour voiture et « bisklit » pour vélo !", astuce: "En derja écrite en lettres latines, le chiffre 3 remplace un son qui n'existe pas en français (la lettre ع), comme dans « 3achra » (dix)." },
  { code: "zh", nom: "Chinois", natif: "中文", flag: "chine", bonjour: "你好！", info: "Le chinois (mandarin) est la langue la plus parlée au monde ! Il s'écrit avec des caractères. Le pinyin (lettres latines) aide à le prononcer.", astuce: "Le chinois a 4 tons : la même syllabe « ma » peut vouloir dire maman (mā) ou cheval (mǎ) selon la mélodie !" }
];

/* Mots : [emoji, français, en, es, it, [arabe, translittération], [derja, en lettres latines], [chinois, pinyin]] */
window.THEMES = [
  { id: "salut", titre: "Bonjour et politesse", emo: "👋", niveau: 1, mots: [
    ["👋", "bonjour", "hello", "hola", "buongiorno", ["صَبَاحُ الْخَيْرِ", "ṣabāḥu l-khayr"], ["صباح الخير", "sbah el khir"], ["你好", "nǐ hǎo"]],
    ["🚪", "au revoir", "goodbye", "adiós", "arrivederci", ["مَعَ السَّلَامَةِ", "maʿa s-salāma"], ["بسلامة", "bslama"], ["再见", "zàijiàn"]],
    ["🙏", "merci", "thank you", "gracias", "grazie", ["شُكْرًا", "shukran"], ["صحّيت", "sahhit"], ["谢谢", "xièxie"]],
    ["🥺", "s'il te plaît", "please", "por favor", "per favore", ["مِنْ فَضْلِكَ", "min faḍlik"], ["الله يخلّيك", "Allah ykhallik"], ["请", "qǐng"]],
    ["✅", "oui", "yes", "sí", "sì", ["نَعَمْ", "naʿam"], ["واه", "wah"], ["是的", "shì de"]],
    ["❌", "non", "no", "no", "no", ["لَا", "lā"], ["لالا", "lala"], ["不是", "bú shì"]],
    ["🙇", "pardon", "sorry", "perdón", "scusa", ["آسِفٌ", "āsif"], ["سمحلي", "smahli"], ["对不起", "duìbuqǐ"]],
    ["🌙", "bonne nuit", "good night", "buenas noches", "buonanotte", ["تُصْبِحُ عَلَى خَيْرٍ", "tuṣbiḥu ʿalā khayr"], ["تصبح على خير", "tesbah 3la khir"], ["晚安", "wǎn'ān"]]
  ]},
  { id: "nombres", titre: "Les nombres de 1 à 10", emo: "🔢", niveau: 1, mots: [
    ["1️⃣", "un", "one", "uno", "uno", ["وَاحِد", "wāḥid"], ["واحد", "wahed"], ["一", "yī"]], ["2️⃣", "deux", "two", "dos", "due", ["اِثْنَان", "ithnān"], ["زوج", "zouj"], ["二", "èr"]],
    ["3️⃣", "trois", "three", "tres", "tre", ["ثَلَاثَة", "thalātha"], ["ثلاثة", "tlata"], ["三", "sān"]], ["4️⃣", "quatre", "four", "cuatro", "quattro", ["أَرْبَعَة", "arbaʿa"], ["ربعة", "rab3a"], ["四", "sì"]],
    ["5️⃣", "cinq", "five", "cinco", "cinque", ["خَمْسَة", "khamsa"], ["خمسة", "khamsa"], ["五", "wǔ"]], ["6️⃣", "six", "six", "seis", "sei", ["سِتَّة", "sitta"], ["ستّة", "setta"], ["六", "liù"]],
    ["7️⃣", "sept", "seven", "siete", "sette", ["سَبْعَة", "sabʿa"], ["سبعة", "seb3a"], ["七", "qī"]], ["8️⃣", "huit", "eight", "ocho", "otto", ["ثَمَانِيَة", "thamāniya"], ["ثمنية", "tmenya"], ["八", "bā"]],
    ["9️⃣", "neuf", "nine", "nueve", "nove", ["تِسْعَة", "tisʿa"], ["تسعة", "tes3a"], ["九", "jiǔ"]], ["🔟", "dix", "ten", "diez", "dieci", ["عَشَرَة", "ʿashara"], ["عشرة", "3achra"], ["十", "shí"]]
  ]},
  { id: "couleurs", titre: "Les couleurs", emo: "🎨", niveau: 1, mots: [
    ["🔴", "rouge", "red", "rojo", "rosso", ["أَحْمَر", "aḥmar"], ["حمر", "hmar"], ["红色", "hóngsè"]], ["🔵", "bleu", "blue", "azul", "blu", ["أَزْرَق", "azraq"], ["زرق", "zreq"], ["蓝色", "lánsè"]],
    ["🟢", "vert", "green", "verde", "verde", ["أَخْضَر", "akhḍar"], ["خضر", "khdar"], ["绿色", "lǜsè"]], ["🟡", "jaune", "yellow", "amarillo", "giallo", ["أَصْفَر", "aṣfar"], ["صفر", "sfar"], ["黄色", "huángsè"]],
    ["⚫", "noir", "black", "negro", "nero", ["أَسْوَد", "aswad"], ["كحل", "k7al"], ["黑色", "hēisè"]], ["⚪", "blanc", "white", "blanco", "bianco", ["أَبْيَض", "abyaḍ"], ["بيض", "byed"], ["白色", "báisè"]],
    ["🟠", "orange", "orange", "naranja", "arancione", ["بُرْتُقَالِيّ", "burtuqālī"], ["أورونج", "orange"], ["橙色", "chéngsè"]], ["🩷", "rose", "pink", "rosa", "rosa", ["وَرْدِيّ", "wardī"], ["روز", "rose"], ["粉色", "fěnsè"]]
  ]},
  { id: "famille", titre: "La famille", emo: "👨‍👩‍👦", niveau: 2, mots: [
    ["👩", "maman", "mum", "mamá", "mamma", ["أُمِّي", "ummī"], ["يمّا", "yemma"], ["妈妈", "māma"]], ["👨", "papa", "dad", "papá", "papà", ["أَبِي", "abī"], ["بابا", "baba"], ["爸爸", "bàba"]],
    ["👦", "frère", "brother", "hermano", "fratello", ["أَخِي", "akhī"], ["خويا", "khouya"], ["哥哥", "gēge"]], ["👧", "sœur", "sister", "hermana", "sorella", ["أُخْتِي", "ukhtī"], ["ختي", "khti"], ["姐姐", "jiějie"]],
    ["👵", "grand-mère", "grandma", "abuela", "nonna", ["جَدَّتِي", "jaddatī"], ["جدّتي", "jeddati"], ["奶奶", "nǎinai"]], ["👴", "grand-père", "grandpa", "abuelo", "nonno", ["جَدِّي", "jaddī"], ["جدّي", "jeddi"], ["爷爷", "yéye"]],
    ["👶", "bébé", "baby", "bebé", "bebè", ["رَضِيع", "raḍīʿ"], ["بيبي", "bébé"], ["宝宝", "bǎobao"]], ["🤝", "ami", "friend", "amigo", "amico", ["صَدِيق", "ṣadīq"], ["صاحبي", "sahbi"], ["朋友", "péngyou"]]
  ]},
  { id: "animaux", titre: "Les animaux", emo: "🐾", niveau: 2, mots: [
    ["🐱", "chat", "cat", "gato", "gatto", ["قِطّ", "qiṭṭ"], ["قطّ", "qatt"], ["猫", "māo"]], ["🐶", "chien", "dog", "perro", "cane", ["كَلْب", "kalb"], ["كلب", "kelb"], ["狗", "gǒu"]],
    ["🐦", "oiseau", "bird", "pájaro", "uccello", ["طَائِر", "ṭāʾir"], ["طير", "tir"], ["鸟", "niǎo"]], ["🐟", "poisson", "fish", "pez", "pesce", ["سَمَكَة", "samaka"], ["حوت", "hout"], ["鱼", "yú"]],
    ["🐴", "cheval", "horse", "caballo", "cavallo", ["حِصَان", "ḥiṣān"], ["عود", "3oud"], ["马", "mǎ"]], ["🐰", "lapin", "rabbit", "conejo", "coniglio", ["أَرْنَب", "arnab"], ["قنينة", "qnina"], ["兔子", "tùzi"]],
    ["🦁", "lion", "lion", "león", "leone", ["أَسَد", "asad"], ["سبع", "sbe3"], ["狮子", "shīzi"]], ["🐘", "éléphant", "elephant", "elefante", "elefante", ["فِيل", "fīl"], ["فيل", "fil"], ["大象", "dàxiàng"]]
  ]},
  { id: "manger", titre: "À table !", emo: "🍎", niveau: 2, mots: [
    ["🍎", "pomme", "apple", "manzana", "mela", ["تُفَّاحَة", "tuffāḥa"], ["تفّاح", "teffah"], ["苹果", "píngguǒ"]], ["🍌", "banane", "banana", "plátano", "banana", ["مَوْزَة", "mawza"], ["بنان", "banane"], ["香蕉", "xiāngjiāo"]],
    ["🍞", "pain", "bread", "pan", "pane", ["خُبْز", "khubz"], ["خبز", "khobz"], ["面包", "miànbāo"]], ["🧀", "fromage", "cheese", "queso", "formaggio", ["جُبْن", "jubn"], ["فرماج", "fromage"], ["奶酪", "nǎilào"]],
    ["🥛", "lait", "milk", "leche", "latte", ["حَلِيب", "ḥalīb"], ["حليب", "hlib"], ["牛奶", "niúnǎi"]], ["💧", "eau", "water", "agua", "acqua", ["مَاء", "māʾ"], ["ما", "ma"], ["水", "shuǐ"]],
    ["🍰", "gâteau", "cake", "pastel", "torta", ["كَعْكَة", "kaʿka"], ["ڨاطو", "gato"], ["蛋糕", "dàngāo"]], ["🍓", "fraise", "strawberry", "fresa", "fragola", ["فَرَاوِلَة", "farāwila"], ["فريز", "fraise"], ["草莓", "cǎoméi"]]
  ]},
  { id: "espace", titre: "L'espace", emo: "🚀", niveau: 2, mots: [
    ["☀️", "soleil", "sun", "sol", "sole", ["شَمْس", "shams"], ["شمس", "chems"], ["太阳", "tàiyáng"]], ["🌙", "lune", "moon", "luna", "luna", ["قَمَر", "qamar"], ["قمر", "qmar"], ["月亮", "yuèliang"]],
    ["⭐", "étoile", "star", "estrella", "stella", ["نَجْمَة", "najma"], ["نجمة", "nejma"], ["星星", "xīngxing"]], ["🪐", "planète", "planet", "planeta", "pianeta", ["كَوْكَب", "kawkab"], ["كوكب", "kawkab"], ["行星", "xíngxīng"]],
    ["🌍", "Terre", "Earth", "Tierra", "Terra", ["الْأَرْض", "al-arḍ"], ["الأرض", "l'ard"], ["地球", "dìqiú"]], ["🚀", "fusée", "rocket", "cohete", "razzo", ["صَارُوخ", "ṣārūkh"], ["فيزي", "fusée"], ["火箭", "huǒjiàn"]],
    ["☄️", "comète", "comet", "cometa", "cometa", ["مُذَنَّب", "mudhannab"], ["كوميت", "comète"], ["彗星", "huìxīng"]], ["👩‍🚀", "astronaute", "astronaut", "astronauta", "astronauta", ["رَائِدُ فَضَاء", "rāʾidu faḍāʾ"], ["أسترونوت", "astronaute"], ["宇航员", "yǔhángyuán"]]
  ]},
  { id: "transports", titre: "Les transports", emo: "🚗", niveau: 2, mots: [
    ["🚗", "voiture", "car", "coche", "macchina", ["سَيَّارَة", "sayyāra"], ["طونوبيل", "tonobil"], ["汽车", "qìchē"]], ["🚌", "bus", "bus", "autobús", "autobus", ["حَافِلَة", "ḥāfila"], ["كار", "kar"], ["公共汽车", "gōnggòng qìchē"]],
    ["🚲", "vélo", "bike", "bicicleta", "bicicletta", ["دَرَّاجَة", "darrāja"], ["بيسكليت", "bisklit"], ["自行车", "zìxíngchē"]], ["🚂", "train", "train", "tren", "treno", ["قِطَار", "qiṭār"], ["تران", "tran"], ["火车", "huǒchē"]],
    ["✈️", "avion", "plane", "avión", "aereo", ["طَائِرَة", "ṭāʾira"], ["طيّارة", "tiyyara"], ["飞机", "fēijī"]], ["⛵", "bateau", "boat", "barco", "barca", ["سَفِينَة", "safīna"], ["بابور", "babour"], ["船", "chuán"]],
    ["🛞", "roue", "wheel", "rueda", "ruota", ["عَجَلَة", "ʿajala"], ["رويدة", "rwida"], ["轮子", "lúnzi"]], ["🛣️", "route", "road", "carretera", "strada", ["طَرِيق", "ṭarīq"], ["طريق", "triq"], ["路", "lù"]]
  ]},
  { id: "jours", titre: "Les jours de la semaine", emo: "📅", niveau: 2, mots: [
    ["1️⃣", "lundi", "Monday", "lunes", "lunedì", ["الِاثْنَيْن", "al-ithnayn"], ["الثنين", "letnin"], ["星期一", "xīngqīyī"]], ["2️⃣", "mardi", "Tuesday", "martes", "martedì", ["الثُّلَاثَاء", "ath-thulāthāʾ"], ["الثلاثاء", "tlata"], ["星期二", "xīngqī'èr"]],
    ["3️⃣", "mercredi", "Wednesday", "miércoles", "mercoledì", ["الْأَرْبِعَاء", "al-arbiʿāʾ"], ["الربعاء", "larb3a"], ["星期三", "xīngqīsān"]], ["4️⃣", "jeudi", "Thursday", "jueves", "giovedì", ["الْخَمِيس", "al-khamīs"], ["الخميس", "lekhmis"], ["星期四", "xīngqīsì"]],
    ["5️⃣", "vendredi", "Friday", "viernes", "venerdì", ["الْجُمُعَة", "al-jumuʿa"], ["الجمعة", "ldjem3a"], ["星期五", "xīngqīwǔ"]], ["6️⃣", "samedi", "Saturday", "sábado", "sabato", ["السَّبْت", "as-sabt"], ["السبت", "essebt"], ["星期六", "xīngqīliù"]],
    ["7️⃣", "dimanche", "Sunday", "domingo", "domenica", ["الْأَحَد", "al-aḥad"], ["الحد", "lhed"], ["星期天", "xīngqītiān"]]
  ]},
  { id: "corps", titre: "Le corps", emo: "🧍", niveau: 4, mots: [
    ["🙂", "la tête", "head", "cabeza", "testa", ["رَأْس", "raʾs"], ["راس", "ras"], ["头", "tóu"]],
    ["👀", "les yeux", "eyes", "ojos", "occhi", ["عُيُون", "ʿuyūn"], ["عينين", "3inin"], ["眼睛", "yǎnjing"]],
    ["👃", "le nez", "nose", "nariz", "naso", ["أَنْف", "anf"], ["نيف", "nif"], ["鼻子", "bízi"]],
    ["👄", "la bouche", "mouth", "boca", "bocca", ["فَم", "fam"], ["فم", "foum"], ["嘴巴", "zuǐba"]],
    ["👂", "l'oreille", "ear", "oreja", "orecchio", ["أُذُن", "udhun"], ["ودن", "wden"], ["耳朵", "ěrduo"]],
    ["✋", "la main", "hand", "mano", "mano", ["يَد", "yad"], ["يد", "yed"], ["手", "shǒu"]],
    ["🦶", "le pied", "foot", "pie", "piede", ["قَدَم", "qadam"], ["رجل", "rjel"], ["脚", "jiǎo"]],
    ["💪", "le bras", "arm", "brazo", "braccio", ["ذِرَاع", "dhirāʿ"], ["ذراع", "dra3"], ["胳膊", "gēbo"]]
  ]},
  { id: "vetements", titre: "Les vêtements", emo: "👕", niveau: 4, mots: [
    ["👕", "le tee-shirt", "T-shirt", "camiseta", "maglietta", ["قَمِيص", "qamīṣ"], ["تريكو", "tricot"], ["T恤", "T xù"]],
    ["👖", "le pantalon", "trousers", "pantalón", "pantaloni", ["سِرْوَال", "sirwāl"], ["سروال", "serwal"], ["裤子", "kùzi"]],
    ["👗", "la robe", "dress", "vestido", "vestito", ["فُسْتَان", "fustān"], ["روبة", "roba"], ["裙子", "qúnzi"]],
    ["👟", "les chaussures", "shoes", "zapatos", "scarpe", ["حِذَاء", "ḥidhāʾ"], ["صبّاط", "sebbat"], ["鞋子", "xiézi"]],
    ["🧢", "la casquette", "cap", "gorra", "cappellino", ["قُبَّعَة", "qubbaʿa"], ["كاسكيط", "casquette"], ["帽子", "màozi"]],
    ["🧥", "le manteau", "coat", "abrigo", "cappotto", ["مِعْطَف", "miʿṭaf"], ["مونطو", "manteau"], ["外套", "wàitào"]],
    ["🧣", "l'écharpe", "scarf", "bufanda", "sciarpa", ["وِشَاح", "wishāḥ"], ["شارب", "charpe"], ["围巾", "wéijīn"]],
    ["🧦", "les chaussettes", "socks", "calcetines", "calzini", ["جَوَارِب", "jawārib"], ["تقاشر", "tqacher"], ["袜子", "wàzi"]]
  ]},
  { id: "maison", titre: "La maison", emo: "🏠", niveau: 4, mots: [
    ["🏠", "la maison", "house", "casa", "casa", ["بَيْت", "bayt"], ["دار", "dar"], ["房子", "fángzi"]],
    ["🛏️", "le lit", "bed", "cama", "letto", ["سَرِير", "sarīr"], ["فراش", "frach"], ["床", "chuáng"]],
    ["🍳", "la cuisine", "kitchen", "cocina", "cucina", ["مَطْبَخ", "maṭbakh"], ["كوجينة", "kouzina"], ["厨房", "chúfáng"]],
    ["🛁", "la salle de bain", "bathroom", "baño", "bagno", ["حَمَّام", "ḥammām"], ["الحمّام", "el hammam"], ["浴室", "yùshì"]],
    ["🚪", "la porte", "door", "puerta", "porta", ["بَاب", "bāb"], ["باب", "bab"], ["门", "mén"]],
    ["🪟", "la fenêtre", "window", "ventana", "finestra", ["نَافِذَة", "nāfidha"], ["طاقة", "taqa"], ["窗户", "chuānghu"]],
    ["🍽️", "la table", "table", "mesa", "tavolo", ["طَاوِلَة", "ṭāwila"], ["طابلة", "tabla"], ["桌子", "zhuōzi"]],
    ["🪑", "la chaise", "chair", "silla", "sedia", ["كُرْسِيّ", "kursī"], ["كرسي", "korsi"], ["椅子", "yǐzi"]]
  ]},
  { id: "meteo", titre: "La météo et les saisons", emo: "⛅", niveau: 4, mots: [
    ["🌧️", "la pluie", "rain", "lluvia", "pioggia", ["مَطَر", "maṭar"], ["المطر", "lmtar"], ["雨", "yǔ"]],
    ["❄️", "la neige", "snow", "nieve", "neve", ["ثَلْج", "thalj"], ["ثلج", "telj"], ["雪", "xuě"]],
    ["🌬️", "le vent", "wind", "viento", "vento", ["رِيح", "rīḥ"], ["ريح", "rih"], ["风", "fēng"]],
    ["☁️", "le nuage", "cloud", "nube", "nuvola", ["سَحَابَة", "saḥāba"], ["سحاب", "shab"], ["云", "yún"]],
    ["🌸", "le printemps", "spring", "primavera", "primavera", ["الرَّبِيع", "ar-rabīʿ"], ["الربيع", "rbi3"], ["春天", "chūntiān"]],
    ["🏖️", "l'été", "summer", "verano", "estate", ["الصَّيْف", "aṣ-ṣayf"], ["الصيف", "sif"], ["夏天", "xiàtiān"]],
    ["🍂", "l'automne", "autumn", "otoño", "autunno", ["الْخَرِيف", "al-kharīf"], ["الخريف", "lekhrif"], ["秋天", "qiūtiān"]],
    ["⛄", "l'hiver", "winter", "invierno", "inverno", ["الشِّتَاء", "ash-shitāʾ"], ["الشتا", "chta"], ["冬天", "dōngtiān"]]
  ]},
  { id: "verbes", titre: "Les verbes d'action", emo: "🏃", niveau: 5, mots: [
    ["🍽️", "je mange", "I eat", "como", "mangio", ["آكُلُ", "ākulu"], ["ناكل", "nakel"], ["我吃", "wǒ chī"]],
    ["🥤", "je bois", "I drink", "bebo", "bevo", ["أَشْرَبُ", "ashrabu"], ["نشرب", "nechrob"], ["我喝", "wǒ hē"]],
    ["😴", "je dors", "I sleep", "duermo", "dormo", ["أَنَامُ", "anāmu"], ["نرقد", "nerqod"], ["我睡觉", "wǒ shuìjiào"]],
    ["⚽", "je joue", "I play", "juego", "gioco", ["أَلْعَبُ", "alʿabu"], ["نلعب", "nel3eb"], ["我玩", "wǒ wán"]],
    ["📖", "je lis", "I read", "leo", "leggo", ["أَقْرَأُ", "aqraʾu"], ["نقرا", "neqra"], ["我看书", "wǒ kànshū"]],
    ["✏️", "j'écris", "I write", "escribo", "scrivo", ["أَكْتُبُ", "aktubu"], ["نكتب", "nekteb"], ["我写字", "wǒ xiězì"]],
    ["🏃", "je cours", "I run", "corro", "corro", ["أَجْرِي", "ajrī"], ["نجري", "nejri"], ["我跑步", "wǒ pǎobù"]],
    ["🏊", "je nage", "I swim", "nado", "nuoto", ["أَسْبَحُ", "asbaḥu"], ["نعوم", "n3oum"], ["我游泳", "wǒ yóuyǒng"]]
  ]}

];

/* Phrases : même ordre ; chinois avec les mots séparés par | */
window.PHRASES = [
  { id: "presenter", titre: "Je me présente", emo: "🙋", niveau: 3, ph: [
    ["👋", "Bonjour, comment ça va ?", "Hello, how are you?", "Hola, ¿cómo estás?", "Ciao, come stai?", ["مَرْحَبًا، كَيْفَ حَالُكَ؟", "Marḥaban, kayfa ḥāluk ?"], ["صباح الخير، واش راك؟", "Sbah el khir, wach rak ?"], ["你好|，|你|好|吗|？", "Nǐ hǎo, nǐ hǎo ma?"]],
    ["😀", "Très bien, merci !", "Very well, thank you!", "¡Muy bien, gracias!", "Molto bene, grazie!", ["بِخَيْرٍ، شُكْرًا!", "Bi-khayr, shukran !"], ["لاباس، الحمد لله!", "Labas, el hamdoulillah !"], ["很|好|，|谢谢|！", "Hěn hǎo, xièxie!"]],
    ["❓", "Comment tu t'appelles ?", "What's your name?", "¿Cómo te llamas?", "Come ti chiami?", ["مَا اسْمُكَ؟", "Mā smuk ?"], ["واش اسمك؟", "Wach esmek ?"], ["你|叫|什么|名字|？", "Nǐ jiào shénme míngzi?"]],
    ["🙋", "Je m'appelle Adam.", "My name is Adam.", "Me llamo Adam.", "Mi chiamo Adam.", ["اِسْمِي آدَم.", "Ismī Ādam."], ["اسمي آدم.", "Esmi Adam."], ["我|叫|亚当|。", "Wǒ jiào Yàdāng."]],
    ["🎂", "J'ai huit ans.", "I am eight years old.", "Tengo ocho años.", "Ho otto anni.", ["عُمْرِي ثَمَانِي سَنَوَات.", "ʿUmrī thamānī sanawāt."], ["عندي ثمن سنين.", "3andi tmen snin."], ["我|八|岁|。", "Wǒ bā suì."]],
    ["🏙️", "J'habite à Marseille.", "I live in Marseille.", "Vivo en Marsella.", "Abito a Marsiglia.", ["أَسْكُنُ فِي مَرْسِيلْيَا.", "Askunu fī Marsīliyā."], ["نسكن في مرسيليا.", "Nesken f Marseille."], ["我|住|在|马赛|。", "Wǒ zhù zài Mǎsài."]],
    ["🏎️", "J'aime les voitures.", "I like cars.", "Me gustan los coches.", "Mi piacciono le macchine.", ["أُحِبُّ السَّيَّارَات.", "Uḥibbu s-sayyārāt."], ["نحب الطونوبيلات.", "Nhebb ettonobilat."], ["我|喜欢|汽车|。", "Wǒ xǐhuan qìchē."]],
    ["🔭", "J'adore l'astronomie.", "I love astronomy.", "Me encanta la astronomía.", "Adoro l'astronomia.", ["أُحِبُّ عِلْمَ الْفَلَكِ كَثِيرًا.", "Uḥibbu ʿilma l-falaki kathīran."], ["نحب بزاف علم الفلك.", "Nhebb bezzaf 3ilm el falak."], ["我|很|喜欢|天文学|。", "Wǒ hěn xǐhuan tiānwénxué."]]
  ]},
  { id: "ecole", titre: "À l'école", emo: "🏫", niveau: 3, ph: [
    ["📐", "J'aime les maths.", "I like maths.", "Me gustan las matemáticas.", "Mi piace la matematica.", ["أُحِبُّ الرِّيَاضِيَّات.", "Uḥibbu r-riyāḍiyyāt."], ["نحب الماط.", "Nhebb el math."], ["我|喜欢|数学|。", "Wǒ xǐhuan shùxué."]],
    ["🤔", "Je ne comprends pas.", "I don't understand.", "No entiendo.", "Non capisco.", ["لَا أَفْهَمُ.", "Lā afham."], ["ما فهمتش.", "Ma fhemtch."], ["我|不|明白|。", "Wǒ bù míngbai."]],
    ["🔁", "Tu peux répéter, s'il te plaît ?", "Can you repeat, please?", "¿Puedes repetir, por favor?", "Puoi ripetere, per favore?", ["أَعِدْ مِنْ فَضْلِكَ.", "Aʿid, min faḍlik."], ["عاودلي من فضلك.", "3awedli men fadlek."], ["请|再|说|一遍|。", "Qǐng zài shuō yí biàn."]],
    ["🌙", "Où est la Lune ?", "Where is the Moon?", "¿Dónde está la Luna?", "Dov'è la Luna?", ["أَيْنَ الْقَمَرُ؟", "Ayna l-qamar ?"], ["وين راه القمر؟", "Win rah el qmar ?"], ["月亮|在|哪里|？", "Yuèliang zài nǎlǐ?"]],
    ["☀️", "Il fait beau aujourd'hui.", "It's sunny today.", "Hoy hace sol.", "Oggi c'è il sole.", ["الْجَوُّ جَمِيلٌ الْيَوْمَ.", "Al-jawwu jamīlun l-yawm."], ["الجو شباب اليوم.", "El jaw chbab el youm."], ["今天|天气|很|好|。", "Jīntiān tiānqì hěn hǎo."]],
    ["🎉", "Bravo !", "Well done!", "¡Muy bien!", "Bravo!", ["أَحْسَنْتَ!", "Aḥsanta !"], ["برافو!", "Bravo !"], ["太棒了|！", "Tài bàng le!"]],
    ["🎂", "Joyeux anniversaire !", "Happy birthday!", "¡Feliz cumpleaños!", "Buon compleanno!", ["عِيدُ مِيلَادٍ سَعِيد!", "ʿĪdu mīlādin saʿīd !"], ["عيد ميلاد سعيد!", "3id milad sa3id !"], ["生日|快乐|！", "Shēngrì kuàilè!"]],
    ["👋", "À demain !", "See you tomorrow!", "¡Hasta mañana!", "A domani!", ["إِلَى اللِّقَاءِ غَدًا!", "Ilā l-liqāʾi ghadan !"], ["نتلاقاو غدوة!", "Ntlaqaw ghodwa !"], ["明天|见|！", "Míngtiān jiàn!"]]
  ]},
  { id: "journee", titre: "Ma journée", emo: "☀️", niveau: 5, ph: [
    ["⏰", "Je me lève à sept heures.", "I get up at seven o'clock.", "Me levanto a las siete.", "Mi alzo alle sette.", ["أَسْتَيْقِظُ فِي السَّاعَةِ السَّابِعَةِ.", "Astayqiẓu fī s-sāʿati s-sābiʿa."], ["نوض على السبعة.", "Nnoudh 3la sseb3a."], ["我|七点|起床|。", "Wǒ qī diǎn qǐchuáng."]],
    ["🥐", "Je prends mon petit-déjeuner.", "I have breakfast.", "Desayuno.", "Faccio colazione.", ["أَتَنَاوَلُ الْفُطُورَ.", "Atanāwalu l-fuṭūr."], ["نفطر.", "Nfetter."], ["我|吃|早饭|。", "Wǒ chī zǎofàn."]],
    ["🚶", "Je vais à l'école à pied.", "I walk to school.", "Voy al colegio andando.", "Vado a scuola a piedi.", ["أَذْهَبُ إِلَى الْمَدْرَسَةِ مَشْيًا.", "Adhhabu ilā l-madrasati mashyan."], ["نروح للمدرسة على رجليا.", "Nrouh lel madrassa 3la rjliya."], ["我|走路|去|学校|。", "Wǒ zǒulù qù xuéxiào."]],
    ["🍝", "À midi, je mange à la cantine.", "At lunchtime, I eat at the canteen.", "A mediodía, como en el comedor.", "A mezzogiorno mangio in mensa.", ["فِي الظُّهْرِ، آكُلُ فِي مَطْعَمِ الْمَدْرَسَةِ.", "Fī ẓ-ẓuhr, ākulu fī maṭʿami l-madrasa."], ["في نص النهار، ناكل في الكانتين.", "F nouss nhar, nakel f la cantine."], ["中午|我|在|食堂|吃饭|。", "Zhōngwǔ wǒ zài shítáng chīfàn."]],
    ["⚽", "Après l'école, je joue avec mes amis.", "After school, I play with my friends.", "Después del colegio, juego con mis amigos.", "Dopo la scuola gioco con i miei amici.", ["بَعْدَ الْمَدْرَسَةِ، أَلْعَبُ مَعَ أَصْدِقَائِي.", "Baʿda l-madrasa, alʿabu maʿa aṣdiqāʾī."], ["من بعد المدرسة، نلعب مع صحابي.", "Men ba3d el madrassa, nel3eb m3a s7abi."], ["放学|后|，|我|和|朋友|玩|。", "Fàngxué hòu, wǒ hé péngyou wán."]],
    ["🔭", "Le soir, je regarde les étoiles.", "In the evening, I look at the stars.", "Por la noche, miro las estrellas.", "La sera guardo le stelle.", ["فِي الْمَسَاءِ، أَنْظُرُ إِلَى النُّجُومِ.", "Fī l-masāʾ, anẓuru ilā n-nujūm."], ["في العشية، نشوف النجوم.", "F l3chiya, nchouf ennjoum."], ["晚上|，|我|看|星星|。", "Wǎnshang, wǒ kàn xīngxing."]],
    ["🛏️", "Je me couche à neuf heures.", "I go to bed at nine o'clock.", "Me acuesto a las nueve.", "Vado a letto alle nove.", ["أَنَامُ فِي السَّاعَةِ التَّاسِعَةِ.", "Anāmu fī s-sāʿati t-tāsiʿa."], ["نرقد على التسعة.", "Nerqod 3la ttes3a."], ["我|九点|睡觉|。", "Wǒ jiǔ diǎn shuìjiào."]],
    ["🎉", "Demain, c'est samedi !", "Tomorrow is Saturday!", "¡Mañana es sábado!", "Domani è sabato!", ["غَدًا يَوْمُ السَّبْتِ!", "Ghadan yawmu s-sabt !"], ["غدوة السبت!", "Ghodwa essebt !"], ["明天|是|星期六|！", "Míngtiān shì xīngqīliù!"]]
  ]},
  { id: "marche", titre: "Au marché et au restaurant", emo: "🛒", niveau: 5, ph: [
    ["🍎", "Je voudrais une pomme, s'il vous plaît.", "I would like an apple, please.", "Quisiera una manzana, por favor.", "Vorrei una mela, per favore.", ["أُرِيدُ تُفَّاحَةً مِنْ فَضْلِكَ.", "Urīdu tuffāḥatan min faḍlik."], ["نحب تفاحة، الله يخليك.", "Nhebb teffaha, Allah ykhallik."], ["请|给|我|一个|苹果|。", "Qǐng gěi wǒ yí ge píngguǒ."]],
    ["💶", "Combien ça coûte ?", "How much is it?", "¿Cuánto cuesta?", "Quanto costa?", ["بِكَمْ هَذَا؟", "Bikam hādhā ?"], ["بشحال هذي؟", "Bechhal hadi ?"], ["这个|多少|钱|？", "Zhège duōshao qián?"]],
    ["😋", "J'ai faim.", "I'm hungry.", "Tengo hambre.", "Ho fame.", ["أَنَا جَائِعٌ.", "Anā jāʾiʿ."], ["راني جيعان.", "Rani ji3an."], ["我|饿|了|。", "Wǒ è le."]],
    ["🥤", "J'ai soif.", "I'm thirsty.", "Tengo sed.", "Ho sete.", ["أَنَا عَطْشَانُ.", "Anā ʿaṭshān."], ["راني عطشان.", "Rani 3atchan."], ["我|渴|了|。", "Wǒ kě le."]],
    ["😍", "C'est délicieux !", "It's delicious!", "¡Está delicioso!", "È delizioso!", ["إِنَّهُ لَذِيذٌ!", "Innahu ladhīdh !"], ["بنين بزاف!", "Bnin bezzaf !"], ["很|好吃|！", "Hěn hǎochī!"]],
    ["🧾", "L'addition, s'il vous plaît.", "The bill, please.", "La cuenta, por favor.", "Il conto, per favore.", ["الْحِسَابُ مِنْ فَضْلِكَ.", "Al-ḥisābu min faḍlik."], ["الحساب، الله يخليك.", "El hsab, Allah ykhallik."], ["请|结账|。", "Qǐng jiézhàng."]],
    ["🚻", "Où sont les toilettes ?", "Where are the toilets?", "¿Dónde está el baño?", "Dov'è il bagno?", ["أَيْنَ الْحَمَّامُ؟", "Ayna l-ḥammām ?"], ["وين راهم الطواليت؟", "Win rahom ettwalit ?"], ["洗手间|在|哪里|？", "Xǐshǒujiān zài nǎlǐ?"]],
    ["👋", "Merci beaucoup, au revoir !", "Thank you very much, goodbye!", "¡Muchas gracias, adiós!", "Grazie mille, arrivederci!", ["شُكْرًا جَزِيلًا، مَعَ السَّلَامَةِ!", "Shukran jazīlan, maʿa s-salāma !"], ["صحيت بزاف، بسلامة!", "Sahhit bezzaf, bslama !"], ["非常|感谢|，|再见|！", "Fēicháng gǎnxiè, zàijiàn!"]]
  ]}

];
