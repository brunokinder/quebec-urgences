// Approximate coordinates for Quebec hospitals, used to sort by distance.
// Hospitals not listed here fall back to their region's centre, which can be
// hundreds of km off: those are flagged `approximate` so no distance is shown.

export const REGION_CENTERS: Record<string, [number, number]> = {
  "Montréal": [45.5017, -73.5673],
  "Laval": [45.6066, -73.7124],
  "Montérégie": [45.35, -73.25],
  "Laurentides": [46.05, -74.35],
  "Lanaudière": [45.90, -73.45],
  "Capitale-Nationale": [46.87, -71.40],
  "Chaudière-Appalaches": [46.35, -70.70],
  "Saguenay–Lac-Saint-Jean": [48.43, -71.07],
  "Saguenay-Lac-Saint-Jean": [48.43, -71.07],
  "Mauricie et Centre-du-Québec": [46.55, -72.85],
  "Mauricie": [46.55, -72.85],
  "Centre-du-Québec": [46.15, -72.45],
  "Estrie": [45.40, -71.90],
  "Outaouais": [45.50, -76.00],
  "Abitibi-Témiscamingue": [48.25, -77.80],
  "Nord-du-Québec": [53.00, -75.50],
  "Côte-Nord": [50.20, -63.50],
  "Gaspésie–Îles-de-la-Madeleine": [48.30, -65.50],
  "Gaspésie-Îles-de-la-Madeleine": [48.30, -65.50],
  "Bas-Saint-Laurent": [47.90, -69.00],
  "Nunavik": [58.00, -74.00],
  "Terres-Cries-de-la-Baie-James": [53.00, -77.00],
};

