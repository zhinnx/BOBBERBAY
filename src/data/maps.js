export const MAPS = [
  {
    id: 'teluk_karang',
    name: 'Teluk Karang',
    subtitle: 'Teluk Tenang & Terumbu Karang',
    reqQuestId: null,
    unlockedByDefault: true,
    theme: {
      waterColor: '#00A896',
      skyColorTop: '#3FA9F5',
      skyColorBottom: '#FFE082',
      fogColor: '#E0F7FA',
      fogDensity: 0.005,
      timeOfDay: 'day',
      ambientType: 'gull'
    },
    description: 'Teluk tenang berair jernih kehijauan dengan dermaga kayu kecil dan lampion warna-warni.',
    bgImage: 'teluk'
  },
  {
    id: 'jurang_air_terjun',
    name: 'Jurang Air Terjun',
    subtitle: 'Danau Tebing & Kabut Pelangi',
    reqQuestId: 'quest_unlock_waterfall',
    unlockedByDefault: false,
    theme: {
      waterColor: '#0284C7',
      skyColorTop: '#1E3A8A',
      skyColorBottom: '#93C5FD',
      fogColor: '#BAE6FD',
      fogDensity: 0.012,
      timeOfDay: 'day',
      ambientType: 'waterfall'
    },
    description: 'Danau di dasar jurang tinggi dengan air terjun besar memantulkan pelangi halus.',
    bgImage: 'waterfall'
  },
  {
    id: 'kapal_pesiar_mutiara',
    name: 'Kapal Pesiar Mutiara',
    subtitle: 'Dek Mewah Laut Malam',
    reqQuestId: 'quest_unlock_cruise',
    unlockedByDefault: false,
    theme: {
      waterColor: '#0F172A',
      skyColorTop: '#020617',
      skyColorBottom: '#1E1B4B',
      fogColor: '#1E1B4B',
      fogDensity: 0.008,
      timeOfDay: 'night',
      ambientType: 'party'
    },
    description: 'Dek kapal pesiar mewah berkilau lampu keemasan di tengah samudra laut malam.',
    bgImage: 'cruise'
  },
  {
    id: 'perairan_kabut',
    name: 'Perairan Kabut',
    subtitle: 'Samudra Mistik Endgame',
    reqQuestId: 'quest_unlock_mist',
    unlockedByDefault: false,
    theme: {
      waterColor: '#1E1B4B',
      skyColorTop: '#2E1065',
      skyColorBottom: '#581C87',
      fogColor: '#3B0764',
      fogDensity: 0.035,
      timeOfDay: 'mystic',
      ambientType: 'mystic'
    },
    description: 'Kabut pekat misterius berbalut cahaya keunguan. Tempat berkumpulnya spesies SECRET!',
    bgImage: 'mist'
  }
];
