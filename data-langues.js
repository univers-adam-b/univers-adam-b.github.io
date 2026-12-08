/* Les langues du monde d'Adam B. — chaque mot a un fichier audio (voix naturelle) */
window.LANGS = [
  { code: "en", nom: "Anglais", natif: "English", flag: "royaume-uni", bonjour: "Hello!", info: "L'anglais est parlé dans le monde entier : au Royaume-Uni, aux États-Unis, au Canada, en Australie, en Inde…", astuce: "En anglais, l'adjectif se place AVANT le nom : a blue car (une voiture bleue)." },
  { code: "es", nom: "Espagnol", natif: "Español", flag: "espagne", bonjour: "¡Hola!", info: "L'espagnol est parlé en Espagne et dans presque toute l'Amérique du Sud : Mexique, Argentine, Colombie, Chili, Pérou…", astuce: "En espagnol, les questions et les exclamations ont un point à l'envers au début : ¿Cómo estás? ¡Hola!" },
  { code: "it", nom: "Italien", natif: "Italiano", flag: "italie", bonjour: "Ciao!", info: "L'italien est parlé en Italie et en Suisse. C'est la langue de la pizza, des pâtes… et des Lamborghini !", astuce: "En italien, beaucoup de mots se terminent par une voyelle : macchina, stella, gatto." },
  { code: "ar", nom: "Arabe littéraire", natif: "العربية", flag: "arabe.svg", rtl: true, bonjour: "مَرْحَبًا", info: "L'arabe littéraire (on dit aussi arabe standard) est compris dans plus de 20 pays, de l'Algérie à l'Arabie saoudite. C'est la langue des livres, de l'école et des journaux. Il s'écrit de droite à gauche !", astuce: "Les petits signes au-dessus et au-dessous des lettres (les voyelles courtes, ou « harakat ») aident à bien prononcer. Les lettres changent de forme selon leur place dans le mot." },
  { code: "dz", nom: "Arabe algérien", natif: "الدارجة الجزائرية", flag: "algerie", rtl: true, bonjour: "صباح الخير", info: "L'arabe algérien, la « derja », est la langue de tous les jours en Algérie. Il mélange l'arabe avec des mots berbères, français et espagnols : on dit « tonobil » pour voiture et « bisklit » pour vélo !", astuce: "En derja écrite en lettres latines, le chiffre 3 remplace un son qui n'existe pas en français (la lettre ع), comme dans « 3achra » (dix)." },
  { code: "zh", nom: "Chinois", natif: "中文", flag: "chine", bonjour: "你好！", info: "Le chinois (mandarin) est la langue la plus parlée au monde ! Il s'écrit avec des caractères. Le pinyin (lettres latines) aide à le prononcer.", astuce: "Le chinois a 4 tons : la même syllabe « ma » peut vouloir dire maman (mā) ou cheval (mǎ) selon la mélodie !" },
  { code: "ko", nom: "Coréen", natif: "한국어", flag: "coree-du-sud", bonjour: "안녕하세요!", info: "Le coréen est parlé en Corée du Sud et en Corée du Nord. C'est la langue du taekwondo ! Il s'écrit avec l'alphabet hangeul, inventé en 1443 par le roi Sejong pour que tout le monde puisse apprendre à lire facilement.", astuce: "En hangeul, les lettres se regroupent en petits carrés qui forment une syllabe : 한 = h + a + n. Avec 24 lettres seulement, on peut tout écrire !" },
  { code: "sv", nom: "Suédois", natif: "Svenska", flag: "suede", bonjour: "Hej!", info: "Le suédois est parlé en Suède et dans une partie de la Finlande. C'est la langue des Vikings d'autrefois… et des Volvo !", astuce: "Le suédois a 3 lettres en plus : å, ä et ö. Le « å » se prononce presque comme « ô » : på (sur), två (deux)." }
];