// Known hospital coordinates (partial exact matches)
// Hospital names are uppercase keys for case-insensitive matching
export const KNOWN_HOSPITAL_COORDS: Array<[string, [number, number]]> = [
  // Full MSSS installation names, geocoded from OpenStreetMap (2026-12):
  // listed first so they win over the shorter partial keys below.
  // Abitibi-Témiscamingue
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE LA SARRE", [48.8001, -79.201]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE VILLE-MARIE", [47.3323, -79.438]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE TÉMISCAMING-KIPAWA", [46.7219, -79.0955]],
  // Bas-Saint-Laurent
  ["HÔPITAL NOTRE-DAME-DE-FATIMA", [47.3726, -70.0262]],
  ["HÔPITAL DE NOTRE-DAME-DU-LAC", [47.6123, -68.7992]],
  ["CENTRE HOSPITALIER RÉGIONAL DU GRAND-PORTAGE", [47.8185, -69.5402]],
  ["CLSC DE POHÉNÉGAMOOK", [47.4898, -69.2813]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE TROIS-PISTOLES", [48.1221, -69.1699]],
  // Capitale-Nationale
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE SAINT-RAYMOND", [46.8891, -71.8351]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE SAINTE-ANNE-DE-BEAUPRÉ", [47.0261, -70.9253]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE BAIE-SAINT-PAUL", [47.4443, -70.5054]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX CHAUVEAU", [46.8515, -71.3592]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE SAINT-MARC-DES-CARRIÈRES", [46.6827, -72.0496]],
  // Chaudière-Appalaches
  ["CHSLD ET HÔPITAL PAUL-GILBERT", [46.7132, -71.272]],
  // Côte-Nord
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE LA BASSE-CÔTE-NORD", [51.4117, -57.2033]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE LA MINGANIE", [50.2464, -63.6004]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE PORT-CARTIER", [50.0187, -66.8757]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE FERMONT", [52.7984, -67.0881]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DES ESCOUMINS", [48.3462, -69.4041]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE FORESTVILLE", [48.7394, -69.0882]],
  // Estrie
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE MEMPHRÉMAGOG", [45.2658, -72.1481]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DU GRANIT", [45.5773, -70.882]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DES SOURCES", [45.7766, -71.9323]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE LA MRC DE COATICOOK", [45.1334, -71.8035]],
  // Gaspésie-Îles-de-la-Madeleine
  ["HÔPITAL ET CLSC DE SAINTE-ANNE-DES-MONTS", [49.1263, -66.485]],
  ["HÔPITAL DE L'ARCHIPEL", [47.3754, -61.8681]],
  ["HÔPITAL ET GROUPE DE MÉDECINE DE FAMILLE UNIVERSITAIRE DE MARIA", [48.1741, -65.9822]],
  ["CLSC ET CENTRE DE SERVICES AMBULATOIRES DE PASPÉBIAC", [48.0294, -65.2491]],
  ["CLSC ET CENTRE DE SERVICES AMBULATOIRES DE MURDOCHVILLE", [48.9603, -65.4958]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE GRANDE-VALLÉE", [49.2259, -65.1247]],
  // Lanaudière
  ["HÔPITAL PIERRE-LE GARDEUR", [45.7244, -73.5107]],
  // Laurentides
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE RIVIÈRE-ROUGE", [46.4208, -74.8836]],
  ["HÔPITAL DE SAINT-EUSTACHE", [45.5712, -73.9141]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE SAINTE-AGATHE", [46.0461, -74.2799]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX D'ARGENTEUIL", [45.656, -74.3401]],
  // Mauricie et Centre-du-Québec
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE FORTIERVILLE", [46.4863, -72.0304]],
  ["PAVILLON SAINTE-MARIE", [46.3549, -72.5627]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DU HAUT-SAINT-MAURICE", [47.4411, -72.7851]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX CHRIST-ROI", [46.2273, -72.6193]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX AVELLIN-DALCOURT", [46.2556, -72.9475]],
  // Montréal
  ["HÔPITAL GÉNÉRAL DU LAKESHORE", [45.449, -73.8334]],
  ["HÔPITAL DE LASALLE", [45.4207, -73.6233]],
  ["HÔPITAL DE LACHINE", [45.441, -73.677]],
  ["CHU SAINTE-JUSTINE", [45.503, -73.625]],
  ["INSTITUT DE CARDIOLOGIE DE MONTRÉAL", [45.5739, -73.5781]],
  ["INSTITUT UNIVERSITAIRE EN SANTÉ MENTALE DE MONTRÉAL", [45.5888, -73.5306]],
  ["HÔPITAL DU SACRÉ-COEUR-DE-MONTRÉAL", [45.5328, -73.7142]],
  ["HÔPITAL EN SANTÉ MENTALE ALBERT-PRÉVOST", [45.5291, -73.7283]],
  ["CENTRE HOSPITALIER DE L'UNIVERSITÉ DE MONTRÉAL", [45.5116, -73.5568]],
  ["CENTRE HOSPITALIER DE ST. MARY", [45.495, -73.6238]],
  // Montérégie
  ["HÔPITAL ANNA-LABERGE", [45.3452, -73.7629]],
  ["HÔTEL-DIEU DE SOREL", [46.0442, -73.1034]],
  // Nord-du-Québec
  ["CENTRE DE SANTÉ RENÉ-RICARD", [49.7807, -74.8544]],
  ["CENTRE DE SANTÉ LEBEL", [49.0562, -76.9835]],
  ["CENTRE DE SANTÉ ISLE-DIEU", [49.7568, -77.6285]],
  ["CENTRE DE SANTÉ DE RADISSON", [53.7918, -77.6194]],
  // Outaouais
  ["HÔPITAL ET CHSLD MÉMORIAL DE WAKEFIELD / WAKEFIELD MEMORIAL HOSPITAL", [45.64, -75.9293]],
  ["HÔPITAL DE MANIWAKI", [46.3912, -75.9797]],
  ["HÔPITAL ET CHSLD DE PAPINEAU", [45.5865, -75.4168]],
  ["HÔPITAL ET CHSLD DU PONTIAC", [45.6036, -76.4915]],
  ["CLSC ET CENTRE D'HÉBERGEMENT DE LA PETITE-NATION", [45.7214, -75.0572]],
  ["CENTRE MULTISERVICES DE SANTÉ ET DE SERVICES SOCIAUX DE MANSFIELD-ET-PONTEFRACT", [45.8534, -76.733]],
  // Saguenay-Lac-Saint-Jean
  ["HÔPITAL DE LA BAIE", [48.3443, -70.8837]],
  ["HÔPITAL D'ALMA", [48.5506, -71.6648]],

  // Montréal
  ["HÔPITAL GÉNÉRAL DE MONTRÉAL", [45.4971, -73.5878]],
  ["HÔPITAL ROYAL VICTORIA", [45.5116, -73.5784]],
  ["HÔPITAL SAINTE-JUSTINE", [45.5022, -73.6238]],
  ["HÔPITAL MAISONNEUVE-ROSEMONT", [45.5721, -73.5461]],
  ["HÔPITAL JEAN-TALON", [45.5467, -73.6228]],
  ["HÔPITAL DU SACRÉ-CŒUR DE MONTRÉAL", [45.5395, -73.7256]],
  ["HÔPITAL SACRÉ-CŒUR", [45.5395, -73.7256]],
  ["HÔPITAL DE VERDUN", [45.4574, -73.5672]],
  ["HÔPITAL FLEURY", [45.5678, -73.6547]],
  ["HÔPITAL SANTA CABRINI", [45.5591, -73.5461]],
  ["HÔPITAL RIVIÈRE-DES-PRAIRIES", [45.6097, -73.5717]],
  ["HÔPITAL DOUGLAS", [45.4474, -73.5980]],
  ["HÔPITAL ANNA LABERGE", [45.3539, -73.7481]],
  ["HÔPITAL GÉNÉRAL JUIF", [45.4959, -73.6305]],
  ["HÔPITAL NOTRE-DAME", [45.5197, -73.5568]],
  ["HÔPITAL SAINT-LUC", [45.5069, -73.5617]],
  ["HÔPITAL HÔTEL-DIEU DE MONTRÉAL", [45.5083, -73.5736]],
  ["HÔTEL-DIEU DE MONTRÉAL", [45.5083, -73.5736]],
  ["HÔPITAL DE MONTRÉAL POUR ENFANTS", [45.5022, -73.6238]],
  ["HÔPITAL LAKESHORE", [45.4553, -73.8059]],
  ["HÔPITAL LASALLE", [45.4313, -73.6278]],

  // Laval
  ["HÔPITAL DE LA CITÉ-DE-LA-SANTÉ", [45.5707, -73.7426]],
  ["CITÉ-DE-LA-SANTÉ", [45.5707, -73.7426]],

  // Laurentides
  ["HÔPITAL DE SAINT-JÉRÔME", [45.7822, -74.0059]],
  ["SAINT-JÉRÔME", [45.7822, -74.0059]],
  ["HÔPITAL RÉGIONAL SAINT-JÉRÔME", [45.7822, -74.0059]],
  ["HÔPITAL DE MONT-LAURIER", [46.5550, -75.4989]],
  ["HÔPITAL DE SAINTE-AGATHE", [46.0538, -74.2819]],

  // Lanaudière
  ["HÔPITAL PIERRE-LE-GARDEUR", [45.7417, -73.4872]],
  ["HÔPITAL LE GARDEUR", [45.7417, -73.4872]],
  ["HÔPITAL DE JOLIETTE", [46.0203, -73.4456]],
  ["HÔPITAL DE LANAUDIÈRE", [46.0203, -73.4456]],

  // Montérégie
  ["HÔPITAL DU SUROÎT", [45.3453, -74.1302]],
  ["HÔPITAL CHARLES-LE MOYNE", [45.4617, -73.4539]],
  ["CHARLES-LE MOYNE", [45.4617, -73.4539]],
  ["HÔPITAL PIERRE-BOUCHER", [45.5167, -73.4167]],
  ["HÔPITAL BROME-MISSISQUOI-PERKINS", [45.0256, -72.8703]],
  ["HÔPITAL HONORÉ-MERCIER", [45.4019, -72.7258]],
  ["HÔPITAL BARRIE MEMORIAL", [45.0167, -74.1333]],
  ["HÔPITAL DU HAUT-RICHELIEU", [45.1544, -73.2736]],
  ["HÔPITAL DE SAINT-HYACINTHE", [45.6281, -72.9500]],
  ["HÔPITAL PIERRE BOUCHER", [45.5167, -73.4167]],

  // Capitale-Nationale — CHU de Québec - Université Laval sites
  ["CENTRE HOSPITALIER DE L'UNIVERSITÉ LAVAL", [46.7695, -71.2828]], // CHUL, 2705 boul. Laurier, Sainte-Foy
  ["HÔPITAL DE L'ENFANT-JÉSUS", [46.8387, -71.2280]],               // 1401 18e Rue, Limoilou
  ["HÔPITAL ENFANT-JÉSUS", [46.8387, -71.2280]],
  ["HÔPITAL DU SAINT-SACREMENT", [46.7998, -71.2465]],              // 1050 ch. Sainte-Foy
  ["HÔPITAL SAINT-SACREMENT", [46.7998, -71.2465]],
  ["L'HÔTEL-DIEU DE QUÉBEC", [46.8091, -71.2064]],                  // 11 Côte du Palais
  ["HÔTEL-DIEU DE QUÉBEC", [46.8091, -71.2064]],
  ["HÔPITAL SAINT-FRANÇOIS D'ASSISE", [46.8283, -71.2375]],         // 10 rue de l'Espinay, Limoilou
  ["HÔPITAL JEFFERY HALE", [46.7971, -71.2529]],                    // 1250 ch. Sainte-Foy
  ["CENTRE HOSPITALIER UNIVERSITAIRE DE QUÉBEC", [46.7695, -71.2828]],
  ["CHUQ", [46.7695, -71.2828]],
  ["CHU DE QUÉBEC", [46.7695, -71.2828]],
  // IUCPQ
  ["IUCPQ", [46.7791, -71.2976]],
  ["INSTITUT UNIVERSITAIRE DE CARDIOLOGIE ET DE PNEUMOLOGIE DE QUÉBEC", [46.7791, -71.2976]],
  ["INSTITUT UNIVERSITAIRE DE CARDIOLOGIE", [46.7791, -71.2976]],
  ["HÔPITAL LAVAL", [46.7791, -71.2976]],
  // CIUSSS de la Capitale-Nationale community sites
  ["HÔPITAL ET CLSC DE LA MALBAIE", [47.6514, -70.1583]],

  // Chaudière-Appalaches
  ["HÔTEL-DIEU DE LÉVIS", [46.8066, -71.1806]],
  ["HÔTEL-DIEU DE LÉVIS", [46.8066, -71.1806]],
  ["HÔPITAL DE THETFORD MINES", [46.0961, -71.2967]],
  ["HÔPITAL DE MONTMAGNY", [46.9806, -70.5528]],
  ["HÔPITAL DE SAINT-GEORGES", [46.1158, -70.6667]],
  ["HÔPITAL DE BEAUCE", [46.1158, -70.6667]],

  // Saguenay
  ["HÔPITAL DE CHICOUTIMI", [48.4161, -71.0778]],
  ["HÔPITAL DU CHICOUTIMI", [48.4161, -71.0778]],
  ["CHICOUTIMI", [48.4161, -71.0778]],
  ["HÔPITAL DE JONQUIÈRE", [48.4244, -71.2347]],
  ["HÔPITAL DE ROBERVAL", [48.5233, -72.2244]],
  ["HÔPITAL DE DOLBEAU", [48.8806, -72.2347]],
  ["HÔPITAL DE SAGUENAY", [48.4161, -71.0778]],

  // Mauricie / Centre-du-Québec
  ["HÔPITAL SAINTE-MARIE", [46.3521, -72.5419]],
  ["HÔPITAL RÉGIONAL DE TROIS-RIVIÈRES", [46.3521, -72.5419]],
  ["CENTRE HOSPITALIER RÉGIONAL DE TROIS-RIVIÈRES", [46.3521, -72.5419]],
  ["CHRTR", [46.3521, -72.5419]],
  ["HÔPITAL DE SHAWINIGAN", [46.5597, -72.7558]],
  ["HÔPITAL SAINTE-CROIX", [45.8772, -72.4781]],
  ["HÔPITAL DU CENTRE-DE-LA-MAURICIE", [46.5597, -72.7558]],
  ["HÔPITAL DE DRUMMONDVILLE", [45.8772, -72.4781]],
  ["HÔPITAL DE VICTORIAVILLE", [46.0559, -71.9614]],
  ["HÔPITAL HÔTEL-DIEU D'ARTHABASKA", [46.0559, -71.9614]],

  // Estrie
  ["HÔPITAL FLEURIMONT", [45.3870, -71.9235]],
  ["CHUS", [45.3870, -71.9235]],
  ["CENTRE HOSPITALIER UNIVERSITAIRE DE SHERBROOKE", [45.3870, -71.9235]],
  ["HÔTEL-DIEU DE SHERBROOKE", [45.4000, -71.8833]],
  ["HÔPITAL DE GRANBY", [45.3999, -72.7327]],
  ["HÔPITAL DE MEMPHRÉMAGOG", [45.0972, -72.1497]],
  ["HÔPITAL DU HAUT-SAINT-FRANÇOIS", [45.3750, -71.3667]],

  // Outaouais
  ["HÔPITAL DE HULL", [45.4344, -75.7517]],
  ["HÔPITAL DE GATINEAU", [45.4344, -75.7517]],
  ["HÔPITAL DU PONTIAC", [45.6167, -76.5333]],
  ["HÔPITAL DE PAPINEAU", [45.7572, -75.0089]],
  ["HÔPITAL DE HAWKESBURY", [45.6022, -74.5958]],

  // Abitibi-Témiscamingue
  ["HÔPITAL DE ROUYN-NORANDA", [48.2369, -79.0170]],
  ["HÔPITAL DE VAL-D'OR", [48.0961, -77.7858]],
  ["HÔPITAL DE AMOS", [48.5661, -78.1236]],
  ["HÔPITAL DE MALARTIC", [48.1367, -78.1247]],
  ["HÔPITAL DE VILLE-MARIE", [47.3367, -79.4347]],

  // Nord-du-Québec
  ["HÔPITAL DE CHIBOUGAMAU", [49.9178, -74.3698]],
  ["HÔPITAL DE CHAPAIS", [49.7828, -74.8619]],

  // Côte-Nord
  ["HÔPITAL ET CLSC DE SEPT-ÎLES", [50.2181, -66.3832]],
  ["HÔPITAL DE SEPT-ÎLES", [50.2181, -66.3832]],
  ["HÔPITAL LE ROYER", [49.2161, -68.1511]],
  ["HÔPITAL DE BAIE-COMEAU", [49.2161, -68.1511]],
  ["HÔPITAL DE HAVRE-SAINT-PIERRE", [50.2333, -63.6000]],

  // Gaspésie
  ["HÔPITAL DE GASPÉ", [48.8333, -64.4833]],
  ["HÔPITAL DE MATANE", [48.8478, -67.5367]],
  ["HÔPITAL DE CHANDLER", [48.3606, -64.6825]],
  ["HÔPITAL DE NEW CARLISLE", [48.0078, -65.3253]],
  ["HÔPITAL DE MARIA", [48.1736, -65.9989]],

  // Bas-Saint-Laurent
  ["HÔPITAL RÉGIONAL DE RIMOUSKI", [48.4478, -68.5267]],
  ["HÔPITAL DE RIMOUSKI", [48.4478, -68.5267]],
  ["HÔPITAL DE RIVIÈRE-DU-LOUP", [47.8317, -69.5322]],
  ["HÔPITAL DE SAINT-PASCAL", [47.5225, -69.8022]],
  ["HÔPITAL D'AMQUI", [48.4583, -67.4328]],
  ["HÔPITAL DE LA MATAPÉDIA", [48.4583, -67.4328]],
  ["HÔPITAL DE TROIS-PISTOLES", [48.1214, -69.1778]],
];

export interface HospitalLocation {
  coords: [number, number];
  /** True when only the region is known (coords are the region's centre). */
  approximate: boolean;
}

export function getHospitalCoords(name: string, region: string): HospitalLocation {
  const upperName = name.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Exact name first, then the longest known name found inside this one
  // (so "CHUS - HÔTEL-DIEU DE SHERBROOKE" takes the Hôtel-Dieu, not "CHUS"),
  // then a known name that contains this one.
  const keys = KNOWN_HOSPITAL_COORDS.map(
    ([key, coords]) => [key.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), coords] as const
  );
  const exact = keys.find(([k]) => k === upperName);
  if (exact) return { coords: exact[1], approximate: false };
  const inside = keys
    .filter(([k]) => upperName.includes(k))
    .sort((a, b) => b[0].length - a[0].length)[0];
  if (inside) return { coords: inside[1], approximate: false };
  const around = keys.find(([k]) => k.includes(upperName));
  if (around) return { coords: around[1], approximate: false };

  // Try matching key words (city names embedded in hospital name)
  const cityKeywords: Array<[string, [number, number]]> = [
    ["SEPT-ILES", [50.2181, -66.3832]],
    ["CHICOUTIMI", [48.4161, -71.0778]],
    ["JONQUIERE", [48.4244, -71.2347]],
    ["ROBERVAL", [48.5233, -72.2244]],
    ["RIMOUSKI", [48.4478, -68.5267]],
    ["RIVIERE-DU-LOUP", [47.8317, -69.5322]],
    ["GASPE", [48.8333, -64.4833]],
    ["MATANE", [48.8478, -67.5367]],
    ["BAIE-COMEAU", [49.2161, -68.1511]],
    ["TROIS-RIVIERES", [46.3521, -72.5419]],
    ["SHAWINIGAN", [46.5597, -72.7558]],
    ["DRUMMONDVILLE", [45.8772, -72.4781]],
    ["VICTORIAVILLE", [46.0559, -71.9614]],
    ["SHERBROOKE", [45.3870, -71.9235]],
    ["GRANBY", [45.3999, -72.7327]],
    ["GATINEAU", [45.4344, -75.7517]],
    ["HULL", [45.4344, -75.7517]],
    ["VAL-D'OR", [48.0961, -77.7858]],
    ["ROUYN", [48.2369, -79.0170]],
    ["AMOS", [48.5661, -78.1236]],
    ["JOLIETTE", [46.0203, -73.4456]],
    ["SAINT-JEROME", [45.7822, -74.0059]],
    ["SAINT-HYACINTHE", [45.6281, -72.9500]],
    ["SAINT-GEORGES", [46.1158, -70.6667]],
    ["LEVIS", [46.8066, -71.1806]],
    ["THETFORD", [46.0961, -71.2967]],
    ["MONTMAGNY", [46.9806, -70.5528]],
    ["LAVAL", [45.5707, -73.7426]],
    ["VALLEYFIELD", [45.3453, -74.1302]],
    ["LONGUEUIL", [45.4617, -73.4539]],
    ["CHIBOUGAMAU", [49.9178, -74.3698]],
  ];

  for (const [keyword, coords] of cityKeywords) {
    if (upperName.includes(keyword)) {
      return { coords, approximate: false };
    }
  }

  // Fall back to the region's centre.
  return { coords: REGION_CENTERS[region] ?? [47.0, -72.0], approximate: true };
}

/** Haversine distance between two [lat, lng] points, in km. */
export function distanceKm(a: [number, number], b: [number, number]): number {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const a2 =
    sinLat * sinLat +
    Math.cos((a[0] * Math.PI) / 180) *
      Math.cos((b[0] * Math.PI) / 180) *
      sinLng * sinLng;
  return R * 2 * Math.atan2(Math.sqrt(a2), Math.sqrt(1 - a2));
}
