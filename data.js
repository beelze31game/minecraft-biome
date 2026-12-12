const BIOMES = [
  {
    "id": "plains",
    "fr": "Plaines",
    "en": "Plains",
    "cat": "Plaines",
    "desc": "Prairies ouvertes et villages.",
    "dim": "Overworld"
  },
  {
    "id": "sunflower_plains",
    "fr": "Plaines de tournesols",
    "en": "Sunflower Plains",
    "cat": "Plaines",
    "desc": "Prairies couvertes de tournesols.",
    "dim": "Overworld"
  },
  {
    "id": "forest",
    "fr": "Forêt",
    "en": "Forest",
    "cat": "Forêts",
    "desc": "Chênes et bouleaux.",
    "dim": "Overworld"
  },
  {
    "id": "flower_forest",
    "fr": "Forêt fleurie",
    "en": "Flower Forest",
    "cat": "Forêts",
    "desc": "Grande diversité de fleurs.",
    "dim": "Overworld"
  },
  {
    "id": "birch_forest",
    "fr": "Forêt de bouleaux",
    "en": "Birch Forest",
    "cat": "Forêts",
    "desc": "Forêt claire de bouleaux.",
    "dim": "Overworld"
  },
  {
    "id": "old_growth_birch_forest",
    "fr": "Forêt de grands bouleaux",
    "en": "Old Growth Birch Forest",
    "cat": "Forêts",
    "desc": "Bouleaux particulièrement hauts.",
    "dim": "Overworld"
  },
  {
    "id": "dark_forest",
    "fr": "Forêt sombre",
    "en": "Dark Forest",
    "cat": "Forêts",
    "desc": "Chênes noirs et champignons géants.",
    "dim": "Overworld"
  },
  {
    "id": "pale_garden",
    "fr": "Jardin pâle",
    "en": "Pale Garden",
    "cat": "Forêts",
    "desc": "Chênes pâles et grinceurs nocturnes.",
    "dim": "Overworld"
  },
  {
    "id": "cherry_grove",
    "fr": "Bosquet de cerisiers",
    "en": "Cherry Grove",
    "cat": "Forêts",
    "desc": "Cerisiers roses et pétales.",
    "dim": "Overworld"
  },
  {
    "id": "taiga",
    "fr": "Taïga",
    "en": "Taiga",
    "cat": "Forêts",
    "desc": "Épicéas et fougères.",
    "dim": "Overworld"
  },
  {
    "id": "old_growth_pine_taiga",
    "fr": "Taïga de grands pins",
    "en": "Old Growth Pine Taiga",
    "cat": "Forêts",
    "desc": "Conifères géants et podzol.",
    "dim": "Overworld"
  },
  {
    "id": "old_growth_spruce_taiga",
    "fr": "Taïga de grands épicéas",
    "en": "Old Growth Spruce Taiga",
    "cat": "Forêts",
    "desc": "Épicéas géants aux cimes denses.",
    "dim": "Overworld"
  },
  {
    "id": "snowy_taiga",
    "fr": "Taïga enneigée",
    "en": "Snowy Taiga",
    "cat": "Biomes enneigés",
    "desc": "Conifères sous la neige.",
    "dim": "Overworld"
  },
  {
    "id": "snowy_plains",
    "fr": "Plaines enneigées",
    "en": "Snowy Plains",
    "cat": "Biomes enneigés",
    "desc": "Étendues enneigées.",
    "dim": "Overworld"
  },
  {
    "id": "ice_spikes",
    "fr": "Pics de glace",
    "en": "Ice Spikes",
    "cat": "Biomes enneigés",
    "desc": "Colonnes de glace compactée.",
    "dim": "Overworld"
  },
  {
    "id": "desert",
    "fr": "Désert",
    "en": "Desert",
    "cat": "Déserts",
    "desc": "Sable, cactus et pyramides.",
    "dim": "Overworld"
  },
  {
    "id": "savanna",
    "fr": "Savane",
    "en": "Savanna",
    "cat": "Plaines",
    "desc": "Acacias et herbes sèches.",
    "dim": "Overworld"
  },
  {
    "id": "savanna_plateau",
    "fr": "Plateau de savane",
    "en": "Savanna Plateau",
    "cat": "Plaines",
    "desc": "Savane en altitude.",
    "dim": "Overworld"
  },
  {
    "id": "windswept_savanna",
    "fr": "Savane balayée par les vents",
    "en": "Windswept Savanna",
    "cat": "Montagnes",
    "desc": "Relief accidenté et abrupt.",
    "dim": "Overworld"
  },
  {
    "id": "jungle",
    "fr": "Jungle",
    "en": "Jungle",
    "cat": "Forêts",
    "desc": "Arbres géants et lianes.",
    "dim": "Overworld"
  },
  {
    "id": "sparse_jungle",
    "fr": "Jungle clairsemée",
    "en": "Sparse Jungle",
    "cat": "Forêts",
    "desc": "Jungle moins dense.",
    "dim": "Overworld"
  },
  {
    "id": "bamboo_jungle",
    "fr": "Jungle de bambous",
    "en": "Bamboo Jungle",
    "cat": "Forêts",
    "desc": "Bambous et pandas.",
    "dim": "Overworld"
  },
  {
    "id": "swamp",
    "fr": "Marais",
    "en": "Swamp",
    "cat": "Autres",
    "desc": "Eaux peu profondes et nénuphars.",
    "dim": "Overworld"
  },
  {
    "id": "mangrove_swamp",
    "fr": "Mangrove",
    "en": "Mangrove Swamp",
    "cat": "Forêts",
    "desc": "Palétuviers et boue.",
    "dim": "Overworld"
  },
  {
    "id": "badlands",
    "fr": "Badlands",
    "en": "Badlands",
    "cat": "Déserts",
    "desc": "Terracotta et sable rouge.",
    "dim": "Overworld"
  },
  {
    "id": "wooded_badlands",
    "fr": "Badlands boisées",
    "en": "Wooded Badlands",
    "cat": "Déserts",
    "desc": "Plateaux de terracotta boisés.",
    "dim": "Overworld"
  },
  {
    "id": "eroded_badlands",
    "fr": "Badlands érodées",
    "en": "Eroded Badlands",
    "cat": "Déserts",
    "desc": "Aiguilles de terracotta.",
    "dim": "Overworld"
  },
  {
    "id": "meadow",
    "fr": "Prairie",
    "en": "Meadow",
    "cat": "Montagnes",
    "desc": "Prairies fleuries en altitude.",
    "dim": "Overworld"
  },
  {
    "id": "grove",
    "fr": "Bosquet",
    "en": "Grove",
    "cat": "Montagnes",
    "desc": "Épicéas et neige poudreuse.",
    "dim": "Overworld"
  },
  {
    "id": "snowy_slopes",
    "fr": "Pentes enneigées",
    "en": "Snowy Slopes",
    "cat": "Montagnes",
    "desc": "Versants couverts de neige.",
    "dim": "Overworld"
  },
  {
    "id": "frozen_peaks",
    "fr": "Pics gelés",
    "en": "Frozen Peaks",
    "cat": "Montagnes",
    "desc": "Sommets de glace et neige.",
    "dim": "Overworld"
  },
  {
    "id": "jagged_peaks",
    "fr": "Pics acérés",
    "en": "Jagged Peaks",
    "cat": "Montagnes",
    "desc": "Sommets rocheux enneigés.",
    "dim": "Overworld"
  },
  {
    "id": "stony_peaks",
    "fr": "Pics rocheux",
    "en": "Stony Peaks",
    "cat": "Montagnes",
    "desc": "Sommets de pierre et calcite.",
    "dim": "Overworld"
  },
  {
    "id": "windswept_hills",
    "fr": "Collines balayées par les vents",
    "en": "Windswept Hills",
    "cat": "Montagnes",
    "desc": "Collines escarpées.",
    "dim": "Overworld"
  },
  {
    "id": "windswept_forest",
    "fr": "Forêt balayée par les vents",
    "en": "Windswept Forest",
    "cat": "Montagnes",
    "desc": "Relief élevé et boisé.",
    "dim": "Overworld"
  },
  {
    "id": "windswept_gravelly_hills",
    "fr": "Collines graveleuses",
    "en": "Windswept Gravelly Hills",
    "cat": "Montagnes",
    "desc": "Versants riches en gravier.",
    "dim": "Overworld"
  },
  {
    "id": "river",
    "fr": "Rivière",
    "en": "River",
    "cat": "Autres",
    "desc": "Cours d’eau traversant les terres.",
    "dim": "Overworld"
  },
  {
    "id": "frozen_river",
    "fr": "Rivière gelée",
    "en": "Frozen River",
    "cat": "Biomes enneigés",
    "desc": "Cours d’eau gelé.",
    "dim": "Overworld"
  },
  {
    "id": "beach",
    "fr": "Plage",
    "en": "Beach",
    "cat": "Autres",
    "desc": "Rivage sablonneux.",
    "dim": "Overworld"
  },
  {
    "id": "snowy_beach",
    "fr": "Plage enneigée",
    "en": "Snowy Beach",
    "cat": "Biomes enneigés",
    "desc": "Rivage froid et enneigé.",
    "dim": "Overworld"
  },
  {
    "id": "stony_shore",
    "fr": "Rivage rocheux",
    "en": "Stony Shore",
    "cat": "Autres",
    "desc": "Côte de pierre.",
    "dim": "Overworld"
  },
  {
    "id": "ocean",
    "fr": "Océan",
    "en": "Ocean",
    "cat": "Océans",
    "desc": "Étendues marines tempérées.",
    "dim": "Overworld"
  },
  {
    "id": "deep_ocean",
    "fr": "Océan profond",
    "en": "Deep Ocean",
    "cat": "Océans",
    "desc": "Fonds marins profonds.",
    "dim": "Overworld"
  },
  {
    "id": "warm_ocean",
    "fr": "Océan chaud",
    "en": "Warm Ocean",
    "cat": "Océans",
    "desc": "Récifs coralliens tropicaux.",
    "dim": "Overworld"
  },
  {
    "id": "lukewarm_ocean",
    "fr": "Océan tiède",
    "en": "Lukewarm Ocean",
    "cat": "Océans",
    "desc": "Eaux tièdes et poissons.",
    "dim": "Overworld"
  },
  {
    "id": "deep_lukewarm_ocean",
    "fr": "Océan tiède profond",
    "en": "Deep Lukewarm Ocean",
    "cat": "Océans",
    "desc": "Variante profonde des eaux tièdes.",
    "dim": "Overworld"
  },
  {
    "id": "cold_ocean",
    "fr": "Océan froid",
    "en": "Cold Ocean",
    "cat": "Océans",
    "desc": "Eaux froides et algues.",
    "dim": "Overworld"
  },
  {
    "id": "deep_cold_ocean",
    "fr": "Océan froid profond",
    "en": "Deep Cold Ocean",
    "cat": "Océans",
    "desc": "Variante profonde des eaux froides.",
    "dim": "Overworld"
  },
  {
    "id": "frozen_ocean",
    "fr": "Océan gelé",
    "en": "Frozen Ocean",
    "cat": "Océans",
    "desc": "Icebergs et glace.",
    "dim": "Overworld"
  },
  {
    "id": "deep_frozen_ocean",
    "fr": "Océan gelé profond",
    "en": "Deep Frozen Ocean",
    "cat": "Océans",
    "desc": "Eaux profondes et icebergs.",
    "dim": "Overworld"
  },
  {
    "id": "mushroom_fields",
    "fr": "Champs de champignons",
    "en": "Mushroom Fields",
    "cat": "Autres",
    "desc": "Mycélium et champimeuhs.",
    "dim": "Overworld"
  },
  {
    "id": "dripstone_caves",
    "fr": "Cavernes de spéléothèmes",
    "en": "Dripstone Caves",
    "cat": "Grottes",
    "desc": "Stalactites et stalagmites.",
    "dim": "Overworld"
  },
  {
    "id": "lush_caves",
    "fr": "Cavernes luxuriantes",
    "en": "Lush Caves",
    "cat": "Grottes",
    "desc": "Mousse, azalées et baies lumineuses.",
    "dim": "Overworld"
  },
  {
    "id": "deep_dark",
    "fr": "Abîmes",
    "en": "Deep Dark",
    "cat": "Grottes",
    "desc": "Sculk et anciennes cités possibles.",
    "dim": "Overworld"
  },
  {
    "id": "nether_wastes",
    "fr": "Terres désolées du Nether",
    "en": "Nether Wastes",
    "cat": "Autres",
    "desc": "Netherrack et mers de lave.",
    "dim": "Nether"
  },
  {
    "id": "soul_sand_valley",
    "fr": "Vallée des âmes",
    "en": "Soul Sand Valley",
    "cat": "Autres",
    "desc": "Sable des âmes et fossiles.",
    "dim": "Nether"
  },
  {
    "id": "crimson_forest",
    "fr": "Forêt carmin",
    "en": "Crimson Forest",
    "cat": "Forêts",
    "desc": "Champignons rouges géants.",
    "dim": "Nether"
  },
  {
    "id": "warped_forest",
    "fr": "Forêt biscornue",
    "en": "Warped Forest",
    "cat": "Forêts",
    "desc": "Champignons turquoise et endermen.",
    "dim": "Nether"
  },
  {
    "id": "basalt_deltas",
    "fr": "Deltas de basalte",
    "en": "Basalt Deltas",
    "cat": "Autres",
    "desc": "Basalte, roche noire et lave.",
    "dim": "Nether"
  },
  {
    "id": "the_end",
    "fr": "L’End",
    "en": "The End",
    "cat": "Autres",
    "desc": "Île centrale et piliers d’obsidienne.",
    "dim": "End"
  },
  {
    "id": "end_highlands",
    "fr": "Hauts plateaux de l’End",
    "en": "End Highlands",
    "cat": "Autres",
    "desc": "Îles extérieures et chorus.",
    "dim": "End"
  },
  {
    "id": "end_midlands",
    "fr": "Terres médianes de l’End",
    "en": "End Midlands",
    "cat": "Autres",
    "desc": "Zones intermédiaires des îles.",
    "dim": "End"
  },
  {
    "id": "end_barrens",
    "fr": "Terres stériles de l’End",
    "en": "End Barrens",
    "cat": "Autres",
    "desc": "Bordures des îles extérieures.",
    "dim": "End"
  },
  {
    "id": "small_end_islands",
    "fr": "Petites îles de l’End",
    "en": "Small End Islands",
    "cat": "Autres",
    "desc": "Petites îles isolées dans le vide.",
    "dim": "End"
  },
  {
    "id": "the_void",
    "fr": "Le Vide",
    "en": "The Void",
    "cat": "Autres",
    "desc": "Biome technique, non naturel.",
    "dim": "Overworld"
  }
];