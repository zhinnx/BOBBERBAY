export const RODS = [
  {
    id: 'rod_bamboo',
    name: 'Joran Bambu',
    price: 0,
    power: 10,
    castDistance: 10,
    stability: 10,
    description: 'Joran kayu bambu sederhana untuk pemancing pemula.',
    color: '#A3E635'
  },
  {
    id: 'rod_oak',
    name: 'Joran Kayu Ek',
    price: 500,
    power: 20,
    castDistance: 15,
    stability: 15,
    description: 'Terbuat dari kayu ek kokoh, lebih stabil dan lentur.',
    color: '#8B5A2B'
  },
  {
    id: 'rod_carbon',
    name: 'Joran Karbon',
    price: 2000,
    power: 35,
    castDistance: 25,
    stability: 25,
    description: 'Bahan serat karbon amat ringan namun sanggup menahan beban berat.',
    color: '#334155'
  },
  {
    id: 'rod_elite_gold',
    name: 'Joran Emas Elit',
    price: 8000,
    power: 55,
    castDistance: 40,
    stability: 40,
    description: 'Joran berlapis emas elit pilihan juara pemancing master.',
    color: '#EAB308'
  }
];

export const REELS = [
  {
    id: 'reel_standard',
    name: 'Reel Standar',
    price: 0,
    speed: 10,
    control: 10,
    durability: 10,
    description: 'Reel standar rilisan pabrik untuk menggulung tali secara perlahan.',
    color: '#94A3B8'
  },
  {
    id: 'reel_steel',
    name: 'Reel Baja',
    price: 600,
    speed: 22,
    control: 18,
    durability: 20,
    description: 'Bantalan baja tahan karat membuat gulungan lebih cepat.',
    color: '#64748B'
  },
  {
    id: 'reel_titanium',
    name: 'Reel Titanium',
    price: 2400,
    speed: 38,
    control: 30,
    durability: 32,
    description: 'Roda titanium presisi tinggi untuk kontrol penuh saat perlawanan ikan.',
    color: '#0284C7'
  },
  {
    id: 'reel_dragon_gold',
    name: 'Reel Naga Emas',
    price: 9000,
    speed: 58,
    control: 45,
    durability: 48,
    description: 'Reel berukir kepala naga emas berkekuatan gulung mengagumkan.',
    color: '#CA8A04'
  }
];

export const LINES = [
  {
    id: 'line_cotton',
    name: 'Senar Katun',
    price: 300,
    thickness: 'Tipis',
    pullStrength: 15,
    flexibility: 20,
    biteRateBonus: 0.15,
    description: 'Senar tipis yang tidak dicurigai ikan (umpan cepat disambar), tapi kekuatan terbatas.',
    color: '#F8FAFC'
  },
  {
    id: 'line_nylon',
    name: 'Senar Nilon',
    price: 900,
    thickness: 'Sedang',
    pullStrength: 30,
    flexibility: 30,
    biteRateBonus: 0,
    description: 'Senar nilon seimbang antara kelenturan dan daya tahan.',
    color: '#38BDF8'
  },
  {
    id: 'line_fluoro',
    name: 'Senar Fluoro',
    price: 2500,
    thickness: 'Sedang-Tebal',
    pullStrength: 45,
    flexibility: 35,
    biteRateBonus: -0.05,
    description: 'Fluorocarbon kuat tahan gesekan dasar laut.',
    color: '#818CF8'
  },
  {
    id: 'line_titanium_weave',
    name: 'Senar Titanium Weave',
    price: 7000,
    thickness: 'Tebal',
    pullStrength: 65,
    flexibility: 50,
    biteRateBonus: -0.10,
    description: 'Senar anyaman titanium super tebal tahan putus menghadapi ikan monster.',
    color: '#475569'
  }
];

export const HOOKS = [
  {
    id: 'hook_iron',
    name: 'Kail Besi',
    price: 0,
    highTierChance: 0,
    bigSizeChance: 0,
    description: 'Kail besi standar untuk memancing harian.',
    color: '#71717A'
  },
  {
    id: 'hook_steel_barbed',
    name: 'Kail Baja Barbed',
    price: 700,
    highTierChance: 0.05,
    bigSizeChance: 0.08,
    description: 'Kail berikat kait tajam meningkatkan peluang mengait ikan besar.',
    color: '#38BDF8'
  },
  {
    id: 'hook_silver_carved',
    name: 'Kail Perak Berukir',
    price: 2800,
    highTierChance: 0.12,
    bigSizeChance: 0.18,
    description: 'Kail perak berkilauan yang memikat perhatian ikan tier tinggi.',
    color: '#E2E8F0'
  },
  {
    id: 'hook_dragon',
    name: 'Kail Naga',
    price: 9500,
    highTierChance: 0.22,
    bigSizeChance: 0.30,
    description: 'Kail legendaris berbentuk cakar naga penyambar ikan mythical.',
    color: '#EAB308'
  }
];

export const BAITS = [
  {
    id: 'bait_worm',
    name: 'Cacing Segar',
    price: 5,
    targets: ['COMMON', 'UNCOMMON'],
    description: 'Umpan cacing tanah favorit ikan-ikan biasa.',
    color: '#EF4444'
  },
  {
    id: 'bait_shrimp',
    name: 'Udang Laut',
    price: 20,
    targets: ['BEST', 'RARE', 'EPIC'],
    description: 'Udang segar gurih yang memancing ikan kelas menengah hingga rare.',
    color: '#F97316'
  },
  {
    id: 'bait_magic',
    name: 'Umpan Ajaib',
    price: 100,
    targets: ['EPIC', 'LEGEND', 'MYTHOS', 'SECRET'],
    description: 'Umpan racikan berkilauan yang disukai ikan-ikan raksasa & secret.',
    color: '#A855F7'
  }
];

export const BOBBERS = [
  {
    id: 'bobber_cork',
    name: 'Pelampung Gabus',
    price: 0,
    reactionBonus: 0,
    description: 'Pelampung gabus tradisional.',
    color: '#D97706'
  },
  {
    id: 'bobber_bright',
    name: 'Pelampung Cerah',
    price: 400,
    reactionBonus: 0.15,
    description: 'Warna fluoresen terang mempermudah deteksi gigitan (+15% waktu reaksi).',
    color: '#22C55E'
  },
  {
    id: 'bobber_smart',
    name: 'Pelampung Cerdas',
    price: 1800,
    reactionBonus: 0.30,
    description: 'Memberikan sinyal getar saat gigitan melintas (+30% waktu reaksi).',
    color: '#06B6D4'
  },
  {
    id: 'bobber_magic',
    name: 'Pelampung Ajaib',
    price: 6000,
    reactionBonus: 0.50,
    description: 'Pelampung bercahaya gaib memanjangkan durasi hook (+50% waktu reaksi).',
    color: '#EC4899'
  }
];