/* Mots : [emoji, français, en, es, it, [arabe, translittération], [derja, lettres latines], [chinois, pinyin], [coréen, romanisation], suédois] */
window.THEMES = [
  { id: "salut", titre: "Bonjour et politesse", emo: "👋", niveau: 1, mots: [
    ["👋", "bonjour", "hello", "hola", "buongiorno", ["صَبَاحُ الْخَيْرِ", "ṣabāḥu l-khayr"], ["صباح الخير", "sbah el khir"], ["你好", "nǐ hǎo"], ["안녕하세요", "annyeonghaseyo"], "hej"],
    ["🚪", "au revoir", "goodbye", "adiós", "arrivederci", ["مَعَ السَّلَامَةِ", "maʿa s-salāma"], ["بسلامة", "bslama"], ["再见", "zàijiàn"], ["안녕히 가세요", "annyeonghi gaseyo"], "hej då"],
    ["🙏", "merci", "thank you", "gracias", "grazie", ["شُكْرًا", "shukran"], ["صحّيت", "sahhit"], ["谢谢", "xièxie"], ["감사합니다", "gamsahamnida"], "tack"],
    ["🥺", "s'il te plaît", "please", "por favor", "per favore", ["مِنْ فَضْلِكَ", "min faḍlik"], ["الله يخلّيك", "Allah ykhallik"], ["请", "qǐng"], ["부탁해요", "butakaeyo"], "snälla"],
    ["✅", "oui", "yes", "sí", "sì", ["نَعَمْ", "naʿam"], ["واه", "wah"], ["是的", "shì de"], ["네", "ne"], "ja"],
    ["❌", "non", "no", "no", "no", ["لَا", "lā"], ["لالا", "lala"], ["不是", "bú shì"], ["아니요", "aniyo"], "nej"],
    ["🙇", "pardon", "sorry", "perdón", "scusa", ["آسِفٌ", "āsif"], ["سمحلي", "smahli"], ["对不起", "duìbuqǐ"], ["미안해요", "mianhaeyo"], "förlåt"],
    ["🌙", "bonne nuit", "good night", "buenas noches", "buonanotte", ["تُصْبِحُ عَلَى خَيْرٍ", "tuṣbiḥu ʿalā khayr"], ["تصبح على خير", "tesbah 3la khir"], ["晚安", "wǎn'ān"], ["잘 자요", "jal jayo"], "god natt"]
  ]},
  { id: "nombres", titre: "Les nombres de 1 à 10", emo: "🔢", niveau: 1, mots: [
    ["1️⃣", "un", "one", "uno", "uno", ["وَاحِد", "wāḥid"], ["واحد", "wahed"], ["一", "yī"], ["하나", "hana"], "ett"], ["2️⃣", "deux", "two", "dos", "due", ["اِثْنَان", "ithnān"], ["زوج", "zouj"], ["二", "èr"], ["둘", "dul"], "två"],
    ["3️⃣", "trois", "three", "tres", "tre", ["ثَلَاثَة", "thalātha"], ["ثلاثة", "tlata"], ["三", "sān"], ["셋", "set"], "tre"], ["4️⃣", "quatre", "four", "cuatro", "quattro", ["أَرْبَعَة", "arbaʿa"], ["ربعة", "rab3a"], ["四", "sì"], ["넷", "net"], "fyra"],
    ["5️⃣", "cinq", "five", "cinco", "cinque", ["خَمْسَة", "khamsa"], ["خمسة", "khamsa"], ["五", "wǔ"], ["다섯", "daseot"], "fem"], ["6️⃣", "six", "six", "seis", "sei", ["سِتَّة", "sitta"], ["ستّة", "setta"], ["六", "liù"], ["여섯", "yeoseot"], "sex"],
    ["7️⃣", "sept", "seven", "siete", "sette", ["سَبْعَة", "sabʿa"], ["سبعة", "seb3a"], ["七", "qī"], ["일곱", "ilgop"], "sju"], ["8️⃣", "huit", "eight", "ocho", "otto", ["ثَمَانِيَة", "thamāniya"], ["ثمنية", "tmenya"], ["八", "bā"], ["여덟", "yeodeol"], "åtta"],
    ["9️⃣", "neuf", "nine", "nueve", "nove", ["تِسْعَة", "tisʿa"], ["تسعة", "tes3a"], ["九", "jiǔ"], ["아홉", "ahop"], "nio"], ["🔟", "dix", "ten", "diez", "dieci", ["عَشَرَة", "ʿashara"], ["عشرة", "3achra"], ["十", "shí"], ["열", "yeol"], "tio"]
  ]},
  { id: "couleurs", titre: "Les couleurs", emo: "🎨", niveau: 1, mots: [
    ["🔴", "rouge", "red", "rojo", "rosso", ["أَحْمَر", "aḥmar"], ["حمر", "hmar"], ["红色", "hóngsè"], ["빨간색", "ppalgansaek"], "röd"], ["🔵", "bleu", "blue", "azul", "blu", ["أَزْرَق", "azraq"], ["زرق", "zreq"], ["蓝色", "lánsè"], ["파란색", "paransaek"], "blå"],
    ["🟢", "vert", "green", "verde", "verde", ["أَخْضَر", "akhḍar"], ["خضر", "khdar"], ["绿色", "lǜsè"], ["초록색", "choroksaek"], "grön"], ["🟡", "jaune", "yellow", "amarillo", "giallo", ["أَصْفَر", "aṣfar"], ["صفر", "sfar"], ["黄色", "huángsè"], ["노란색", "noransaek"], "gul"],
    ["⚫", "noir", "black", "negro", "nero", ["أَسْوَد", "aswad"], ["كحل", "k7al"], ["黑色", "hēisè"], ["검은색", "geomeunsaek"], "svart"], ["⚪", "blanc", "white", "blanco", "bianco", ["أَبْيَض", "abyaḍ"], ["بيض", "byed"], ["白色", "báisè"], ["하얀색", "hayansaek"], "vit"],
    ["🟠", "orange", "orange", "naranja", "arancione", ["بُرْتُقَالِيّ", "burtuqālī"], ["أورونج", "orange"], ["橙色", "chéngsè"], ["주황색", "juhwangsaek"], "orange"], ["🩷", "rose", "pink", "rosa", "rosa", ["وَرْدِيّ", "wardī"], ["روز", "rose"], ["粉色", "fěnsè"], ["분홍색", "bunhongsaek"], "rosa"]
  ]},
  { id: "famille", titre: "La famille", emo: "👨‍👩‍👦", niveau: 2, mots: [
    ["👩", "maman", "mum", "mamá", "mamma", ["أُمِّي", "ummī"], ["يمّا", "yemma"], ["妈妈", "māma"], ["엄마", "eomma"], "mamma"], ["👨", "papa", "dad", "papá", "papà", ["أَبِي", "abī"], ["بابا", "baba"], ["爸爸", "bàba"], ["아빠", "appa"], "pappa"],
    ["👦", "frère", "brother", "hermano", "fratello", ["أَخِي", "akhī"], ["خويا", "khouya"], ["哥哥", "gēge"], ["형", "hyeong"], "bror"], ["👧", "sœur", "sister", "hermana", "sorella", ["أُخْتِي", "ukhtī"], ["ختي", "khti"], ["姐姐", "jiějie"], ["누나", "nuna"], "syster"],
    ["👵", "grand-mère", "grandma", "abuela", "nonna", ["جَدَّتِي", "jaddatī"], ["جدّتي", "jeddati"], ["奶奶", "nǎinai"], ["할머니", "halmeoni"], "mormor"], ["👴", "grand-père", "grandpa", "abuelo", "nonno", ["جَدِّي", "jaddī"], ["جدّي", "jeddi"], ["爷爷", "yéye"], ["할아버지", "harabeoji"], "morfar"],
    ["👶", "bébé", "baby", "bebé", "bebè", ["رَضِيع", "raḍīʿ"], ["بيبي", "bébé"], ["宝宝", "bǎobao"], ["아기", "agi"], "bebis"], ["🤝", "ami", "friend", "amigo", "amico", ["صَدِيق", "ṣadīq"], ["صاحبي", "sahbi"], ["朋友", "péngyou"], ["친구", "chingu"], "kompis"]
  ]},
  { id: "animaux", titre: "Les animaux", emo: "🐾", niveau: 2, mots: [
    ["🐱", "chat", "cat", "gato", "gatto", ["قِطّ", "qiṭṭ"], ["قطّ", "qatt"], ["猫", "māo"], ["고양이", "goyangi"], "katt"], ["🐶", "chien", "dog", "perro", "cane", ["كَلْب", "kalb"], ["كلب", "kelb"], ["狗", "gǒu"], ["개", "gae"], "hund"],
    ["🐦", "oiseau", "bird", "pájaro", "uccello", ["طَائِر", "ṭāʾir"], ["طير", "tir"], ["鸟", "niǎo"], ["새", "sae"], "fågel"], ["🐟", "poisson", "fish", "pez", "pesce", ["سَمَكَة", "samaka"], ["حوت", "hout"], ["鱼", "yú"], ["물고기", "mulgogi"], "fisk"],
    ["🐴", "cheval", "horse", "caballo", "cavallo", ["حِصَان", "ḥiṣān"], ["عود", "3oud"], ["马", "mǎ"], ["말", "mal"], "häst"], ["🐰", "lapin", "rabbit", "conejo", "coniglio", ["أَرْنَب", "arnab"], ["قنينة", "qnina"], ["兔子", "tùzi"], ["토끼", "tokki"], "kanin"],
    ["🦁", "lion", "lion", "león", "leone", ["أَسَد", "asad"], ["سبع", "sbe3"], ["狮子", "shīzi"], ["사자", "saja"], "lejon"], ["🐘", "éléphant", "elephant", "elefante", "elefante", ["فِيل", "fīl"], ["فيل", "fil"], ["大象", "dàxiàng"], ["코끼리", "kokkiri"], "elefant"]
  ]},
  { id: "manger", titre: "À table !", emo: "🍎", niveau: 2, mots: [
    ["🍎", "pomme", "apple", "manzana", "mela", ["تُفَّاحَة", "tuffāḥa"], ["تفّاح", "teffah"], ["苹果", "píngguǒ"], ["사과", "sagwa"], "äpple"], ["🍌", "banane", "banana", "plátano", "banana", ["مَوْزَة", "mawza"], ["بنان", "banane"], ["香蕉", "xiāngjiāo"], ["바나나", "banana"], "banan"],
    ["🍞", "pain", "bread", "pan", "pane", ["خُبْز", "khubz"], ["خبز", "khobz"], ["面包", "miànbāo"], ["빵", "ppang"], "bröd"], ["🧀", "fromage", "cheese", "queso", "formaggio", ["جُبْن", "jubn"], ["فرماج", "fromage"], ["奶酪", "nǎilào"], ["치즈", "chijeu"], "ost"],
    ["🥛", "lait", "milk", "leche", "latte", ["حَلِيب", "ḥalīb"], ["حليب", "hlib"], ["牛奶", "niúnǎi"], ["우유", "uyu"], "mjölk"], ["💧", "eau", "water", "agua", "acqua", ["مَاء", "māʾ"], ["ما", "ma"], ["水", "shuǐ"], ["물", "mul"], "vatten"],
    ["🍰", "gâteau", "cake", "pastel", "torta", ["كَعْكَة", "kaʿka"], ["ڨاطو", "gato"], ["蛋糕", "dàngāo"], ["케이크", "keikeu"], "tårta"], ["🍓", "fraise", "strawberry", "fresa", "fragola", ["فَرَاوِلَة", "farāwila"], ["فريز", "fraise"], ["草莓", "cǎoméi"], ["딸기", "ttalgi"], "jordgubbe"]
  ]},
  { id: "espace", titre: "L'espace", emo: "🚀", niveau: 2, mots: [
    ["☀️", "soleil", "sun", "sol", "sole", ["شَمْس", "shams"], ["شمس", "chems"], ["太阳", "tàiyáng"], ["태양", "taeyang"], "sol"], ["🌙", "lune", "moon", "luna", "luna", ["قَمَر", "qamar"], ["قمر", "qmar"], ["月亮", "yuèliang"], ["달", "dal"], "måne"],
    ["⭐", "étoile", "star", "estrella", "stella", ["نَجْمَة", "najma"], ["نجمة", "nejma"], ["星星", "xīngxing"], ["별", "byeol"], "stjärna"], ["🪐", "planète", "planet", "planeta", "pianeta", ["كَوْكَب", "kawkab"], ["كوكب", "kawkab"], ["行星", "xíngxīng"], ["행성", "haengseong"], "planet"],
    ["🌍", "Terre", "Earth", "Tierra", "Terra", ["الْأَرْض", "al-arḍ"], ["الأرض", "l'ard"], ["地球", "dìqiú"], ["지구", "jigu"], "jorden"], ["🚀", "fusée", "rocket", "cohete", "razzo", ["صَارُوخ", "ṣārūkh"], ["فيزي", "fusée"], ["火箭", "huǒjiàn"], ["로켓", "roket"], "raket"],
    ["☄️", "comète", "comet", "cometa", "cometa", ["مُذَنَّب", "mudhannab"], ["كوميت", "comète"], ["彗星", "huìxīng"], ["혜성", "hyeseong"], "komet"], ["👩‍🚀", "astronaute", "astronaut", "astronauta", "astronauta", ["رَائِدُ فَضَاء", "rāʾidu faḍāʾ"], ["أسترونوت", "astronaute"], ["宇航员", "yǔhángyuán"], ["우주비행사", "ujubihaengsa"], "astronaut"]
  ]},
  { id: "transports", titre: "Les transports", emo: "🚗", niveau: 2, mots: [
    ["🚗", "voiture", "car", "coche", "macchina", ["سَيَّارَة", "sayyāra"], ["طونوبيل", "tonobil"], ["汽车", "qìchē"], ["자동차", "jadongcha"], "bil"], ["🚌", "bus", "bus", "autobús", "autobus", ["حَافِلَة", "ḥāfila"], ["كار", "kar"], ["公共汽车", "gōnggòng qìchē"], ["버스", "beoseu"], "buss"],
    ["🚲", "vélo", "bike", "bicicleta", "bicicletta", ["دَرَّاجَة", "darrāja"], ["بيسكليت", "bisklit"], ["自行车", "zìxíngchē"], ["자전거", "jajeongeo"], "cykel"], ["🚂", "train", "train", "tren", "treno", ["قِطَار", "qiṭār"], ["تران", "tran"], ["火车", "huǒchē"], ["기차", "gicha"], "tåg"],
    ["✈️", "avion", "plane", "avión", "aereo", ["طَائِرَة", "ṭāʾira"], ["طيّارة", "tiyyara"], ["飞机", "fēijī"], ["비행기", "bihaenggi"], "flygplan"], ["⛵", "bateau", "boat", "barco", "barca", ["سَفِينَة", "safīna"], ["بابور", "babour"], ["船", "chuán"], ["배", "bae"], "båt"],
    ["🛞", "roue", "wheel", "rueda", "ruota", ["عَجَلَة", "ʿajala"], ["رويدة", "rwida"], ["轮子", "lúnzi"], ["바퀴", "bakwi"], "hjul"], ["🛣️", "route", "road", "carretera", "strada", ["طَرِيق", "ṭarīq"], ["طريق", "triq"], ["路", "lù"], ["길", "gil"], "väg"]
  ]},
  { id: "jours", titre: "Les jours de la semaine", emo: "📅", niveau: 2, mots: [
    ["1️⃣", "lundi", "Monday", "lunes", "lunedì", ["الِاثْنَيْن", "al-ithnayn"], ["الثنين", "letnin"], ["星期一", "xīngqīyī"], ["월요일", "woryoil"], "måndag"], ["2️⃣", "mardi", "Tuesday", "martes", "martedì", ["الثُّلَاثَاء", "ath-thulāthāʾ"], ["الثلاثاء", "tlata"], ["星期二", "xīngqī'èr"], ["화요일", "hwayoil"], "tisdag"],
    ["3️⃣", "mercredi", "Wednesday", "miércoles", "mercoledì", ["الْأَرْبِعَاء", "al-arbiʿāʾ"], ["الربعاء", "larb3a"], ["星期三", "xīngqīsān"], ["수요일", "suyoil"], "onsdag"], ["4️⃣", "jeudi", "Thursday", "jueves", "giovedì", ["الْخَمِيس", "al-khamīs"], ["الخميس", "lekhmis"], ["星期四", "xīngqīsì"], ["목요일", "mogyoil"], "torsdag"],
    ["5️⃣", "vendredi", "Friday", "viernes", "venerdì", ["الْجُمُعَة", "al-jumuʿa"], ["الجمعة", "ldjem3a"], ["星期五", "xīngqīwǔ"], ["금요일", "geumyoil"], "fredag"], ["6️⃣", "samedi", "Saturday", "sábado", "sabato", ["السَّبْت", "as-sabt"], ["السبت", "essebt"], ["星期六", "xīngqīliù"], ["토요일", "toyoil"], "lördag"],
    ["7️⃣", "dimanche", "Sunday", "domingo", "domenica", ["الْأَحَد", "al-aḥad"], ["الحد", "lhed"], ["星期天", "xīngqītiān"], ["일요일", "iryoil"], "söndag"]
  ]},
  { id: "corps", titre: "Le corps", emo: "🧍", niveau: 4, mots: [
    ["🙂", "la tête", "head", "cabeza", "testa", ["رَأْس", "raʾs"], ["راس", "ras"], ["头", "tóu"], ["머리", "meori"], "huvud"],
    ["👀", "les yeux", "eyes", "ojos", "occhi", ["عُيُون", "ʿuyūn"], ["عينين", "3inin"], ["眼睛", "yǎnjing"], ["눈", "nun"], "ögon"],
    ["👃", "le nez", "nose", "nariz", "naso", ["أَنْف", "anf"], ["نيف", "nif"], ["鼻子", "bízi"], ["코", "ko"], "näsa"],
    ["👄", "la bouche", "mouth", "boca", "bocca", ["فَم", "fam"], ["فم", "foum"], ["嘴巴", "zuǐba"], ["입", "ip"], "mun"],
    ["👂", "l'oreille", "ear", "oreja", "orecchio", ["أُذُن", "udhun"], ["ودن", "wden"], ["耳朵", "ěrduo"], ["귀", "gwi"], "öra"],
    ["✋", "la main", "hand", "mano", "mano", ["يَد", "yad"], ["يد", "yed"], ["手", "shǒu"], ["손", "son"], "hand"],
    ["🦶", "le pied", "foot", "pie", "piede", ["قَدَم", "qadam"], ["رجل", "rjel"], ["脚", "jiǎo"], ["발", "bal"], "fot"],
    ["💪", "le bras", "arm", "brazo", "braccio", ["ذِرَاع", "dhirāʿ"], ["ذراع", "dra3"], ["胳膊", "gēbo"], ["팔", "pal"], "arm"]
  ]},
  { id: "vetements", titre: "Les vêtements", emo: "👕", niveau: 4, mots: [
    ["👕", "le tee-shirt", "T-shirt", "camiseta", "maglietta", ["قَمِيص", "qamīṣ"], ["تريكو", "tricot"], ["T恤", "T xù"], ["티셔츠", "tisyeocheu"], "t-shirt"],
    ["👖", "le pantalon", "trousers", "pantalón", "pantaloni", ["سِرْوَال", "sirwāl"], ["سروال", "serwal"], ["裤子", "kùzi"], ["바지", "baji"], "byxor"],
    ["👗", "la robe", "dress", "vestido", "vestito", ["فُسْتَان", "fustān"], ["روبة", "roba"], ["裙子", "qúnzi"], ["원피스", "wonpiseu"], "klänning"],
    ["👟", "les chaussures", "shoes", "zapatos", "scarpe", ["حِذَاء", "ḥidhāʾ"], ["صبّاط", "sebbat"], ["鞋子", "xiézi"], ["신발", "sinbal"], "skor"],
    ["🧢", "la casquette", "cap", "gorra", "cappellino", ["قُبَّعَة", "qubbaʿa"], ["كاسكيط", "casquette"], ["帽子", "màozi"], ["모자", "moja"], "keps"],
    ["🧥", "le manteau", "coat", "abrigo", "cappotto", ["مِعْطَف", "miʿṭaf"], ["مونطو", "manteau"], ["外套", "wàitào"], ["코트", "koteu"], "jacka"],
    ["🧣", "l'écharpe", "scarf", "bufanda", "sciarpa", ["وِشَاح", "wishāḥ"], ["شارب", "charpe"], ["围巾", "wéijīn"], ["목도리", "mokdori"], "halsduk"],
    ["🧦", "les chaussettes", "socks", "calcetines", "calzini", ["جَوَارِب", "jawārib"], ["تقاشر", "tqacher"], ["袜子", "wàzi"], ["양말", "yangmal"], "strumpor"]
  ]},
  { id: "maison", titre: "La maison", emo: "🏠", niveau: 4, mots: [
    ["🏠", "la maison", "house", "casa", "casa", ["بَيْت", "bayt"], ["دار", "dar"], ["房子", "fángzi"], ["집", "jip"], "hus"],
    ["🛏️", "le lit", "bed", "cama", "letto", ["سَرِير", "sarīr"], ["فراش", "frach"], ["床", "chuáng"], ["침대", "chimdae"], "säng"],
    ["🍳", "la cuisine", "kitchen", "cocina", "cucina", ["مَطْبَخ", "maṭbakh"], ["كوجينة", "kouzina"], ["厨房", "chúfáng"], ["부엌", "bueok"], "kök"],
    ["🛁", "la salle de bain", "bathroom", "baño", "bagno", ["حَمَّام", "ḥammām"], ["الحمّام", "el hammam"], ["浴室", "yùshì"], ["욕실", "yoksil"], "badrum"],
    ["🚪", "la porte", "door", "puerta", "porta", ["بَاب", "bāb"], ["باب", "bab"], ["门", "mén"], ["문", "mun"], "dörr"],
    ["🪟", "la fenêtre", "window", "ventana", "finestra", ["نَافِذَة", "nāfidha"], ["طاقة", "taqa"], ["窗户", "chuānghu"], ["창문", "changmun"], "fönster"],
    ["🍽️", "la table", "table", "mesa", "tavolo", ["طَاوِلَة", "ṭāwila"], ["طابلة", "tabla"], ["桌子", "zhuōzi"], ["식탁", "siktak"], "bord"],
    ["🪑", "la chaise", "chair", "silla", "sedia", ["كُرْسِيّ", "kursī"], ["كرسي", "korsi"], ["椅子", "yǐzi"], ["의자", "uija"], "stol"]
  ]},
  { id: "meteo", titre: "La météo et les saisons", emo: "⛅", niveau: 4, mots: [
    ["🌧️", "la pluie", "rain", "lluvia", "pioggia", ["مَطَر", "maṭar"], ["المطر", "lmtar"], ["雨", "yǔ"], ["비", "bi"], "regn"],
    ["❄️", "la neige", "snow", "nieve", "neve", ["ثَلْج", "thalj"], ["ثلج", "telj"], ["雪", "xuě"], ["눈", "nun"], "snö"],
    ["🌬️", "le vent", "wind", "viento", "vento", ["رِيح", "rīḥ"], ["ريح", "rih"], ["风", "fēng"], ["바람", "baram"], "vind"],
    ["☁️", "le nuage", "cloud", "nube", "nuvola", ["سَحَابَة", "saḥāba"], ["سحاب", "shab"], ["云", "yún"], ["구름", "gureum"], "moln"],
    ["🌸", "le printemps", "spring", "primavera", "primavera", ["الرَّبِيع", "ar-rabīʿ"], ["الربيع", "rbi3"], ["春天", "chūntiān"], ["봄", "bom"], "vår"],
    ["🏖️", "l'été", "summer", "verano", "estate", ["الصَّيْف", "aṣ-ṣayf"], ["الصيف", "sif"], ["夏天", "xiàtiān"], ["여름", "yeoreum"], "sommar"],
    ["🍂", "l'automne", "autumn", "otoño", "autunno", ["الْخَرِيف", "al-kharīf"], ["الخريف", "lekhrif"], ["秋天", "qiūtiān"], ["가을", "gaeul"], "höst"],
    ["⛄", "l'hiver", "winter", "invierno", "inverno", ["الشِّتَاء", "ash-shitāʾ"], ["الشتا", "chta"], ["冬天", "dōngtiān"], ["겨울", "gyeoul"], "vinter"]
  ]},
  { id: "verbes", titre: "Les verbes d'action", emo: "🏃", niveau: 5, mots: [
    ["🍽️", "je mange", "I eat", "como", "mangio", ["آكُلُ", "ākulu"], ["ناكل", "nakel"], ["我吃", "wǒ chī"], ["먹어요", "meogeoyo"], "jag äter"],
    ["🥤", "je bois", "I drink", "bebo", "bevo", ["أَشْرَبُ", "ashrabu"], ["نشرب", "nechrob"], ["我喝", "wǒ hē"], ["마셔요", "masyeoyo"], "jag dricker"],
    ["😴", "je dors", "I sleep", "duermo", "dormo", ["أَنَامُ", "anāmu"], ["نرقد", "nerqod"], ["我睡觉", "wǒ shuìjiào"], ["자요", "jayo"], "jag sover"],
    ["⚽", "je joue", "I play", "juego", "gioco", ["أَلْعَبُ", "alʿabu"], ["نلعب", "nel3eb"], ["我玩", "wǒ wán"], ["놀아요", "norayo"], "jag leker"],
    ["📖", "je lis", "I read", "leo", "leggo", ["أَقْرَأُ", "aqraʾu"], ["نقرا", "neqra"], ["我看书", "wǒ kànshū"], ["읽어요", "ilgeoyo"], "jag läser"],
    ["✏️", "j'écris", "I write", "escribo", "scrivo", ["أَكْتُبُ", "aktubu"], ["نكتب", "nekteb"], ["我写字", "wǒ xiězì"], ["써요", "sseoyo"], "jag skriver"],
    ["🏃", "je cours", "I run", "corro", "corro", ["أَجْرِي", "ajrī"], ["نجري", "nejri"], ["我跑步", "wǒ pǎobù"], ["달려요", "dallyeoyo"], "jag springer"],
    ["🏊", "je nage", "I swim", "nado", "nuoto", ["أَسْبَحُ", "asbaḥu"], ["نعوم", "n3oum"], ["我游泳", "wǒ yóuyǒng"], ["수영해요", "suyeonghaeyo"], "jag simmar"]
  ]},
  { id: "ecoleobj", titre: "Les objets de l'école", emo: "🎒", niveau: 6, mots: [
    ["🎒", "le cartable", "schoolbag", "mochila", "zaino", ["حَقِيبَة", "ḥaqība"], ["كرطابل", "kartabl"], ["书包", "shūbāo"], ["책가방", "chaekgabang"], "skolväska"],
    ["✏️", "le crayon", "pencil", "lápiz", "matita", ["قَلَمُ رَصَاص", "qalamu raṣāṣ"], ["كرايون", "crayon"], ["铅笔", "qiānbǐ"], ["연필", "yeonpil"], "blyertspenna"],
    ["🖊️", "le stylo", "pen", "bolígrafo", "penna", ["قَلَم", "qalam"], ["ستيلو", "stylo"], ["钢笔", "gāngbǐ"], ["펜", "pen"], "penna"],
    ["📓", "le cahier", "notebook", "cuaderno", "quaderno", ["دَفْتَر", "daftar"], ["كاييي", "cahier"], ["本子", "běnzi"], ["공책", "gongchaek"], "skrivbok"],
    ["📕", "le livre", "book", "libro", "libro", ["كِتَاب", "kitāb"], ["كتاب", "ktab"], ["书", "shū"], ["책", "chaek"], "bok"],
    ["🧽", "la gomme", "rubber", "goma", "gomma", ["مِمْحَاة", "mimḥāt"], ["ڨومة", "gomme"], ["橡皮", "xiàngpí"], ["지우개", "jiugae"], "suddgummi"],
    ["📏", "la règle", "ruler", "regla", "righello", ["مِسْطَرَة", "misṭara"], ["ريڨلة", "règle"], ["尺子", "chǐzi"], ["자", "ja"], "linjal"],
    ["✂️", "les ciseaux", "scissors", "tijeras", "forbici", ["مِقَصّ", "miqaṣṣ"], ["مقص", "mqass"], ["剪刀", "jiǎndāo"], ["가위", "gawi"], "sax"]
  ]},
  { id: "sports", titre: "Les sports et les loisirs", emo: "⚽", niveau: 6, mots: [
    ["⚽", "le football", "football", "fútbol", "calcio", ["كُرَةُ الْقَدَم", "kuratu l-qadam"], ["الكورة", "el koura"], ["足球", "zúqiú"], ["축구", "chukgu"], "fotboll"],
    ["🏊", "la natation", "swimming", "natación", "nuoto", ["السِّبَاحَة", "as-sibāḥa"], ["العوم", "el 3oum"], ["游泳", "yóuyǒng"], ["수영", "suyeong"], "simning"],
    ["🚴", "le vélo", "cycling", "ciclismo", "ciclismo", ["رُكُوبُ الدَّرَّاجَة", "rukūbu d-darrāja"], ["البيسكليت", "el bisklit"], ["骑自行车", "qí zìxíngchē"], ["자전거 타기", "jajeongeo tagi"], "cykling"],
    ["🥋", "le taekwondo", "taekwondo", "taekwondo", "taekwondo", ["التَّايْكْوَانْدُو", "at-tāykwāndū"], ["التايكوندو", "taekwondo"], ["跆拳道", "táiquándào"], ["태권도", "taegwondo"], "taekwondo"],
    ["🎾", "le tennis", "tennis", "tenis", "tennis", ["التِّنِس", "at-tinis"], ["التنس", "tennis"], ["网球", "wǎngqiú"], ["테니스", "teniseu"], "tennis"],
    ["🏀", "le basket", "basketball", "baloncesto", "pallacanestro", ["كُرَةُ السَّلَّة", "kuratu s-salla"], ["الباسكيت", "basket"], ["篮球", "lánqiú"], ["농구", "nonggu"], "basket"],
    ["💃", "la danse", "dance", "baile", "danza", ["الرَّقْص", "ar-raqṣ"], ["الشطيح", "chtih"], ["跳舞", "tiàowǔ"], ["춤", "chum"], "dans"],
    ["🎵", "la musique", "music", "música", "musica", ["الْمُوسِيقَى", "al-mūsīqā"], ["الموسيقى", "el mousiqa"], ["音乐", "yīnyuè"], ["음악", "eumak"], "musik"]
  ]},
  { id: "nature", titre: "La nature", emo: "🌳", niveau: 6, mots: [
    ["🌳", "l'arbre", "tree", "árbol", "albero", ["شَجَرَة", "shajara"], ["شجرة", "chejra"], ["树", "shù"], ["나무", "namu"], "träd"],
    ["🌷", "la fleur", "flower", "flor", "fiore", ["زَهْرَة", "zahra"], ["نوّارة", "nouwara"], ["花", "huā"], ["꽃", "kkot"], "blomma"],
    ["🌊", "la mer", "sea", "mar", "mare", ["بَحْر", "baḥr"], ["البحر", "lbhar"], ["大海", "dàhǎi"], ["바다", "bada"], "hav"],
    ["⛰️", "la montagne", "mountain", "montaña", "montagna", ["جَبَل", "jabal"], ["جبل", "djbel"], ["山", "shān"], ["산", "san"], "berg"],
    ["🏞️", "la rivière", "river", "río", "fiume", ["نَهْر", "nahr"], ["واد", "oued"], ["河", "hé"], ["강", "gang"], "flod"],
    ["🌲", "la forêt", "forest", "bosque", "foresta", ["غَابَة", "ghāba"], ["غابة", "ghaba"], ["森林", "sēnlín"], ["숲", "sup"], "skog"],
    ["🏖️", "la plage", "beach", "playa", "spiaggia", ["شَاطِئ", "shāṭiʾ"], ["البلاج", "la plage"], ["海滩", "hǎitān"], ["해변", "haebyeon"], "strand"],
    ["🏝️", "l'île", "island", "isla", "isola", ["جَزِيرَة", "jazīra"], ["جزيرة", "jzira"], ["岛", "dǎo"], ["섬", "seom"], "ö"]
  ]}


];

