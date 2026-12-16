const BIOMES = [
  {
    "id": "plains",
    "fr": "Plaines",
    "en": "Plains",
    "cat": "Plaines",
    "desc": "Prairies ouvertes et villages.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Plains",
        "Open grasslands and villages."
      ],
      "ar": [
        "سهول",
        "مروج مفتوحة وقرى."
      ],
      "ru": [
        "Равнины",
        "Открытые луга и деревни."
      ],
      "it": [
        "Pianure",
        "Praterie aperte e villaggi."
      ],
      "es": [
        "Llanuras",
        "Praderas abiertas y aldeas."
      ],
      "fr": [
        "Plaines",
        "Prairies ouvertes et villages."
      ]
    }
  },
  {
    "id": "sunflower_plains",
    "fr": "Plaines de tournesols",
    "en": "Sunflower Plains",
    "cat": "Plaines",
    "desc": "Prairies couvertes de tournesols.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Sunflower Plains",
        "Grasslands covered in sunflowers."
      ],
      "ar": [
        "سهول عباد الشمس",
        "مروج مغطاة بعباد الشمس."
      ],
      "ru": [
        "Подсолнечные равнины",
        "Луга с подсолнухами."
      ],
      "it": [
        "Pianure di girasoli",
        "Praterie di girasoli."
      ],
      "es": [
        "Llanuras de girasoles",
        "Praderas cubiertas de girasoles."
      ],
      "fr": [
        "Plaines de tournesols",
        "Prairies couvertes de tournesols."
      ]
    }
  },
  {
    "id": "forest",
    "fr": "Forêt",
    "en": "Forest",
    "cat": "Forêts",
    "desc": "Chênes et bouleaux.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Forest",
        "Oaks and birches."
      ],
      "ar": [
        "غابة",
        "بلوط وبتولا."
      ],
      "ru": [
        "Лес",
        "Дубы и берёзы."
      ],
      "it": [
        "Foresta",
        "Querce e betulle."
      ],
      "es": [
        "Bosque",
        "Robles y abedules."
      ],
      "fr": [
        "Forêt",
        "Chênes et bouleaux."
      ]
    }
  },
  {
    "id": "flower_forest",
    "fr": "Forêt fleurie",
    "en": "Flower Forest",
    "cat": "Forêts",
    "desc": "Grande diversité de fleurs.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Flower Forest",
        "A wide variety of flowers."
      ],
      "ar": [
        "غابة الزهور",
        "تنوع كبير من الزهور."
      ],
      "ru": [
        "Цветочный лес",
        "Множество цветов."
      ],
      "it": [
        "Foresta fiorita",
        "Grande varietà di fiori."
      ],
      "es": [
        "Bosque de flores",
        "Gran variedad de flores."
      ],
      "fr": [
        "Forêt fleurie",
        "Grande diversité de fleurs."
      ]
    }
  },
  {
    "id": "birch_forest",
    "fr": "Forêt de bouleaux",
    "en": "Birch Forest",
    "cat": "Forêts",
    "desc": "Forêt claire de bouleaux.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Birch Forest",
        "Open birch woodland."
      ],
      "ar": [
        "غابة البتولا",
        "غابة بتولا مفتوحة."
      ],
      "ru": [
        "Берёзовый лес",
        "Светлый берёзовый лес."
      ],
      "it": [
        "Foresta di betulle",
        "Bosco luminoso di betulle."
      ],
      "es": [
        "Bosque de abedules",
        "Bosque claro de abedules."
      ],
      "fr": [
        "Forêt de bouleaux",
        "Forêt claire de bouleaux."
      ]
    }
  },
  {
    "id": "old_growth_birch_forest",
    "fr": "Forêt de grands bouleaux",
    "en": "Old Growth Birch Forest",
    "cat": "Forêts",
    "desc": "Bouleaux particulièrement hauts.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Old Growth Birch Forest",
        "Especially tall birches."
      ],
      "ar": [
        "غابة البتولا القديمة",
        "أشجار بتولا شاهقة."
      ],
      "ru": [
        "Старый берёзовый лес",
        "Особенно высокие берёзы."
      ],
      "it": [
        "Foresta di betulle secolari",
        "Betulle particolarmente alte."
      ],
      "es": [
        "Bosque de abedules antiguos",
        "Abedules especialmente altos."
      ],
      "fr": [
        "Forêt de grands bouleaux",
        "Bouleaux particulièrement hauts."
      ]
    }
  },
  {
    "id": "dark_forest",
    "fr": "Forêt sombre",
    "en": "Dark Forest",
    "cat": "Forêts",
    "desc": "Chênes noirs et champignons géants.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Dark Forest",
        "Dark oaks and giant mushrooms."
      ],
      "ar": [
        "الغابة المظلمة",
        "بلوط داكن وفطر عملاق."
      ],
      "ru": [
        "Тёмный лес",
        "Тёмные дубы и гигантские грибы."
      ],
      "it": [
        "Foresta oscura",
        "Querce scure e funghi giganti."
      ],
      "es": [
        "Bosque oscuro",
        "Robles oscuros y hongos gigantes."
      ],
      "fr": [
        "Forêt sombre",
        "Chênes noirs et champignons géants."
      ]
    }
  },
  {
    "id": "pale_garden",
    "fr": "Jardin pâle",
    "en": "Pale Garden",
    "cat": "Forêts",
    "desc": "Chênes pâles et grinceurs nocturnes.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Pale Garden",
        "Pale oaks and nocturnal creakings."
      ],
      "ar": [
        "الحديقة الشاحبة",
        "بلوط شاحب ومخلوقات صرير ليلية."
      ],
      "ru": [
        "Бледный сад",
        "Бледные дубы и ночные скрипуны."
      ],
      "it": [
        "Giardino pallido",
        "Querce pallide e scricchiolii notturni."
      ],
      "es": [
        "Jardín pálido",
        "Robles pálidos y crujidores nocturnos."
      ],
      "fr": [
        "Jardin pâle",
        "Chênes pâles et grinceurs nocturnes."
      ]
    }
  },
  {
    "id": "cherry_grove",
    "fr": "Bosquet de cerisiers",
    "en": "Cherry Grove",
    "cat": "Forêts",
    "desc": "Cerisiers roses et pétales.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Cherry Grove",
        "Pink cherry trees and petals."
      ],
      "ar": [
        "بستان الكرز",
        "أشجار كرز وردية وبتلات."
      ],
      "ru": [
        "Вишнёвая роща",
        "Розовые вишни и лепестки."
      ],
      "it": [
        "Boschetto di ciliegi",
        "Ciliegi rosa e petali."
      ],
      "es": [
        "Cerezal",
        "Cerezos rosas y pétalos."
      ],
      "fr": [
        "Bosquet de cerisiers",
        "Cerisiers roses et pétales."
      ]
    }
  },
  {
    "id": "taiga",
    "fr": "Taïga",
    "en": "Taiga",
    "cat": "Forêts",
    "desc": "Épicéas et fougères.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Taiga",
        "Spruces and ferns."
      ],
      "ar": [
        "تايغا",
        "تنوب وسرخس."
      ],
      "ru": [
        "Тайга",
        "Ели и папоротники."
      ],
      "it": [
        "Taiga",
        "Abeti e felci."
      ],
      "es": [
        "Taiga",
        "Abetos y helechos."
      ],
      "fr": [
        "Taïga",
        "Épicéas et fougères."
      ]
    }
  },
  {
    "id": "old_growth_pine_taiga",
    "fr": "Taïga de grands pins",
    "en": "Old Growth Pine Taiga",
    "cat": "Forêts",
    "desc": "Conifères géants et podzol.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Old Growth Pine Taiga",
        "Giant conifers and podzol."
      ],
      "ar": [
        "تايغا الصنوبر القديم",
        "صنوبريات عملاقة وتربة بودزول."
      ],
      "ru": [
        "Сосновая старовозрастная тайга",
        "Гигантские хвойные и подзол."
      ],
      "it": [
        "Taiga di pini secolari",
        "Conifere giganti e podzol."
      ],
      "es": [
        "Taiga de pinos antiguos",
        "Coníferas gigantes y podzol."
      ],
      "fr": [
        "Taïga de grands pins",
        "Conifères géants et podzol."
      ]
    }
  },
  {
    "id": "old_growth_spruce_taiga",
    "fr": "Taïga de grands épicéas",
    "en": "Old Growth Spruce Taiga",
    "cat": "Forêts",
    "desc": "Épicéas géants aux cimes denses.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Old Growth Spruce Taiga",
        "Giant spruces with dense crowns."
      ],
      "ar": [
        "تايغا التنوب القديم",
        "تنوب عملاق بتيجان كثيفة."
      ],
      "ru": [
        "Еловая старовозрастная тайга",
        "Гигантские ели с густыми кронами."
      ],
      "it": [
        "Taiga di abeti secolari",
        "Abeti giganti dalle chiome fitte."
      ],
      "es": [
        "Taiga de abetos antiguos",
        "Abetos gigantes de copas densas."
      ],
      "fr": [
        "Taïga de grands épicéas",
        "Épicéas géants aux cimes denses."
      ]
    }
  },
  {
    "id": "snowy_taiga",
    "fr": "Taïga enneigée",
    "en": "Snowy Taiga",
    "cat": "Biomes enneigés",
    "desc": "Conifères sous la neige.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Snowy Taiga",
        "Snow-covered conifers."
      ],
      "ar": [
        "تايغا ثلجية",
        "صنوبريات مغطاة بالثلج."
      ],
      "ru": [
        "Снежная тайга",
        "Хвойные деревья под снегом."
      ],
      "it": [
        "Taiga innevata",
        "Conifere sotto la neve."
      ],
      "es": [
        "Taiga nevada",
        "Coníferas bajo la nieve."
      ],
      "fr": [
        "Taïga enneigée",
        "Conifères sous la neige."
      ]
    }
  },
  {
    "id": "snowy_plains",
    "fr": "Plaines enneigées",
    "en": "Snowy Plains",
    "cat": "Biomes enneigés",
    "desc": "Étendues enneigées.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Snowy Plains",
        "Snow-covered expanses."
      ],
      "ar": [
        "سهول ثلجية",
        "مساحات مغطاة بالثلج."
      ],
      "ru": [
        "Снежные равнины",
        "Заснеженные просторы."
      ],
      "it": [
        "Pianure innevate",
        "Distese innevate."
      ],
      "es": [
        "Llanuras nevadas",
        "Extensiones nevadas."
      ],
      "fr": [
        "Plaines enneigées",
        "Étendues enneigées."
      ]
    }
  },
  {
    "id": "ice_spikes",
    "fr": "Pics de glace",
    "en": "Ice Spikes",
    "cat": "Biomes enneigés",
    "desc": "Colonnes de glace compactée.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Ice Spikes",
        "Columns of packed ice."
      ],
      "ar": [
        "قمم جليدية",
        "أعمدة من الجليد المضغوط."
      ],
      "ru": [
        "Ледяные пики",
        "Столбы плотного льда."
      ],
      "it": [
        "Spuntoni di ghiaccio",
        "Colonne di ghiaccio compatto."
      ],
      "es": [
        "Picos de hielo",
        "Columnas de hielo compacto."
      ],
      "fr": [
        "Pics de glace",
        "Colonnes de glace compactée."
      ]
    }
  },
  {
    "id": "desert",
    "fr": "Désert",
    "en": "Desert",
    "cat": "Déserts",
    "desc": "Sable, cactus et pyramides.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Desert",
        "Sand, cacti and pyramids."
      ],
      "ar": [
        "صحراء",
        "رمال وصبار وأهرامات."
      ],
      "ru": [
        "Пустыня",
        "Песок, кактусы и пирамиды."
      ],
      "it": [
        "Deserto",
        "Sabbia, cactus e piramidi."
      ],
      "es": [
        "Desierto",
        "Arena, cactus y pirámides."
      ],
      "fr": [
        "Désert",
        "Sable, cactus et pyramides."
      ]
    }
  },
  {
    "id": "savanna",
    "fr": "Savane",
    "en": "Savanna",
    "cat": "Plaines",
    "desc": "Acacias et herbes sèches.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Savanna",
        "Acacias and dry grass."
      ],
      "ar": [
        "سافانا",
        "أكاسيا وأعشاب جافة."
      ],
      "ru": [
        "Саванна",
        "Акации и сухая трава."
      ],
      "it": [
        "Savana",
        "Acacie ed erba secca."
      ],
      "es": [
        "Sabana",
        "Acacias y hierba seca."
      ],
      "fr": [
        "Savane",
        "Acacias et herbes sèches."
      ]
    }
  },
  {
    "id": "savanna_plateau",
    "fr": "Plateau de savane",
    "en": "Savanna Plateau",
    "cat": "Plaines",
    "desc": "Savane en altitude.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Savanna Plateau",
        "High-altitude savanna."
      ],
      "ar": [
        "هضبة السافانا",
        "سافانا مرتفعة."
      ],
      "ru": [
        "Плато саванны",
        "Высокогорная саванна."
      ],
      "it": [
        "Altopiano della savana",
        "Savana in quota."
      ],
      "es": [
        "Meseta de sabana",
        "Sabana elevada."
      ],
      "fr": [
        "Plateau de savane",
        "Savane en altitude."
      ]
    }
  },
  {
    "id": "windswept_savanna",
    "fr": "Savane balayée par les vents",
    "en": "Windswept Savanna",
    "cat": "Montagnes",
    "desc": "Relief accidenté et abrupt.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Windswept Savanna",
        "Rugged, steep terrain."
      ],
      "ar": [
        "سافانا تعصف بها الرياح",
        "تضاريس وعرة وشديدة الانحدار."
      ],
      "ru": [
        "Ветреная саванна",
        "Крутой пересечённый рельеф."
      ],
      "it": [
        "Savana ventosa",
        "Terreno accidentato e ripido."
      ],
      "es": [
        "Sabana azotada por el viento",
        "Terreno abrupto y escarpado."
      ],
      "fr": [
        "Savane balayée par les vents",
        "Relief accidenté et abrupt."
      ]
    }
  },
  {
    "id": "jungle",
    "fr": "Jungle",
    "en": "Jungle",
    "cat": "Forêts",
    "desc": "Arbres géants et lianes.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Jungle",
        "Giant trees and vines."
      ],
      "ar": [
        "أدغال",
        "أشجار عملاقة وكروم."
      ],
      "ru": [
        "Джунгли",
        "Гигантские деревья и лианы."
      ],
      "it": [
        "Giungla",
        "Alberi giganti e liane."
      ],
      "es": [
        "Jungla",
        "Árboles gigantes y lianas."
      ],
      "fr": [
        "Jungle",
        "Arbres géants et lianes."
      ]
    }
  },
  {
    "id": "sparse_jungle",
    "fr": "Jungle clairsemée",
    "en": "Sparse Jungle",
    "cat": "Forêts",
    "desc": "Jungle moins dense.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Sparse Jungle",
        "Less dense jungle."
      ],
      "ar": [
        "أدغال متناثرة",
        "أدغال أقل كثافة."
      ],
      "ru": [
        "Редкие джунгли",
        "Менее густые джунгли."
      ],
      "it": [
        "Giungla rada",
        "Giungla meno fitta."
      ],
      "es": [
        "Jungla dispersa",
        "Jungla menos densa."
      ],
      "fr": [
        "Jungle clairsemée",
        "Jungle moins dense."
      ]
    }
  },
  {
    "id": "bamboo_jungle",
    "fr": "Jungle de bambous",
    "en": "Bamboo Jungle",
    "cat": "Forêts",
    "desc": "Bambous et pandas.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Bamboo Jungle",
        "Bamboo and pandas."
      ],
      "ar": [
        "أدغال الخيزران",
        "خيزران وباندا."
      ],
      "ru": [
        "Бамбуковые джунгли",
        "Бамбук и панды."
      ],
      "it": [
        "Giungla di bambù",
        "Bambù e panda."
      ],
      "es": [
        "Jungla de bambú",
        "Bambú y pandas."
      ],
      "fr": [
        "Jungle de bambous",
        "Bambous et pandas."
      ]
    }
  },
  {
    "id": "swamp",
    "fr": "Marais",
    "en": "Swamp",
    "cat": "Autres",
    "desc": "Eaux peu profondes et nénuphars.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Swamp",
        "Shallow water and lily pads."
      ],
      "ar": [
        "مستنقع",
        "مياه ضحلة وزنابق الماء."
      ],
      "ru": [
        "Болото",
        "Мелководье и кувшинки."
      ],
      "it": [
        "Palude",
        "Acque basse e ninfee."
      ],
      "es": [
        "Pantano",
        "Aguas poco profundas y nenúfares."
      ],
      "fr": [
        "Marais",
        "Eaux peu profondes et nénuphars."
      ]
    }
  },
  {
    "id": "mangrove_swamp",
    "fr": "Mangrove",
    "en": "Mangrove Swamp",
    "cat": "Forêts",
    "desc": "Palétuviers et boue.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Mangrove Swamp",
        "Mangroves and mud."
      ],
      "ar": [
        "مستنقع المانغروف",
        "أشجار مانغروف وطين."
      ],
      "ru": [
        "Мангровое болото",
        "Мангры и грязь."
      ],
      "it": [
        "Palude di mangrovie",
        "Mangrovie e fango."
      ],
      "es": [
        "Pantano de manglares",
        "Manglares y barro."
      ],
      "fr": [
        "Mangrove",
        "Palétuviers et boue."
      ]
    }
  },
  {
    "id": "badlands",
    "fr": "Badlands",
    "en": "Badlands",
    "cat": "Déserts",
    "desc": "Terracotta et sable rouge.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Badlands",
        "Terracotta and red sand."
      ],
      "ar": [
        "الأراضي الوعرة",
        "تراكوتا ورمال حمراء."
      ],
      "ru": [
        "Пустошь",
        "Терракота и красный песок."
      ],
      "it": [
        "Calanchi",
        "Terracotta e sabbia rossa."
      ],
      "es": [
        "Tierras baldías",
        "Terracota y arena roja."
      ],
      "fr": [
        "Badlands",
        "Terracotta et sable rouge."
      ]
    }
  },
  {
    "id": "wooded_badlands",
    "fr": "Badlands boisées",
    "en": "Wooded Badlands",
    "cat": "Déserts",
    "desc": "Plateaux de terracotta boisés.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Wooded Badlands",
        "Wooded terracotta plateaus."
      ],
      "ar": [
        "الأراضي الوعرة المشجرة",
        "هضاب تراكوتا مشجرة."
      ],
      "ru": [
        "Лесистая пустошь",
        "Лесистые плато из терракоты."
      ],
      "it": [
        "Calanchi boscosi",
        "Altopiani boscosi di terracotta."
      ],
      "es": [
        "Tierras baldías boscosas",
        "Mesetas boscosas de terracota."
      ],
      "fr": [
        "Badlands boisées",
        "Plateaux de terracotta boisés."
      ]
    }
  },
  {
    "id": "eroded_badlands",
    "fr": "Badlands érodées",
    "en": "Eroded Badlands",
    "cat": "Déserts",
    "desc": "Aiguilles de terracotta.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Eroded Badlands",
        "Terracotta spires."
      ],
      "ar": [
        "الأراضي الوعرة المتآكلة",
        "أبراج من التراكوتا."
      ],
      "ru": [
        "Выветренная пустошь",
        "Шпили из терракоты."
      ],
      "it": [
        "Calanchi erosi",
        "Guglie di terracotta."
      ],
      "es": [
        "Tierras baldías erosionadas",
        "Agujas de terracota."
      ],
      "fr": [
        "Badlands érodées",
        "Aiguilles de terracotta."
      ]
    }
  },
  {
    "id": "meadow",
    "fr": "Prairie",
    "en": "Meadow",
    "cat": "Montagnes",
    "desc": "Prairies fleuries en altitude.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Meadow",
        "High-altitude flowering meadows."
      ],
      "ar": [
        "مرج",
        "مروج مزهرة مرتفعة."
      ],
      "ru": [
        "Луг",
        "Высокогорные цветущие луга."
      ],
      "it": [
        "Prato",
        "Prati fioriti in quota."
      ],
      "es": [
        "Pradera",
        "Praderas floridas de montaña."
      ],
      "fr": [
        "Prairie",
        "Prairies fleuries en altitude."
      ]
    }
  },
  {
    "id": "grove",
    "fr": "Bosquet",
    "en": "Grove",
    "cat": "Montagnes",
    "desc": "Épicéas et neige poudreuse.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Grove",
        "Spruces and powder snow."
      ],
      "ar": [
        "بستان",
        "تنوب وثلج مسحوق."
      ],
      "ru": [
        "Роща",
        "Ели и рыхлый снег."
      ],
      "it": [
        "Boschetto",
        "Abeti e neve farinosa."
      ],
      "es": [
        "Arboleda",
        "Abetos y nieve en polvo."
      ],
      "fr": [
        "Bosquet",
        "Épicéas et neige poudreuse."
      ]
    }
  },
  {
    "id": "snowy_slopes",
    "fr": "Pentes enneigées",
    "en": "Snowy Slopes",
    "cat": "Montagnes",
    "desc": "Versants couverts de neige.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Snowy Slopes",
        "Snow-covered slopes."
      ],
      "ar": [
        "منحدرات ثلجية",
        "منحدرات مغطاة بالثلج."
      ],
      "ru": [
        "Снежные склоны",
        "Заснеженные склоны."
      ],
      "it": [
        "Pendii innevati",
        "Pendii coperti di neve."
      ],
      "es": [
        "Laderas nevadas",
        "Laderas cubiertas de nieve."
      ],
      "fr": [
        "Pentes enneigées",
        "Versants couverts de neige."
      ]
    }
  },
  {
    "id": "frozen_peaks",
    "fr": "Pics gelés",
    "en": "Frozen Peaks",
    "cat": "Montagnes",
    "desc": "Sommets de glace et neige.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Frozen Peaks",
        "Ice and snow summits."
      ],
      "ar": [
        "قمم متجمدة",
        "قمم من الجليد والثلج."
      ],
      "ru": [
        "Замёрзшие вершины",
        "Вершины из льда и снега."
      ],
      "it": [
        "Vette ghiacciate",
        "Cime di ghiaccio e neve."
      ],
      "es": [
        "Picos helados",
        "Cumbres de hielo y nieve."
      ],
      "fr": [
        "Pics gelés",
        "Sommets de glace et neige."
      ]
    }
  },
  {
    "id": "jagged_peaks",
    "fr": "Pics acérés",
    "en": "Jagged Peaks",
    "cat": "Montagnes",
    "desc": "Sommets rocheux enneigés.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Jagged Peaks",
        "Snowy rocky summits."
      ],
      "ar": [
        "قمم مسننة",
        "قمم صخرية ثلجية."
      ],
      "ru": [
        "Зубчатые вершины",
        "Заснеженные скалистые вершины."
      ],
      "it": [
        "Vette frastagliate",
        "Cime rocciose innevate."
      ],
      "es": [
        "Picos escarpados",
        "Cumbres rocosas nevadas."
      ],
      "fr": [
        "Pics acérés",
        "Sommets rocheux enneigés."
      ]
    }
  },
  {
    "id": "stony_peaks",
    "fr": "Pics rocheux",
    "en": "Stony Peaks",
    "cat": "Montagnes",
    "desc": "Sommets de pierre et calcite.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Stony Peaks",
        "Stone and calcite summits."
      ],
      "ar": [
        "قمم حجرية",
        "قمم من الحجر والكالسيت."
      ],
      "ru": [
        "Каменистые вершины",
        "Вершины из камня и кальцита."
      ],
      "it": [
        "Vette rocciose",
        "Cime di pietra e calcite."
      ],
      "es": [
        "Picos pedregosos",
        "Cumbres de piedra y calcita."
      ],
      "fr": [
        "Pics rocheux",
        "Sommets de pierre et calcite."
      ]
    }
  },
  {
    "id": "windswept_hills",
    "fr": "Collines balayées par les vents",
    "en": "Windswept Hills",
    "cat": "Montagnes",
    "desc": "Collines escarpées.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Windswept Hills",
        "Steep hills."
      ],
      "ar": [
        "تلال تعصف بها الرياح",
        "تلال شديدة الانحدار."
      ],
      "ru": [
        "Ветреные холмы",
        "Крутые холмы."
      ],
      "it": [
        "Colline ventose",
        "Colline scoscese."
      ],
      "es": [
        "Colinas ventosas",
        "Colinas escarpadas."
      ],
      "fr": [
        "Collines balayées par les vents",
        "Collines escarpées."
      ]
    }
  },
  {
    "id": "windswept_forest",
    "fr": "Forêt balayée par les vents",
    "en": "Windswept Forest",
    "cat": "Montagnes",
    "desc": "Relief élevé et boisé.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Windswept Forest",
        "High wooded terrain."
      ],
      "ar": [
        "غابة تعصف بها الرياح",
        "تضاريس مرتفعة مشجرة."
      ],
      "ru": [
        "Ветреный лес",
        "Высокая лесистая местность."
      ],
      "it": [
        "Foresta ventosa",
        "Terreno elevato e boscoso."
      ],
      "es": [
        "Bosque ventoso",
        "Terreno elevado y boscoso."
      ],
      "fr": [
        "Forêt balayée par les vents",
        "Relief élevé et boisé."
      ]
    }
  },
  {
    "id": "windswept_gravelly_hills",
    "fr": "Collines graveleuses",
    "en": "Windswept Gravelly Hills",
    "cat": "Montagnes",
    "desc": "Versants riches en gravier.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Windswept Gravelly Hills",
        "Gravel-rich slopes."
      ],
      "ar": [
        "تلال حصوية عاصفة",
        "منحدرات غنية بالحصى."
      ],
      "ru": [
        "Ветреные гравийные холмы",
        "Склоны с обилием гравия."
      ],
      "it": [
        "Colline ghiaiose ventose",
        "Pendii ricchi di ghiaia."
      ],
      "es": [
        "Colinas de grava ventosas",
        "Laderas ricas en grava."
      ],
      "fr": [
        "Collines graveleuses",
        "Versants riches en gravier."
      ]
    }
  },
  {
    "id": "river",
    "fr": "Rivière",
    "en": "River",
    "cat": "Autres",
    "desc": "Cours d’eau traversant les terres.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "River",
        "Waterways crossing the land."
      ],
      "ar": [
        "نهر",
        "مجاري مياه تعبر اليابسة."
      ],
      "ru": [
        "Река",
        "Водные потоки через сушу."
      ],
      "it": [
        "Fiume",
        "Corsi d’acqua sulla terraferma."
      ],
      "es": [
        "Río",
        "Cursos de agua que cruzan la tierra."
      ],
      "fr": [
        "Rivière",
        "Cours d’eau traversant les terres."
      ]
    }
  },
  {
    "id": "frozen_river",
    "fr": "Rivière gelée",
    "en": "Frozen River",
    "cat": "Biomes enneigés",
    "desc": "Cours d’eau gelé.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Frozen River",
        "Frozen waterway."
      ],
      "ar": [
        "نهر متجمد",
        "مجرى مياه متجمد."
      ],
      "ru": [
        "Замёрзшая река",
        "Замёрзший водный поток."
      ],
      "it": [
        "Fiume ghiacciato",
        "Corso d’acqua ghiacciato."
      ],
      "es": [
        "Río helado",
        "Curso de agua congelado."
      ],
      "fr": [
        "Rivière gelée",
        "Cours d’eau gelé."
      ]
    }
  },
  {
    "id": "beach",
    "fr": "Plage",
    "en": "Beach",
    "cat": "Autres",
    "desc": "Rivage sablonneux.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Beach",
        "Sandy shoreline."
      ],
      "ar": [
        "شاطئ",
        "ساحل رملي."
      ],
      "ru": [
        "Пляж",
        "Песчаный берег."
      ],
      "it": [
        "Spiaggia",
        "Riva sabbiosa."
      ],
      "es": [
        "Playa",
        "Orilla arenosa."
      ],
      "fr": [
        "Plage",
        "Rivage sablonneux."
      ]
    }
  },
  {
    "id": "snowy_beach",
    "fr": "Plage enneigée",
    "en": "Snowy Beach",
    "cat": "Biomes enneigés",
    "desc": "Rivage froid et enneigé.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Snowy Beach",
        "Cold snowy shoreline."
      ],
      "ar": [
        "شاطئ ثلجي",
        "ساحل بارد ومثلج."
      ],
      "ru": [
        "Снежный пляж",
        "Холодный снежный берег."
      ],
      "it": [
        "Spiaggia innevata",
        "Riva fredda e innevata."
      ],
      "es": [
        "Playa nevada",
        "Orilla fría y nevada."
      ],
      "fr": [
        "Plage enneigée",
        "Rivage froid et enneigé."
      ]
    }
  },
  {
    "id": "stony_shore",
    "fr": "Rivage rocheux",
    "en": "Stony Shore",
    "cat": "Autres",
    "desc": "Côte de pierre.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Stony Shore",
        "Stone coastline."
      ],
      "ar": [
        "ساحل حجري",
        "ساحل من الحجر."
      ],
      "ru": [
        "Каменистый берег",
        "Каменное побережье."
      ],
      "it": [
        "Riva rocciosa",
        "Costa di pietra."
      ],
      "es": [
        "Costa rocosa",
        "Costa de piedra."
      ],
      "fr": [
        "Rivage rocheux",
        "Côte de pierre."
      ]
    }
  },
  {
    "id": "ocean",
    "fr": "Océan",
    "en": "Ocean",
    "cat": "Océans",
    "desc": "Étendues marines tempérées.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Ocean",
        "Temperate marine expanses."
      ],
      "ar": [
        "محيط",
        "مساحات بحرية معتدلة."
      ],
      "ru": [
        "Океан",
        "Умеренные морские просторы."
      ],
      "it": [
        "Oceano",
        "Distese marine temperate."
      ],
      "es": [
        "Océano",
        "Extensiones marinas templadas."
      ],
      "fr": [
        "Océan",
        "Étendues marines tempérées."
      ]
    }
  },
  {
    "id": "deep_ocean",
    "fr": "Océan profond",
    "en": "Deep Ocean",
    "cat": "Océans",
    "desc": "Fonds marins profonds.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Deep Ocean",
        "Deep seabeds."
      ],
      "ar": [
        "محيط عميق",
        "قيعان بحرية عميقة."
      ],
      "ru": [
        "Глубокий океан",
        "Глубокое морское дно."
      ],
      "it": [
        "Oceano profondo",
        "Fondali marini profondi."
      ],
      "es": [
        "Océano profundo",
        "Fondos marinos profundos."
      ],
      "fr": [
        "Océan profond",
        "Fonds marins profonds."
      ]
    }
  },
  {
    "id": "warm_ocean",
    "fr": "Océan chaud",
    "en": "Warm Ocean",
    "cat": "Océans",
    "desc": "Récifs coralliens tropicaux.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Warm Ocean",
        "Tropical coral reefs."
      ],
      "ar": [
        "محيط دافئ",
        "شعاب مرجانية استوائية."
      ],
      "ru": [
        "Тёплый океан",
        "Тропические коралловые рифы."
      ],
      "it": [
        "Oceano caldo",
        "Barriere coralline tropicali."
      ],
      "es": [
        "Océano cálido",
        "Arrecifes de coral tropicales."
      ],
      "fr": [
        "Océan chaud",
        "Récifs coralliens tropicaux."
      ]
    }
  },
  {
    "id": "lukewarm_ocean",
    "fr": "Océan tiède",
    "en": "Lukewarm Ocean",
    "cat": "Océans",
    "desc": "Eaux tièdes et poissons.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Lukewarm Ocean",
        "Lukewarm waters and fish."
      ],
      "ar": [
        "محيط فاتر",
        "مياه فاترة وأسماك."
      ],
      "ru": [
        "Умеренно тёплый океан",
        "Умеренно тёплые воды и рыбы."
      ],
      "it": [
        "Oceano tiepido",
        "Acque tiepide e pesci."
      ],
      "es": [
        "Océano templado",
        "Aguas templadas y peces."
      ],
      "fr": [
        "Océan tiède",
        "Eaux tièdes et poissons."
      ]
    }
  },
  {
    "id": "deep_lukewarm_ocean",
    "fr": "Océan tiède profond",
    "en": "Deep Lukewarm Ocean",
    "cat": "Océans",
    "desc": "Variante profonde des eaux tièdes.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Deep Lukewarm Ocean",
        "Deep variant of lukewarm waters."
      ],
      "ar": [
        "محيط فاتر عميق",
        "نسخة عميقة من المياه الفاترة."
      ],
      "ru": [
        "Глубокий умеренно тёплый океан",
        "Глубокий вариант тёплых вод."
      ],
      "it": [
        "Oceano tiepido profondo",
        "Variante profonda delle acque tiepide."
      ],
      "es": [
        "Océano templado profundo",
        "Variante profunda de aguas templadas."
      ],
      "fr": [
        "Océan tiède profond",
        "Variante profonde des eaux tièdes."
      ]
    }
  },
  {
    "id": "cold_ocean",
    "fr": "Océan froid",
    "en": "Cold Ocean",
    "cat": "Océans",
    "desc": "Eaux froides et algues.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Cold Ocean",
        "Cold waters and kelp."
      ],
      "ar": [
        "محيط بارد",
        "مياه باردة وطحالب."
      ],
      "ru": [
        "Холодный океан",
        "Холодные воды и водоросли."
      ],
      "it": [
        "Oceano freddo",
        "Acque fredde e alghe."
      ],
      "es": [
        "Océano frío",
        "Aguas frías y algas."
      ],
      "fr": [
        "Océan froid",
        "Eaux froides et algues."
      ]
    }
  },
  {
    "id": "deep_cold_ocean",
    "fr": "Océan froid profond",
    "en": "Deep Cold Ocean",
    "cat": "Océans",
    "desc": "Variante profonde des eaux froides.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Deep Cold Ocean",
        "Deep variant of cold waters."
      ],
      "ar": [
        "محيط بارد عميق",
        "نسخة عميقة من المياه الباردة."
      ],
      "ru": [
        "Глубокий холодный океан",
        "Глубокий вариант холодных вод."
      ],
      "it": [
        "Oceano freddo profondo",
        "Variante profonda delle acque fredde."
      ],
      "es": [
        "Océano frío profundo",
        "Variante profunda de aguas frías."
      ],
      "fr": [
        "Océan froid profond",
        "Variante profonde des eaux froides."
      ]
    }
  },
  {
    "id": "frozen_ocean",
    "fr": "Océan gelé",
    "en": "Frozen Ocean",
    "cat": "Océans",
    "desc": "Icebergs et glace.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Frozen Ocean",
        "Icebergs and ice."
      ],
      "ar": [
        "محيط متجمد",
        "جبال جليدية وجليد."
      ],
      "ru": [
        "Замёрзший океан",
        "Айсберги и лёд."
      ],
      "it": [
        "Oceano ghiacciato",
        "Iceberg e ghiaccio."
      ],
      "es": [
        "Océano helado",
        "Icebergs y hielo."
      ],
      "fr": [
        "Océan gelé",
        "Icebergs et glace."
      ]
    }
  },
  {
    "id": "deep_frozen_ocean",
    "fr": "Océan gelé profond",
    "en": "Deep Frozen Ocean",
    "cat": "Océans",
    "desc": "Eaux profondes et icebergs.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Deep Frozen Ocean",
        "Deep waters and icebergs."
      ],
      "ar": [
        "محيط متجمد عميق",
        "مياه عميقة وجبال جليدية."
      ],
      "ru": [
        "Глубокий замёрзший океан",
        "Глубокие воды и айсберги."
      ],
      "it": [
        "Oceano ghiacciato profondo",
        "Acque profonde e iceberg."
      ],
      "es": [
        "Océano helado profundo",
        "Aguas profundas e icebergs."
      ],
      "fr": [
        "Océan gelé profond",
        "Eaux profondes et icebergs."
      ]
    }
  },
  {
    "id": "mushroom_fields",
    "fr": "Champs de champignons",
    "en": "Mushroom Fields",
    "cat": "Autres",
    "desc": "Mycélium et champimeuhs.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Mushroom Fields",
        "Mycelium and mooshrooms."
      ],
      "ar": [
        "حقول الفطر",
        "غزل فطري وأبقار الفطر."
      ],
      "ru": [
        "Грибные поля",
        "Мицелий и грибные коровы."
      ],
      "it": [
        "Campi di funghi",
        "Micelio e mucche fungo."
      ],
      "es": [
        "Campos de hongos",
        "Micelio y vacasetas."
      ],
      "fr": [
        "Champs de champignons",
        "Mycélium et champimeuhs."
      ]
    }
  },
  {
    "id": "dripstone_caves",
    "fr": "Cavernes de spéléothèmes",
    "en": "Dripstone Caves",
    "cat": "Grottes",
    "desc": "Stalactites et stalagmites.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Dripstone Caves",
        "Stalactites and stalagmites."
      ],
      "ar": [
        "كهوف التقطير",
        "هوابط وصواعد."
      ],
      "ru": [
        "Карстовые пещеры",
        "Сталактиты и сталагмиты."
      ],
      "it": [
        "Grotte di speleotemi",
        "Stalattiti e stalagmiti."
      ],
      "es": [
        "Cuevas de espeleotemas",
        "Estalactitas y estalagmitas."
      ],
      "fr": [
        "Cavernes de spéléothèmes",
        "Stalactites et stalagmites."
      ]
    }
  },
  {
    "id": "lush_caves",
    "fr": "Cavernes luxuriantes",
    "en": "Lush Caves",
    "cat": "Grottes",
    "desc": "Mousse, azalées et baies lumineuses.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Lush Caves",
        "Moss, azaleas and glow berries."
      ],
      "ar": [
        "كهوف خصبة",
        "طحلب وأزاليا وتوت مضيء."
      ],
      "ru": [
        "Пышные пещеры",
        "Мох, азалии и светящиеся ягоды."
      ],
      "it": [
        "Grotte lussureggianti",
        "Muschio, azalee e bacche luminose."
      ],
      "es": [
        "Cuevas frondosas",
        "Musgo, azaleas y bayas luminosas."
      ],
      "fr": [
        "Cavernes luxuriantes",
        "Mousse, azalées et baies lumineuses."
      ]
    }
  },
  {
    "id": "deep_dark",
    "fr": "Abîmes",
    "en": "Deep Dark",
    "cat": "Grottes",
    "desc": "Sculk et anciennes cités possibles.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "Deep Dark",
        "Sculk and possible ancient cities."
      ],
      "ar": [
        "الظلام العميق",
        "سكالك ومدن قديمة محتملة."
      ],
      "ru": [
        "Тёмные глубины",
        "Скалк и возможные древние города."
      ],
      "it": [
        "Oscurità profonda",
        "Sculk e possibili città antiche."
      ],
      "es": [
        "Oscuridad profunda",
        "Sculk y posibles ciudades antiguas."
      ],
      "fr": [
        "Abîmes",
        "Sculk et anciennes cités possibles."
      ]
    }
  },
  {
    "id": "nether_wastes",
    "fr": "Terres désolées du Nether",
    "en": "Nether Wastes",
    "cat": "Autres",
    "desc": "Netherrack et mers de lave.",
    "dim": "Nether",
    "i18n": {
      "en": [
        "Nether Wastes",
        "Netherrack and lava seas."
      ],
      "ar": [
        "أراضي النذر القاحلة",
        "نذراك وبحار الحمم."
      ],
      "ru": [
        "Пустоши Незера",
        "Незерак и лавовые моря."
      ],
      "it": [
        "Distese del Nether",
        "Netherrack e mari di lava."
      ],
      "es": [
        "Yermos del Nether",
        "Netherrack y mares de lava."
      ],
      "fr": [
        "Terres désolées du Nether",
        "Netherrack et mers de lave."
      ]
    }
  },
  {
    "id": "soul_sand_valley",
    "fr": "Vallée des âmes",
    "en": "Soul Sand Valley",
    "cat": "Autres",
    "desc": "Sable des âmes et fossiles.",
    "dim": "Nether",
    "i18n": {
      "en": [
        "Soul Sand Valley",
        "Soul sand and fossils."
      ],
      "ar": [
        "وادي رمال الأرواح",
        "رمال الأرواح وأحافير."
      ],
      "ru": [
        "Долина песка душ",
        "Песок душ и окаменелости."
      ],
      "it": [
        "Valle della sabbia delle anime",
        "Sabbia delle anime e fossili."
      ],
      "es": [
        "Valle de arena de almas",
        "Arena de almas y fósiles."
      ],
      "fr": [
        "Vallée des âmes",
        "Sable des âmes et fossiles."
      ]
    }
  },
  {
    "id": "crimson_forest",
    "fr": "Forêt carmin",
    "en": "Crimson Forest",
    "cat": "Forêts",
    "desc": "Champignons rouges géants.",
    "dim": "Nether",
    "i18n": {
      "en": [
        "Crimson Forest",
        "Giant red fungi."
      ],
      "ar": [
        "الغابة القرمزية",
        "فطر أحمر عملاق."
      ],
      "ru": [
        "Багровый лес",
        "Гигантские красные грибы."
      ],
      "it": [
        "Foresta cremisi",
        "Funghi rossi giganti."
      ],
      "es": [
        "Bosque carmesí",
        "Hongos rojos gigantes."
      ],
      "fr": [
        "Forêt carmin",
        "Champignons rouges géants."
      ]
    }
  },
  {
    "id": "warped_forest",
    "fr": "Forêt biscornue",
    "en": "Warped Forest",
    "cat": "Forêts",
    "desc": "Champignons turquoise et endermen.",
    "dim": "Nether",
    "i18n": {
      "en": [
        "Warped Forest",
        "Turquoise fungi and endermen."
      ],
      "ar": [
        "الغابة المشوهة",
        "فطر فيروزي وإندرمان."
      ],
      "ru": [
        "Искажённый лес",
        "Бирюзовые грибы и эндермены."
      ],
      "it": [
        "Foresta distorta",
        "Funghi turchesi ed enderman."
      ],
      "es": [
        "Bosque distorsionado",
        "Hongos turquesa y endermen."
      ],
      "fr": [
        "Forêt biscornue",
        "Champignons turquoise et endermen."
      ]
    }
  },
  {
    "id": "basalt_deltas",
    "fr": "Deltas de basalte",
    "en": "Basalt Deltas",
    "cat": "Autres",
    "desc": "Basalte, roche noire et lave.",
    "dim": "Nether",
    "i18n": {
      "en": [
        "Basalt Deltas",
        "Basalt, blackstone and lava."
      ],
      "ar": [
        "دلتا البازلت",
        "بازلت وحجر أسود وحمم."
      ],
      "ru": [
        "Базальтовые дельты",
        "Базальт, чернит и лава."
      ],
      "it": [
        "Delta di basalto",
        "Basalto, pietranera e lava."
      ],
      "es": [
        "Deltas de basalto",
        "Basalto, piedra negra y lava."
      ],
      "fr": [
        "Deltas de basalte",
        "Basalte, roche noire et lave."
      ]
    }
  },
  {
    "id": "the_end",
    "fr": "L’End",
    "en": "The End",
    "cat": "Autres",
    "desc": "Île centrale et piliers d’obsidienne.",
    "dim": "End",
    "i18n": {
      "en": [
        "The End",
        "Central island and obsidian pillars."
      ],
      "ar": [
        "الإند",
        "جزيرة مركزية وأعمدة سبج."
      ],
      "ru": [
        "Край",
        "Центральный остров и обсидиановые столбы."
      ],
      "it": [
        "L’End",
        "Isola centrale e pilastri di ossidiana."
      ],
      "es": [
        "El End",
        "Isla central y pilares de obsidiana."
      ],
      "fr": [
        "L’End",
        "Île centrale et piliers d’obsidienne."
      ]
    }
  },
  {
    "id": "end_highlands",
    "fr": "Hauts plateaux de l’End",
    "en": "End Highlands",
    "cat": "Autres",
    "desc": "Îles extérieures et chorus.",
    "dim": "End",
    "i18n": {
      "en": [
        "End Highlands",
        "Outer islands and chorus plants."
      ],
      "ar": [
        "مرتفعات الإند",
        "جزر خارجية ونباتات كورس."
      ],
      "ru": [
        "Высокогорья Края",
        "Внешние острова и хорусы."
      ],
      "it": [
        "Altopiani dell’End",
        "Isole esterne e piante di chorus."
      ],
      "es": [
        "Tierras altas del End",
        "Islas exteriores y plantas de chorus."
      ],
      "fr": [
        "Hauts plateaux de l’End",
        "Îles extérieures et chorus."
      ]
    }
  },
  {
    "id": "end_midlands",
    "fr": "Terres médianes de l’End",
    "en": "End Midlands",
    "cat": "Autres",
    "desc": "Zones intermédiaires des îles.",
    "dim": "End",
    "i18n": {
      "en": [
        "End Midlands",
        "Intermediate island areas."
      ],
      "ar": [
        "أراضي الإند الوسطى",
        "مناطق الجزر الوسطى."
      ],
      "ru": [
        "Средние земли Края",
        "Промежуточные зоны островов."
      ],
      "it": [
        "Terre mediane dell’End",
        "Zone intermedie delle isole."
      ],
      "es": [
        "Tierras medias del End",
        "Zonas intermedias de las islas."
      ],
      "fr": [
        "Terres médianes de l’End",
        "Zones intermédiaires des îles."
      ]
    }
  },
  {
    "id": "end_barrens",
    "fr": "Terres stériles de l’End",
    "en": "End Barrens",
    "cat": "Autres",
    "desc": "Bordures des îles extérieures.",
    "dim": "End",
    "i18n": {
      "en": [
        "End Barrens",
        "Edges of the outer islands."
      ],
      "ar": [
        "أراضي الإند القاحلة",
        "حواف الجزر الخارجية."
      ],
      "ru": [
        "Окраины Края",
        "Края внешних островов."
      ],
      "it": [
        "Distese aride dell’End",
        "Bordi delle isole esterne."
      ],
      "es": [
        "Yermos del End",
        "Bordes de las islas exteriores."
      ],
      "fr": [
        "Terres stériles de l’End",
        "Bordures des îles extérieures."
      ]
    }
  },
  {
    "id": "small_end_islands",
    "fr": "Petites îles de l’End",
    "en": "Small End Islands",
    "cat": "Autres",
    "desc": "Petites îles isolées dans le vide.",
    "dim": "End",
    "i18n": {
      "en": [
        "Small End Islands",
        "Small isolated islands in the void."
      ],
      "ar": [
        "جزر الإند الصغيرة",
        "جزر صغيرة معزولة في الفراغ."
      ],
      "ru": [
        "Малые острова Края",
        "Малые острова в пустоте."
      ],
      "it": [
        "Piccole isole dell’End",
        "Piccole isole isolate nel vuoto."
      ],
      "es": [
        "Islas pequeñas del End",
        "Islas pequeñas aisladas en el vacío."
      ],
      "fr": [
        "Petites îles de l’End",
        "Petites îles isolées dans le vide."
      ]
    }
  },
  {
    "id": "the_void",
    "fr": "Le Vide",
    "en": "The Void",
    "cat": "Autres",
    "desc": "Biome technique, non naturel.",
    "dim": "Overworld",
    "i18n": {
      "en": [
        "The Void",
        "Technical, non-natural biome."
      ],
      "ar": [
        "الفراغ",
        "منطقة حيوية تقنية غير طبيعية."
      ],
      "ru": [
        "Пустота",
        "Технический, неприродный биом."
      ],
      "it": [
        "Il vuoto",
        "Bioma tecnico non naturale."
      ],
      "es": [
        "El vacío",
        "Bioma técnico no natural."
      ],
      "fr": [
        "Le Vide",
        "Biome technique, non naturel."
      ]
    }
  }
];