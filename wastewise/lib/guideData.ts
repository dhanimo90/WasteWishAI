export interface GuideCategory {
  id: string;
  emoji: string;
  name: string;
  nameId: string;
  color: string;
  description: string;
  descriptionId: string;
  instructions: string[];
  instructionsId: string[];
  acceptedMaterials: string[];
  acceptedMaterialsId: string[];
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: 'plastic',
    emoji: '🧴',
    name: 'Plastic',
    nameId: 'Plastik',
    color: '#52B788',
    description: 'Plastics are sorted by resin code (1–7). Most curbside programs accept #1 PET and #2 HDPE.',
    descriptionId: 'Plastik dikategorikan berdasarkan kode resin (1–7). Sebagian besar program daur ulang menerima PET #1 dan HDPE #2.',
    instructions: [
      'Check the resin code (triangle with number) on the bottom',
      'Rinse containers — remove food residue',
      'Remove caps and labels if required by your local program',
      'Flatten bottles to save space',
      'Place in designated plastic recycling bin',
    ],
    instructionsId: [
      'Periksa kode resin (segitiga dengan angka) di bagian bawah',
      'Bilas wadah — hilangkan sisa makanan',
      'Lepaskan tutup dan label jika diperlukan program daur ulang lokal',
      'Pipihkan botol untuk menghemat ruang',
      'Masukkan ke tempat sampah daur ulang plastik',
    ],
    acceptedMaterials: ['PET bottles (#1)', 'HDPE containers (#2)', 'PP containers (#5)', 'Clean plastic bags (#4)'],
    acceptedMaterialsId: ['Botol PET (#1)', 'Wadah HDPE (#2)', 'Wadah PP (#5)', 'Kantong plastik bersih (#4)'],
  },
  {
    id: 'paper',
    emoji: '📦',
    name: 'Paper & Cardboard',
    nameId: 'Kertas & Kardus',
    color: '#D97706',
    description: 'Paper and cardboard are among the most widely recycled materials. Keep them dry and clean.',
    descriptionId: 'Kertas dan kardus termasuk material yang paling banyak didaur ulang. Jaga agar tetap kering dan bersih.',
    instructions: [
      'Flatten cardboard boxes before recycling',
      'Remove tape, staples, and plastic windows',
      'Keep paper dry — wet paper cannot be recycled',
      'Do not recycle greasy pizza boxes (compost instead)',
      'Bundle newspapers and magazines together',
    ],
    instructionsId: [
      'Pipihkan kotak kardus sebelum daur ulang',
      'Lepaskan selotip, staples, dan jendela plastik',
      'Jaga kertas tetap kering — kertas basah tidak bisa didaur ulang',
      'Jangan daur ulang kotak pizza berminyak (kompos saja)',
      'Ikat koran dan majalah bersama-sama',
    ],
    acceptedMaterials: ['Cardboard', 'Newspapers', 'Magazines', 'Office paper', 'Paper bags'],
    acceptedMaterialsId: ['Kardus', 'Koran', 'Majalah', 'Kertas kantor', 'Kantong kertas'],
  },
  {
    id: 'glass',
    emoji: '🫙',
    name: 'Glass',
    nameId: 'Kaca',
    color: '#3B82F6',
    description: 'Glass is 100% recyclable and can be recycled indefinitely without quality loss.',
    descriptionId: 'Kaca 100% dapat didaur ulang dan bisa didaur ulang tanpa batas tanpa kehilangan kualitas.',
    instructions: [
      'Rinse glass containers thoroughly',
      'Remove lids and caps (recycle separately)',
      'Sort by colour if required (clear, green, brown)',
      'Do not mix with window glass or ceramics',
      'Take to glass bank or curbside collection',
    ],
    instructionsId: [
      'Bilas wadah kaca dengan bersih',
      'Lepaskan tutup dan penutup (daur ulang terpisah)',
      'Sortir berdasarkan warna jika diperlukan (bening, hijau, coklat)',
      'Jangan campur dengan kaca jendela atau keramik',
      'Bawa ke bank kaca atau pengumpulan pinggir jalan',
    ],
    acceptedMaterials: ['Glass bottles', 'Glass jars', 'Glass containers'],
    acceptedMaterialsId: ['Botol kaca', 'Toples kaca', 'Wadah kaca'],
  },
  {
    id: 'metal',
    emoji: '🥫',
    name: 'Metal',
    nameId: 'Logam',
    color: '#6B7280',
    description: 'Metals like aluminium and steel are highly valuable recyclables. Recycling aluminium saves 95% of the energy needed to produce new aluminium.',
    descriptionId: 'Logam seperti aluminium dan baja sangat berharga untuk didaur ulang. Daur ulang aluminium menghemat 95% energi dibanding memproduksi aluminium baru.',
    instructions: [
      'Rinse cans to remove food residue',
      'Crush cans to save collection space',
      'Remove paper labels if possible',
      'Separate aluminium from steel (magnet test: steel sticks)',
      'Take scrap metal to a metal recycling centre',
    ],
    instructionsId: [
      'Bilas kaleng untuk menghilangkan sisa makanan',
      'Hancurkan kaleng untuk menghemat ruang',
      'Lepaskan label kertas jika memungkinkan',
      'Pisahkan aluminium dari baja (tes magnet: baja menempel)',
      'Bawa logam bekas ke pusat daur ulang logam',
    ],
    acceptedMaterials: ['Aluminium cans', 'Steel cans', 'Tin foil', 'Metal lids', 'Scrap metal'],
    acceptedMaterialsId: ['Kaleng aluminium', 'Kaleng baja', 'Foil aluminium', 'Tutup logam', 'Besi bekas'],
  },
  {
    id: 'organic',
    emoji: '🌱',
    name: 'Organic / Food Waste',
    nameId: 'Organik / Sisa Makanan',
    color: '#84CC16',
    description: 'Organic waste can be composted to create nutrient-rich soil amendment, diverting waste from landfill.',
    descriptionId: 'Sampah organik dapat dikompos untuk membuat pupuk tanah kaya nutrisi, mengalihkan sampah dari tempat pembuangan akhir.',
    instructions: [
      'Separate food scraps from non-organic waste',
      'Start a home compost bin or worm farm',
      'Add a mix of green (food) and brown (paper) materials',
      'Keep compost moist but not waterlogged',
      'Use finished compost in garden or donate to community garden',
    ],
    instructionsId: [
      'Pisahkan sisa makanan dari sampah non-organik',
      'Mulai tempat kompos rumahan atau farm cacing',
      'Tambahkan campuran bahan hijau (makanan) dan coklat (kertas)',
      'Jaga kompos tetap lembab tapi tidak tergenang',
      'Gunakan kompos jadi di kebun atau donasikan ke kebun komunitas',
    ],
    acceptedMaterials: ['Fruit & vegetable scraps', 'Coffee grounds', 'Tea bags', 'Eggshells', 'Garden clippings'],
    acceptedMaterialsId: ['Sisa buah & sayuran', 'Ampas kopi', 'Kantong teh', 'Kulit telur', 'Potongan tanaman'],
  },
  {
    id: 'electronic',
    emoji: '📱',
    name: 'Electronic Waste',
    nameId: 'Sampah Elektronik',
    color: '#3B82F6',
    description: 'E-waste contains valuable and hazardous materials. Never place electronics in regular bins.',
    descriptionId: 'Sampah elektronik mengandung material berharga dan berbahaya. Jangan pernah menaruh elektronik di tempat sampah biasa.',
    instructions: [
      'Do NOT place in regular waste or recycling bins',
      'Remove personal data before recycling (factory reset)',
      'Locate nearest e-waste collection point or drop-off',
      'Check manufacturer take-back programs',
      'Donate working devices to charity or refurbishment programs',
    ],
    instructionsId: [
      'JANGAN taruh di tempat sampah biasa atau daur ulang',
      'Hapus data pribadi sebelum daur ulang (reset pabrik)',
      'Temukan titik pengumpulan e-waste terdekat',
      'Periksa program take-back produsen',
      'Donasikan perangkat yang masih berfungsi ke program refurbishment',
    ],
    acceptedMaterials: ['Phones', 'Computers', 'Batteries', 'Chargers', 'Small appliances', 'TVs'],
    acceptedMaterialsId: ['Ponsel', 'Komputer', 'Baterai', 'Charger', 'Peralatan kecil', 'TV'],
  },
];