/* Phrases : même ordre ; chinois avec les mots séparés par | */
window.PHRASES = [
  { id: "presenter", titre: "Je me présente", emo: "🙋", niveau: 3, ph: [
    ["👋", "Bonjour, comment ça va ?", "Hello, how are you?", "Hola, ¿cómo estás?", "Ciao, come stai?", ["مَرْحَبًا، كَيْفَ حَالُكَ؟", "Marḥaban, kayfa ḥāluk ?"], ["صباح الخير، واش راك؟", "Sbah el khir, wach rak ?"], ["你好|，|你|好|吗|？", "Nǐ hǎo, nǐ hǎo ma?"], ["안녕하세요, 잘 지내요?", "Annyeonghaseyo, jal jinaeyo ?"], "Hej, hur mår du?"],
    ["😀", "Très bien, merci !", "Very well, thank you!", "¡Muy bien, gracias!", "Molto bene, grazie!", ["بِخَيْرٍ، شُكْرًا!", "Bi-khayr, shukran !"], ["لاباس، الحمد لله!", "Labas, el hamdoulillah !"], ["很|好|，|谢谢|！", "Hěn hǎo, xièxie!"], ["네, 잘 지내요. 감사합니다!", "Ne, jal jinaeyo. Gamsahamnida !"], "Mycket bra, tack!"],
    ["❓", "Comment tu t'appelles ?", "What's your name?", "¿Cómo te llamas?", "Come ti chiami?", ["مَا اسْمُكَ؟", "Mā smuk ?"], ["واش اسمك؟", "Wach esmek ?"], ["你|叫|什么|名字|？", "Nǐ jiào shénme míngzi?"], ["이름이 뭐예요?", "Ireumi mwoyeyo ?"], "Vad heter du?"],
    ["🙋", "Je m'appelle Adam.", "My name is Adam.", "Me llamo Adam.", "Mi chiamo Adam.", ["اِسْمِي آدَم.", "Ismī Ādam."], ["اسمي آدم.", "Esmi Adam."], ["我|叫|亚当|。", "Wǒ jiào Yàdāng."], ["제 이름은 아담이에요.", "Je ireumeun Adamieyo."], "Jag heter Adam."],
    ["🎂", "J'ai huit ans.", "I am eight years old.", "Tengo ocho años.", "Ho otto anni.", ["عُمْرِي ثَمَانِي سَنَوَات.", "ʿUmrī thamānī sanawāt."], ["عندي ثمن سنين.", "3andi tmen snin."], ["我|八|岁|。", "Wǒ bā suì."], ["저는 여덟 살이에요.", "Jeoneun yeodeol sarieyo."], "Jag är åtta år."],
    ["🏙️", "J'habite à Marseille.", "I live in Marseille.", "Vivo en Marsella.", "Abito a Marsiglia.", ["أَسْكُنُ فِي مَرْسِيلْيَا.", "Askunu fī Marsīliyā."], ["نسكن في مرسيليا.", "Nesken f Marseille."], ["我|住|在|马赛|。", "Wǒ zhù zài Mǎsài."], ["저는 마르세유에 살아요.", "Jeoneun Mareuseyue sarayo."], "Jag bor i Marseille."],
    ["🏎️", "J'aime les voitures.", "I like cars.", "Me gustan los coches.", "Mi piacciono le macchine.", ["أُحِبُّ السَّيَّارَات.", "Uḥibbu s-sayyārāt."], ["نحب الطونوبيلات.", "Nhebb ettonobilat."], ["我|喜欢|汽车|。", "Wǒ xǐhuan qìchē."], ["저는 자동차를 좋아해요.", "Jeoneun jadongchareul joahaeyo."], "Jag gillar bilar."],
    ["🔭", "J'adore l'astronomie.", "I love astronomy.", "Me encanta la astronomía.", "Adoro l'astronomia.", ["أُحِبُّ عِلْمَ الْفَلَكِ كَثِيرًا.", "Uḥibbu ʿilma l-falaki kathīran."], ["نحب بزاف علم الفلك.", "Nhebb bezzaf 3ilm el falak."], ["我|很|喜欢|天文学|。", "Wǒ hěn xǐhuan tiānwénxué."], ["저는 천문학을 정말 좋아해요.", "Jeoneun cheonmunhageul jeongmal joahaeyo."], "Jag älskar astronomi."]
  ]},
  { id: "ecole", titre: "À l'école", emo: "🏫", niveau: 3, ph: [
    ["📐", "J'aime les maths.", "I like maths.", "Me gustan las matemáticas.", "Mi piace la matematica.", ["أُحِبُّ الرِّيَاضِيَّات.", "Uḥibbu r-riyāḍiyyāt."], ["نحب الماط.", "Nhebb el math."], ["我|喜欢|数学|。", "Wǒ xǐhuan shùxué."], ["저는 수학을 좋아해요.", "Jeoneun suhageul joahaeyo."], "Jag gillar matte."],
    ["🤔", "Je ne comprends pas.", "I don't understand.", "No entiendo.", "Non capisco.", ["لَا أَفْهَمُ.", "Lā afham."], ["ما فهمتش.", "Ma fhemtch."], ["我|不|明白|。", "Wǒ bù míngbai."], ["이해가 안 돼요.", "Ihaega an dwaeyo."], "Jag förstår inte."],
    ["🔁", "Tu peux répéter, s'il te plaît ?", "Can you repeat, please?", "¿Puedes repetir, por favor?", "Puoi ripetere, per favore?", ["أَعِدْ مِنْ فَضْلِكَ.", "Aʿid, min faḍlik."], ["عاودلي من فضلك.", "3awedli men fadlek."], ["请|再|说|一遍|。", "Qǐng zài shuō yí biàn."], ["다시 말해 주세요.", "Dasi malhae juseyo."], "Kan du upprepa, snälla?"],
    ["🌙", "Où est la Lune ?", "Where is the Moon?", "¿Dónde está la Luna?", "Dov'è la Luna?", ["أَيْنَ الْقَمَرُ؟", "Ayna l-qamar ?"], ["وين راه القمر؟", "Win rah el qmar ?"], ["月亮|在|哪里|？", "Yuèliang zài nǎlǐ?"], ["달이 어디에 있어요?", "Dari eodie isseoyo ?"], "Var är månen?"],
    ["☀️", "Il fait beau aujourd'hui.", "It's sunny today.", "Hoy hace sol.", "Oggi c'è il sole.", ["الْجَوُّ جَمِيلٌ الْيَوْمَ.", "Al-jawwu jamīlun l-yawm."], ["الجو شباب اليوم.", "El jaw chbab el youm."], ["今天|天气|很|好|。", "Jīntiān tiānqì hěn hǎo."], ["오늘 날씨가 좋아요.", "Oneul nalssiga joayo."], "Det är fint väder idag."],
    ["🎉", "Bravo !", "Well done!", "¡Muy bien!", "Bravo!", ["أَحْسَنْتَ!", "Aḥsanta !"], ["برافو!", "Bravo !"], ["太棒了|！", "Tài bàng le!"], ["잘했어요!", "Jalhaesseoyo !"], "Bra jobbat!"],
    ["🎂", "Joyeux anniversaire !", "Happy birthday!", "¡Feliz cumpleaños!", "Buon compleanno!", ["عِيدُ مِيلَادٍ سَعِيد!", "ʿĪdu mīlādin saʿīd !"], ["عيد ميلاد سعيد!", "3id milad sa3id !"], ["生日|快乐|！", "Shēngrì kuàilè!"], ["생일 축하해요!", "Saengil chukahaeyo !"], "Grattis på födelsedagen!"],
    ["👋", "À demain !", "See you tomorrow!", "¡Hasta mañana!", "A domani!", ["إِلَى اللِّقَاءِ غَدًا!", "Ilā l-liqāʾi ghadan !"], ["نتلاقاو غدوة!", "Ntlaqaw ghodwa !"], ["明天|见|！", "Míngtiān jiàn!"], ["내일 봐요!", "Naeil bwayo !"], "Vi ses imorgon!"]
  ]},
  { id: "journee", titre: "Ma journée", emo: "☀️", niveau: 5, ph: [
    ["⏰", "Je me lève à sept heures.", "I get up at seven o'clock.", "Me levanto a las siete.", "Mi alzo alle sette.", ["أَسْتَيْقِظُ فِي السَّاعَةِ السَّابِعَةِ.", "Astayqiẓu fī s-sāʿati s-sābiʿa."], ["نوض على السبعة.", "Nnoudh 3la sseb3a."], ["我|七点|起床|。", "Wǒ qī diǎn qǐchuáng."], ["저는 일곱 시에 일어나요.", "Jeoneun ilgop sie ireonayo."], "Jag går upp klockan sju."],
    ["🥐", "Je prends mon petit-déjeuner.", "I have breakfast.", "Desayuno.", "Faccio colazione.", ["أَتَنَاوَلُ الْفُطُورَ.", "Atanāwalu l-fuṭūr."], ["نفطر.", "Nfetter."], ["我|吃|早饭|。", "Wǒ chī zǎofàn."], ["아침을 먹어요.", "Achimeul meogeoyo."], "Jag äter frukost."],
    ["🚶", "Je vais à l'école à pied.", "I walk to school.", "Voy al colegio andando.", "Vado a scuola a piedi.", ["أَذْهَبُ إِلَى الْمَدْرَسَةِ مَشْيًا.", "Adhhabu ilā l-madrasati mashyan."], ["نروح للمدرسة على رجليا.", "Nrouh lel madrassa 3la rjliya."], ["我|走路|去|学校|。", "Wǒ zǒulù qù xuéxiào."], ["걸어서 학교에 가요.", "Georeoseo hakgyoe gayo."], "Jag går till skolan."],
    ["🍝", "À midi, je mange à la cantine.", "At lunchtime, I eat at the canteen.", "A mediodía, como en el comedor.", "A mezzogiorno mangio in mensa.", ["فِي الظُّهْرِ، آكُلُ فِي مَطْعَمِ الْمَدْرَسَةِ.", "Fī ẓ-ẓuhr, ākulu fī maṭʿami l-madrasa."], ["في نص النهار، ناكل في الكانتين.", "F nouss nhar, nakel f la cantine."], ["中午|我|在|食堂|吃饭|。", "Zhōngwǔ wǒ zài shítáng chīfàn."], ["점심에 급식실에서 먹어요.", "Jeomsime geupsiksireseo meogeoyo."], "Vid lunch äter jag i matsalen."],
    ["⚽", "Après l'école, je joue avec mes amis.", "After school, I play with my friends.", "Después del colegio, juego con mis amigos.", "Dopo la scuola gioco con i miei amici.", ["بَعْدَ الْمَدْرَسَةِ، أَلْعَبُ مَعَ أَصْدِقَائِي.", "Baʿda l-madrasa, alʿabu maʿa aṣdiqāʾī."], ["من بعد المدرسة، نلعب مع صحابي.", "Men ba3d el madrassa, nel3eb m3a s7abi."], ["放学|后|，|我|和|朋友|玩|。", "Fàngxué hòu, wǒ hé péngyou wán."], ["학교가 끝나면 친구들과 놀아요.", "Hakgyoga kkeunnamyeon chingudeulgwa norayo."], "Efter skolan leker jag med mina kompisar."],
    ["🔭", "Le soir, je regarde les étoiles.", "In the evening, I look at the stars.", "Por la noche, miro las estrellas.", "La sera guardo le stelle.", ["فِي الْمَسَاءِ، أَنْظُرُ إِلَى النُّجُومِ.", "Fī l-masāʾ, anẓuru ilā n-nujūm."], ["في العشية، نشوف النجوم.", "F l3chiya, nchouf ennjoum."], ["晚上|，|我|看|星星|。", "Wǎnshang, wǒ kàn xīngxing."], ["저녁에 별을 봐요.", "Jeonyeoge byeoreul bwayo."], "På kvällen tittar jag på stjärnorna."],
    ["🛏️", "Je me couche à neuf heures.", "I go to bed at nine o'clock.", "Me acuesto a las nueve.", "Vado a letto alle nove.", ["أَنَامُ فِي السَّاعَةِ التَّاسِعَةِ.", "Anāmu fī s-sāʿati t-tāsiʿa."], ["نرقد على التسعة.", "Nerqod 3la ttes3a."], ["我|九点|睡觉|。", "Wǒ jiǔ diǎn shuìjiào."], ["아홉 시에 자요.", "Ahop sie jayo."], "Jag lägger mig klockan nio."],
    ["🎉", "Demain, c'est samedi !", "Tomorrow is Saturday!", "¡Mañana es sábado!", "Domani è sabato!", ["غَدًا يَوْمُ السَّبْتِ!", "Ghadan yawmu s-sabt !"], ["غدوة السبت!", "Ghodwa essebt !"], ["明天|是|星期六|！", "Míngtiān shì xīngqīliù!"], ["내일은 토요일이에요!", "Naeireun toyoirieyo !"], "I morgon är det lördag!"]
  ]},
  { id: "marche", titre: "Au marché et au restaurant", emo: "🛒", niveau: 5, ph: [
    ["🍎", "Je voudrais une pomme, s'il vous plaît.", "I would like an apple, please.", "Quisiera una manzana, por favor.", "Vorrei una mela, per favore.", ["أُرِيدُ تُفَّاحَةً مِنْ فَضْلِكَ.", "Urīdu tuffāḥatan min faḍlik."], ["نحب تفاحة، الله يخليك.", "Nhebb teffaha, Allah ykhallik."], ["请|给|我|一个|苹果|。", "Qǐng gěi wǒ yí ge píngguǒ."], ["사과 하나 주세요.", "Sagwa hana juseyo."], "Jag vill ha ett äpple, tack."],
    ["💶", "Combien ça coûte ?", "How much is it?", "¿Cuánto cuesta?", "Quanto costa?", ["بِكَمْ هَذَا؟", "Bikam hādhā ?"], ["بشحال هذي؟", "Bechhal hadi ?"], ["这个|多少|钱|？", "Zhège duōshao qián?"], ["얼마예요?", "Eolmayeyo ?"], "Hur mycket kostar det?"],
    ["😋", "J'ai faim.", "I'm hungry.", "Tengo hambre.", "Ho fame.", ["أَنَا جَائِعٌ.", "Anā jāʾiʿ."], ["راني جيعان.", "Rani ji3an."], ["我|饿|了|。", "Wǒ è le."], ["배고파요.", "Baegopayo."], "Jag är hungrig."],
    ["🥤", "J'ai soif.", "I'm thirsty.", "Tengo sed.", "Ho sete.", ["أَنَا عَطْشَانُ.", "Anā ʿaṭshān."], ["راني عطشان.", "Rani 3atchan."], ["我|渴|了|。", "Wǒ kě le."], ["목말라요.", "Mongmallayo."], "Jag är törstig."],
    ["😍", "C'est délicieux !", "It's delicious!", "¡Está delicioso!", "È delizioso!", ["إِنَّهُ لَذِيذٌ!", "Innahu ladhīdh !"], ["بنين بزاف!", "Bnin bezzaf !"], ["很|好吃|！", "Hěn hǎochī!"], ["맛있어요!", "Masisseoyo !"], "Det är jättegott!"],
    ["🧾", "L'addition, s'il vous plaît.", "The bill, please.", "La cuenta, por favor.", "Il conto, per favore.", ["الْحِسَابُ مِنْ فَضْلِكَ.", "Al-ḥisābu min faḍlik."], ["الحساب، الله يخليك.", "El hsab, Allah ykhallik."], ["请|结账|。", "Qǐng jiézhàng."], ["계산해 주세요.", "Gyesanhae juseyo."], "Notan, tack."],
    ["🚻", "Où sont les toilettes ?", "Where are the toilets?", "¿Dónde está el baño?", "Dov'è il bagno?", ["أَيْنَ الْحَمَّامُ؟", "Ayna l-ḥammām ?"], ["وين راهم الطواليت؟", "Win rahom ettwalit ?"], ["洗手间|在|哪里|？", "Xǐshǒujiān zài nǎlǐ?"], ["화장실이 어디예요?", "Hwajangsiri eodiyeyo ?"], "Var är toaletten?"],
    ["👋", "Merci beaucoup, au revoir !", "Thank you very much, goodbye!", "¡Muchas gracias, adiós!", "Grazie mille, arrivederci!", ["شُكْرًا جَزِيلًا، مَعَ السَّلَامَةِ!", "Shukran jazīlan, maʿa s-salāma !"], ["صحيت بزاف، بسلامة!", "Sahhit bezzaf, bslama !"], ["非常|感谢|，|再见|！", "Fēicháng gǎnxiè, zàijiàn!"], ["정말 감사합니다, 안녕히 계세요!", "Jeongmal gamsahamnida, annyeonghi gyeseyo !"], "Tack så mycket, hej då!"]
  ]},
  { id: "loisirs", titre: "Mes loisirs", emo: "🎨", niveau: 7, ph: [
    ["🥋", "Je fais du taekwondo.", "I do taekwondo.", "Hago taekwondo.", "Faccio taekwondo.", ["أُمَارِسُ التَّايْكْوَانْدُو.", "Umārisu t-tāykwāndū."], ["ندير التايكوندو.", "Ndir taekwondo."], ["我|练|跆拳道|。", "Wǒ liàn táiquándào."], ["저는 태권도를 해요.", "Jeoneun taegwondoreul haeyo."], "Jag tränar taekwondo."],
    ["🎹", "J'apprends le piano.", "I'm learning the piano.", "Aprendo a tocar el piano.", "Imparo a suonare il pianoforte.", ["أَتَعَلَّمُ الْبِيَانُو.", "Ataʿallamu l-biyānū."], ["راني نتعلم البيانو.", "Rani nt3allem el piano."], ["我|在|学|钢琴|。", "Wǒ zài xué gāngqín."], ["저는 피아노를 배워요.", "Jeoneun pianoreul baewoyo."], "Jag lär mig spela piano."],
    ["📚", "J'aime lire des livres.", "I like reading books.", "Me gusta leer libros.", "Mi piace leggere i libri.", ["أُحِبُّ قِرَاءَةَ الْكُتُبِ.", "Uḥibbu qirāʾata l-kutub."], ["نحب نقرا الكتوب.", "Nhebb neqra lektoub."], ["我|喜欢|看书|。", "Wǒ xǐhuan kànshū."], ["저는 책 읽는 것을 좋아해요.", "Jeoneun chaek ingneun geoseul joahaeyo."], "Jag gillar att läsa böcker."],
    ["🎮", "Je joue aux jeux vidéo le week-end.", "I play video games at the weekend.", "Juego a los videojuegos el fin de semana.", "Gioco ai videogiochi nel fine settimana.", ["أَلْعَبُ أَلْعَابَ الْفِيدْيُو فِي نِهَايَةِ الْأُسْبُوعِ.", "Alʿabu alʿāba l-fīdyū fī nihāyati l-usbūʿ."], ["نلعب الجوايات في الويكاند.", "Nel3eb les jeux vidéo f le week-end."], ["我|周末|玩|电子游戏|。", "Wǒ zhōumò wán diànzǐ yóuxì."], ["저는 주말에 게임을 해요.", "Jeoneun jumare geimeul haeyo."], "Jag spelar tv-spel på helgen."],
    ["🏊", "J'aime nager dans la mer.", "I like swimming in the sea.", "Me gusta nadar en el mar.", "Mi piace nuotare nel mare.", ["أُحِبُّ السِّبَاحَةَ فِي الْبَحْرِ.", "Uḥibbu s-sibāḥata fī l-baḥr."], ["نحب نعوم في البحر.", "Nhebb n3oum f lbhar."], ["我|喜欢|在|海里|游泳|。", "Wǒ xǐhuan zài hǎilǐ yóuyǒng."], ["저는 바다에서 수영하는 것을 좋아해요.", "Jeoneun badaeseo suyeonghaneun geoseul joahaeyo."], "Jag gillar att simma i havet."],
    ["🏎️", "J'ai une Bugatti miniature.", "I have a model Bugatti.", "Tengo un Bugatti en miniatura.", "Ho una Bugatti in miniatura.", ["عِنْدِي سَيَّارَةُ بُوغَاتِي صَغِيرَةٌ.", "ʿIndī sayyāratu Būghātī ṣaghīra."], ["عندي بوڨاتي صغيرة.", "3andi Bugatti sghira."], ["我|有|一辆|布加迪|模型车|。", "Wǒ yǒu yí liàng Bùjiādí móxíngchē."], ["저는 부가티 모형 자동차가 있어요.", "Jeoneun bugati mohyeong jadongchaga isseoyo."], "Jag har en modellbil av Bugatti."],
    ["🔭", "Je regarde la Lune avec mon télescope.", "I look at the Moon with my telescope.", "Miro la Luna con mi telescopio.", "Guardo la Luna con il mio telescopio.", ["أَنْظُرُ إِلَى الْقَمَرِ بِمِنْظَارِي.", "Anẓuru ilā l-qamari bi-minẓārī."], ["نشوف القمر بالتيليسكوب تاعي.", "Nchouf el qmar bel télescope ta3i."], ["我|用|望远镜|看|月亮|。", "Wǒ yòng wàngyuǎnjìng kàn yuèliang."], ["저는 망원경으로 달을 봐요.", "Jeoneun mangwongyeongeuro dareul bwayo."], "Jag tittar på månen med mitt teleskop."],
    ["🌍", "J'aime apprendre les langues.", "I love learning languages.", "Me encanta aprender idiomas.", "Mi piace imparare le lingue.", ["أُحِبُّ تَعَلُّمَ اللُّغَاتِ.", "Uḥibbu taʿalluma l-lughāt."], ["نحب نتعلم اللغات.", "Nhebb nt3allem el loghat."], ["我|喜欢|学|外语|。", "Wǒ xǐhuan xué wàiyǔ."], ["저는 언어 배우는 것을 좋아해요.", "Jeoneun eoneo baeuneun geoseul joahaeyo."], "Jag älskar att lära mig språk."]
  ]},
  { id: "questions", titre: "Questions et réponses", emo: "❓", niveau: 7, ph: [
    ["🕒", "Quelle heure est-il ?", "What time is it?", "¿Qué hora es?", "Che ore sono?", ["كَمِ السَّاعَةُ؟", "Kami s-sāʿa ?"], ["شحال الساعة؟", "Chhal essa3a ?"], ["现在|几点|？", "Xiànzài jǐ diǎn?"], ["지금 몇 시예요?", "Jigeum myeot siyeyo ?"], "Vad är klockan?"],
    ["🕒", "Il est trois heures.", "It's three o'clock.", "Son las tres.", "Sono le tre.", ["السَّاعَةُ الثَّالِثَةُ.", "As-sāʿatu th-thālitha."], ["الساعة ثلاثة.", "Essa3a tlata."], ["现在|三点|。", "Xiànzài sān diǎn."], ["세 시예요.", "Se siyeyo."], "Klockan är tre."],
    ["🎂", "Quel âge as-tu ?", "How old are you?", "¿Cuántos años tienes?", "Quanti anni hai?", ["كَمْ عُمْرُكَ؟", "Kam ʿumruk ?"], ["شحال في عمرك؟", "Chhal f 3omrek ?"], ["你|几岁|？", "Nǐ jǐ suì?"], ["몇 살이에요?", "Myeot sarieyo ?"], "Hur gammal är du?"],
    ["🌍", "D'où viens-tu ?", "Where are you from?", "¿De dónde eres?", "Di dove sei?", ["مِنْ أَيْنَ أَنْتَ؟", "Min ayna anta ?"], ["منين نتا؟", "Mnin nta ?"], ["你|是|哪里|人|？", "Nǐ shì nǎlǐ rén?"], ["어디에서 왔어요?", "Eodieseo wasseoyo ?"], "Var kommer du ifrån?"],
    ["🇫🇷", "Je viens de France.", "I'm from France.", "Soy de Francia.", "Vengo dalla Francia.", ["أَنَا مِنْ فَرَنْسَا.", "Anā min Faransā."], ["أنا من فرانسا.", "Ana men França."], ["我|是|法国人|。", "Wǒ shì Fǎguórén."], ["저는 프랑스에서 왔어요.", "Jeoneun peurangseueseo wasseoyo."], "Jag kommer från Frankrike."],
    ["❤️", "Qu'est-ce que tu aimes ?", "What do you like?", "¿Qué te gusta?", "Che cosa ti piace?", ["مَاذَا تُحِبُّ؟", "Mādhā tuḥibb ?"], ["واش تحب؟", "Wach thebb ?"], ["你|喜欢|什么|？", "Nǐ xǐhuan shénme?"], ["뭘 좋아해요?", "Mwol joahaeyo ?"], "Vad gillar du?"],
    ["🌦️", "Quel temps fait-il ?", "What's the weather like?", "¿Qué tiempo hace?", "Che tempo fa?", ["كَيْفَ الطَّقْسُ؟", "Kayfa ṭ-ṭaqs ?"], ["كيفاش راه الجو؟", "Kifach rah el jaw ?"], ["天气|怎么样|？", "Tiānqì zěnmeyàng?"], ["날씨가 어때요?", "Nalssiga eottaeyo ?"], "Hur är vädret?"],
    ["🌧️", "Il pleut et il fait froid.", "It's raining and it's cold.", "Llueve y hace frío.", "Piove e fa freddo.", ["إِنَّهَا تُمْطِرُ وَالْجَوُّ بَارِدٌ.", "Innahā tumṭiru wa-l-jawwu bārid."], ["راهي تصب و راه البرد.", "Rahi tsob w rah el berd."], ["下雨|了|，|很|冷|。", "Xià yǔ le, hěn lěng."], ["비가 오고 추워요.", "Biga ogo chuwoyo."], "Det regnar och det är kallt."]
  ]},
  { id: "hier", titre: "Hier et demain", emo: "⏳", niveau: 8, ph: [
    ["🌳", "Hier, je suis allé au parc.", "Yesterday, I went to the park.", "Ayer fui al parque.", "Ieri sono andato al parco.", ["ذَهَبْتُ أَمْسِ إِلَى الْحَدِيقَةِ.", "Dhahabtu amsi ilā l-ḥadīqa."], ["البارح رحت للجنان.", "Lbareh rouht lel jnan."], ["昨天|我|去|了|公园|。", "Zuótiān wǒ qù le gōngyuán."], ["어제 공원에 갔어요.", "Eoje gongwone gasseoyo."], "Igår gick jag till parken."],
    ["🌕", "Hier soir, j'ai vu la pleine Lune.", "Last night, I saw the full Moon.", "Anoche vi la luna llena.", "Ieri sera ho visto la luna piena.", ["رَأَيْتُ الْبَدْرَ لَيْلَةَ أَمْسِ.", "Raʾaytu l-badra laylata ams."], ["البارح في الليل شفت القمر كامل.", "Lbareh f lil chouft el qmar kamel."], ["昨天|晚上|我|看到|了|满月|。", "Zuótiān wǎnshang wǒ kàndào le mǎnyuè."], ["어젯밤에 보름달을 봤어요.", "Eojetbame boreumdareul bwasseoyo."], "Igår kväll såg jag fullmånen."],
    ["🏖️", "Demain, nous irons à la plage.", "Tomorrow, we will go to the beach.", "Mañana iremos a la playa.", "Domani andremo in spiaggia.", ["غَدًا سَنَذْهَبُ إِلَى الشَّاطِئِ.", "Ghadan sa-nadhhabu ilā sh-shāṭiʾ."], ["غدوة نروحو للبحر.", "Ghodwa nrouhou lel bhar."], ["明天|我们|要|去|海滩|。", "Míngtiān wǒmen yào qù hǎitān."], ["내일 우리는 해변에 갈 거예요.", "Naeil urineun haebyeone gal geoyeyo."], "I morgon ska vi gå till stranden."],
    ["🎒", "L'année prochaine, je serai en CM1.", "Next year, I will be in Year 5.", "El año que viene estaré en cuarto de primaria.", "L'anno prossimo farò la quarta elementare.", ["فِي السَّنَةِ الْقَادِمَةِ سَأَكُونُ فِي السَّنَةِ الرَّابِعَةِ.", "Fī s-sanati l-qādimati sa-akūnu fī s-sanati r-rābiʿa."], ["العام الجاي نقرا في الرابعة.", "L3am ljay nqra f rab3a."], ["明年|我|上|四年级|。", "Míngnián wǒ shàng sì niánjí."], ["내년에 저는 4학년이 돼요.", "Naenyeone jeoneun sahangnyeoni dwaeyo."], "Nästa år går jag i fyran."],
    ["🔭", "Quand j'étais petit, j'avais un télescope.", "When I was little, I had a telescope.", "Cuando era pequeño, tenía un telescopio.", "Quando ero piccolo, avevo un telescopio.", ["عِنْدَمَا كُنْتُ صَغِيرًا، كَانَ عِنْدِي مِنْظَارٌ.", "ʿIndamā kuntu ṣaghīran, kāna ʿindī minẓār."], ["كي كنت صغير، كان عندي تيليسكوب.", "Ki kont sghir, kan 3andi télescope."], ["我|小时候|有|一个|望远镜|。", "Wǒ xiǎoshíhou yǒu yí ge wàngyuǎnjìng."], ["어렸을 때 망원경이 있었어요.", "Eoryeosseul ttae mangwongyeongi isseosseoyo."], "När jag var liten hade jag ett teleskop."],
    ["⚽", "Ce week-end, je vais jouer au football.", "This weekend, I'm going to play football.", "Este fin de semana voy a jugar al fútbol.", "Questo fine settimana giocherò a calcio.", ["فِي نِهَايَةِ هَذَا الْأُسْبُوعِ سَأَلْعَبُ كُرَةَ الْقَدَمِ.", "Fī nihāyati hādhā l-usbūʿi sa-alʿabu kurata l-qadam."], ["هاد الويكاند نلعب الكورة.", "Had le week-end nel3eb el koura."], ["这个|周末|我|要|踢|足球|。", "Zhège zhōumò wǒ yào tī zúqiú."], ["이번 주말에 축구를 할 거예요.", "Ibeon jumare chukgureul hal geoyeyo."], "I helgen ska jag spela fotboll."],
    ["🦖", "Il y a longtemps, les dinosaures vivaient sur la Terre.", "A long time ago, dinosaurs lived on Earth.", "Hace mucho tiempo, los dinosaurios vivían en la Tierra.", "Tanto tempo fa, i dinosauri vivevano sulla Terra.", ["مُنْذُ زَمَنٍ طَوِيلٍ، عَاشَتِ الدَّيْنَاصُورَاتُ عَلَى الْأَرْضِ.", "Mundhu zamanin ṭawīl, ʿāshati d-daynāṣūrātu ʿalā l-arḍ."], ["بكري بزاف، الدينوصورات كانو عايشين في الأرض.", "Bekri bezzaf, les dinosaures kanou 3aychin f lerd."], ["很久|以前|，|恐龙|生活|在|地球|上|。", "Hěn jiǔ yǐqián, kǒnglóng shēnghuó zài dìqiú shang."], ["아주 오래전에 공룡이 지구에 살았어요.", "Aju oraejeone gongnyongi jigue sarasseoyo."], "För länge sedan levde dinosaurier på jorden."],
    ["🌠", "Un jour, je verrai les étoiles de près.", "One day, I will see the stars up close.", "Algún día veré las estrellas de cerca.", "Un giorno vedrò le stelle da vicino.", ["يَوْمًا مَا سَأَرَى النُّجُومَ عَنْ قُرْبٍ.", "Yawman mā sa-arā n-nujūma ʿan qurb."], ["نهار من النهارات نشوف النجوم من قريب.", "Nhar men nharat nchouf ennjoum men qrib."], ["总有一天|我|会|近距离|看|星星|。", "Zǒng yǒu yì tiān wǒ huì jìn jùlí kàn xīngxing."], ["언젠가 별을 가까이에서 볼 거예요.", "Eonjenga byeoreul gakkaieseo bol geoyeyo."], "En dag ska jag se stjärnorna på nära håll."]
  ]},
  { id: "reve", titre: "Je voudrais…", emo: "🚀", niveau: 8, ph: [
    ["🚀", "Je voudrais voyager dans l'espace.", "I would like to travel in space.", "Me gustaría viajar al espacio.", "Vorrei viaggiare nello spazio.", ["أَوَدُّ أَنْ أُسَافِرَ إِلَى الْفَضَاءِ.", "Awaddu an usāfira ilā l-faḍāʾ."], ["نحب نسافر للفضاء.", "Nhebb nsafer lel fada."], ["我|想|去|太空|旅行|。", "Wǒ xiǎng qù tàikōng lǚxíng."], ["우주로 여행하고 싶어요.", "Ujuro yeohaenghago sipeoyo."], "Jag skulle vilja resa ut i rymden."],
    ["🏎️", "Je voudrais conduire une voiture de course.", "I would like to drive a racing car.", "Me gustaría conducir un coche de carreras.", "Vorrei guidare una macchina da corsa.", ["أَوَدُّ أَنْ أَقُودَ سَيَّارَةَ سِبَاقٍ.", "Awaddu an aqūda sayyārata sibāq."], ["نحب نسوق طونوبيل تاع الكورسة.", "Nhebb nsouq tonobil ta3 la course."], ["我|想|开|赛车|。", "Wǒ xiǎng kāi sàichē."], ["경주용 자동차를 운전하고 싶어요.", "Gyeongjuyong jadongchareul unjeonhago sipeoyo."], "Jag skulle vilja köra en racerbil."],
    ["🗺️", "Je voudrais visiter la Corée et la Chine.", "I would like to visit Korea and China.", "Me gustaría visitar Corea y China.", "Vorrei visitare la Corea e la Cina.", ["أَوَدُّ أَنْ أَزُورَ كُورِيَا وَالصِّينَ.", "Awaddu an azūra Kūriyā wa-ṣ-Ṣīn."], ["نحب نزور كوريا والصين.", "Nhebb nzour Korea w Sine."], ["我|想|去|韩国|和|中国|。", "Wǒ xiǎng qù Hánguó hé Zhōngguó."], ["한국과 중국에 가 보고 싶어요.", "Hangukgwa junggue ga bogo sipeoyo."], "Jag skulle vilja besöka Korea och Kina."],
    ["🗣️", "Je voudrais parler beaucoup de langues.", "I would like to speak lots of languages.", "Me gustaría hablar muchos idiomas.", "Vorrei parlare tante lingue.", ["أَوَدُّ أَنْ أَتَكَلَّمَ لُغَاتٍ كَثِيرَةً.", "Awaddu an atakallama lughātin kathīra."], ["نحب نهدر بزاف تاع اللغات.", "Nhebb nhder bezzaf ta3 el loghat."], ["我|想|说|很多|语言|。", "Wǒ xiǎng shuō hěn duō yǔyán."], ["여러 언어를 말하고 싶어요.", "Yeoreo eoneoreul malhago sipeoyo."], "Jag skulle vilja prata många språk."],
    ["🥋", "Je voudrais devenir ceinture noire.", "I would like to become a black belt.", "Me gustaría ser cinturón negro.", "Vorrei diventare cintura nera.", ["أَوَدُّ أَنْ أَحْصُلَ عَلَى الْحِزَامِ الْأَسْوَدِ.", "Awaddu an aḥṣula ʿalā l-ḥizāmi l-aswad."], ["نحب نولي سنتورة كحلة.", "Nhebb nwelli ceinture k7la."], ["我|想|成为|黑带|。", "Wǒ xiǎng chéngwéi hēidài."], ["검은 띠가 되고 싶어요.", "Geomeun ttiga doego sipeoyo."], "Jag skulle vilja få svart bälte."],
    ["🎹", "Je voudrais jouer du piano.", "I would like to play the piano.", "Me gustaría tocar el piano.", "Vorrei suonare il pianoforte.", ["أَوَدُّ أَنْ أَعْزِفَ عَلَى الْبِيَانُو.", "Awaddu an aʿzifa ʿalā l-biyānū."], ["نحب نلعب البيانو.", "Nhebb nel3eb el piano."], ["我|想|弹|钢琴|。", "Wǒ xiǎng tán gāngqín."], ["피아노를 치고 싶어요.", "Pianoreul chigo sipeoyo."], "Jag skulle vilja spela piano."],
    ["🌠", "Je voudrais voir une étoile filante.", "I would like to see a shooting star.", "Me gustaría ver una estrella fugaz.", "Vorrei vedere una stella cadente.", ["أَوَدُّ أَنْ أَرَى شِهَابًا.", "Awaddu an arā shihāban."], ["نحب نشوف نجمة طايحة.", "Nhebb nchouf nejma tay7a."], ["我|想|看|流星|。", "Wǒ xiǎng kàn liúxīng."], ["별똥별을 보고 싶어요.", "Byeolttongbyeoreul bogo sipeoyo."], "Jag skulle vilja se ett stjärnfall."],
    ["👋", "À bientôt !", "See you soon!", "¡Hasta pronto!", "A presto!", ["إِلَى اللِّقَاءِ قَرِيبًا!", "Ilā l-liqāʾi qarīban !"], ["نتلاقاو قريب!", "Ntlaqaw qrib !"], ["回头|见|！", "Huítóu jiàn!"], ["또 만나요!", "Tto mannayo!"], "Vi ses snart!"]
  ]}


];
