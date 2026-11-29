export type SectionId = 'beranda' | 'misteri' | 'lapisan' | 'rancang' | 'kuis';

export type ModuleKey = 'misteri' | 'lapisan' | 'rancang' | 'kuis';

export interface ModuleMenuItem {
  id: ModuleKey;
  number: string;
  title: string;
  subtitle: string;
  stemFocus: string;
  duration: string;
}

export const MODULE_MENU: ModuleMenuItem[] = [
  {
    id: 'misteri',
    number: '01',
    title: 'Misteri Air Keruh',
    subtitle: 'Selidiki sampel air sungai di belakang sekolah dan temukan sumber pencemarannya.',
    stemFocus: 'Sains · Indikator Pencemaran',
    duration: '5 menit',
  },
  {
    id: 'lapisan',
    number: '02',
    title: 'Kenali Lapisan Filter',
    subtitle: 'Pelajari ukuran pori, mekanisme kerja, dan harga bahan penyaring murah.',
    stemFocus: 'Sains & Teknologi · Filtrasi',
    duration: '6 menit',
  },
  {
    id: 'rancang',
    number: '03',
    title: 'Rancang Filtermu',
    subtitle: 'Susun lapisan filter di dalam botol, tuang air keruh, dan uji hasilnya secara langsung.',
    stemFocus: 'Rekayasa & Matematika · Desain',
    duration: '8 menit',
  },
  {
    id: 'kuis',
    number: '04',
    title: 'Kuis Air Jernih',
    subtitle: 'Uji pemahamanmu tentang pencemaran air dan prinsip kerja penjernihan air.',
    stemFocus: 'Evaluasi · IPA Kelas VII',
    duration: '5 menit',
  },
];

// ==========================================
// BAGIAN 1: MISTERI AIR KERUH
// ==========================================

export interface RiverClue {
  id: string;
  zoneLabel: string;
  location: string;
  observation: string;
  sampleMetrics: {
    kekeruhan: string;
    bau: string;
    ph: string;
    temuanMikro: string;
  };
  pollutantCategory: 'Fisika' | 'Kimia' | 'Biologi';
  sourceCause: string;
}

export const RIVER_CLUES: RiverClue[] = [
  {
    id: 'hulu',
    zoneLabel: 'Titik A',
    location: 'Aliran Hulu Dekat Lahan Pertanian',
    observation:
      'Air berwarna cokelat kekuningan pekat terutama setelah hujan turun. Banyak partikel tanah terbawa arus dan mengendap di dasar botol sampel.',
    sampleMetrics: {
      kekeruhan: '190 NTU (Sangat Keruh)',
      bau: 'Bau tanah basah',
      ph: '6,8 (Netral)',
      temuanMikro: 'Butiran lumpur & pasir halus',
    },
    pollutantCategory: 'Fisika',
    sourceCause: 'Erosi tanah dan aliran lumpur terbawa air hujan',
  },
  {
    id: 'kantin',
    zoneLabel: 'Titik B',
    location: 'Saluran Pembuangan Kantin & Pemukiman',
    observation:
      'Terlihat lapisan busa tipis dan kilap minyak di permukaan air. Tercium bau menyengat seperti telur busuk dan sisa sabun.',
    sampleMetrics: {
      kekeruhan: '145 NTU (Keruh)',
      bau: 'Menyengat (H₂S & deterjen)',
      ph: '8,7 (Basa lemah)',
      temuanMikro: 'Senyawa surfaktan & fosfat terlarut',
    },
    pollutantCategory: 'Kimia',
    sourceCause: 'Limbah cair deterjen pencuci piring dan minyak dapur',
  },
  {
    id: 'tepi',
    zoneLabel: 'Titik C',
    location: 'Tumpukan Sampah Organik di Tepi Sungai',
    observation:
      'Daun membusuk dan sisa makanan menumpuk di pinggir sungai. Di bawah mikroskop sederhana tampak banyak bakteri dan protozoa bergerak aktif.',
    sampleMetrics: {
      kekeruhan: '165 NTU (Keruh)',
      bau: 'Bau busuk menyengat',
      ph: '5,7 (Sedikit asam)',
      temuanMikro: 'Bakteri E. coli & protozoa',
    },
    pollutantCategory: 'Biologi',
    sourceCause: 'Pembusukan limbah organik yang memicu pertumbuhan bakteri',
  },
  {
    id: 'belakang',
    zoneLabel: 'Titik D (Lokasi Utama)',
    location: 'Sungai Tepat di Belakang Sekolah',
    observation:
      'Campuran seluruh aliran hulu, saluran kantin, dan tumpukan sampah. Air berwarna cokelat keruh, berbau tak sedap, dan banyak serpihan plastik kecil.',
    sampleMetrics: {
      kekeruhan: '185 NTU (Tidak Layak)',
      bau: 'Bau busuk + kimia',
      ph: '5,8 (Agak asam)',
      temuanMikro: 'Lumpur, deterjen, bakteri, daun',
    },
    pollutantCategory: 'Fisika',
    sourceCause: 'Akumulasi pencemar fisik, kimia, dan biologi secara bersamaan',
  },
];

export interface MysteryQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctId: string;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export const MYSTERY_CASES: MysteryQuestion[] = [
  {
    id: 'case-1',
    prompt:
      'Air di belakang sekolah berwarna cokelat pekat dan menyisakan endapan lumpur saat didiamkan. Perubahan warna dan kekeruhan termasuk indikator pencemaran...',
    options: [
      { id: 'fisika', label: 'Parameter Fisika' },
      { id: 'kimia', label: 'Parameter Kimia' },
      { id: 'biologi', label: 'Parameter Biologi' },
    ],
    correctId: 'fisika',
    feedbackCorrect:
      'Tepat! Warna, bau, rasa, suhu, dan kekeruhan (endapan) adalah parameter fisika kualitas air.',
    feedbackWrong:
      'Kurang tepat. Sifat yang dapat diamati indra seperti kekeruhan, warna, dan endapan termasuk parameter fisika.',
  },
  {
    id: 'case-2',
    prompt:
      'Sampel dari Titik B memiliki pH 8,7 dan busa sisa deterjen dari saluran cuci. Perubahan pH dan zat terlarut tersebut termasuk indikator pencemaran...',
    options: [
      { id: 'fisika', label: 'Parameter Fisika' },
      { id: 'kimia', label: 'Parameter Kimia' },
      { id: 'biologi', label: 'Parameter Biologi' },
    ],
    correctId: 'kimia',
    feedbackCorrect:
      'Benar! Derajat keasaman (pH), oksigen terlarut, serta kandungan bahan kimia seperti fosfat deterjen adalah parameter kimia.',
    feedbackWrong:
      'Belum tepat. Nilai pH dan kandungan zat kimia terlarut seperti deterjen diukur sebagai parameter kimia.',
  },
  {
    id: 'case-3',
    prompt:
      'Berdasarkan temuan di Titik C, keberadaan bakteri E. coli akibat sampah organik yang membusuk merupakan indikator pencemaran...',
    options: [
      { id: 'fisika', label: 'Parameter Fisika' },
      { id: 'kimia', label: 'Parameter Kimia' },
      { id: 'biologi', label: 'Parameter Biologi' },
    ],
    correctId: 'biologi',
    feedbackCorrect:
      'Betul! Keberadaan mikroorganisme patogen seperti bakteri E. coli atau protozoa merupakan indikator pencemaran biologi.',
    feedbackWrong:
      'Coba lagi. Mikroorganisme hidup di dalam air seperti bakteri termasuk indikator biologi.',
  },
];

// ==========================================
// BAGIAN 2: KENALI LAPISAN FILTER
// ==========================================

export type MaterialId = 'kerikil' | 'pasir_kasar' | 'ijuk' | 'pasir_halus' | 'arang' | 'kapas';

export interface FilterMaterial {
  id: MaterialId;
  name: string;
  shortName: string;
  cost: number;
  poreSizeLabel: string;
  poreRank: number; // 1 = terbesar (paling atas), 5 = terkecil (paling bawah)
  mechanism: string;
  mechanismType: 'Penyaringan Mekanis' | 'Adsorpsi Kimiawi' | 'Penyaringan Akhir';
  traps: string[];
  colorHex: string;
  patternType: 'pebbles' | 'coarse_sand' | 'fiber' | 'fine_sand' | 'charcoal' | 'cotton';
  recommendedPosition: string;
  whyItMatters: string;
}

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'kerikil',
    name: 'Kerikil & Batu Kecil',
    shortName: 'Kerikil',
    cost: 500,
    poreSizeLabel: 'Pori Besar (2 – 10 mm)',
    poreRank: 1,
    mechanism:
      'Menahan kotoran berukuran besar seperti daun, ranting, dan serpihan plastik sekaligus memecah aliran air agar merata dan tidak merusak lapisan di bawahnya.',
    mechanismType: 'Penyaringan Mekanis',
    traps: ['Daun & ranting', 'Serpihan sampah besar', 'Gumpalan lumpur kasar'],
    colorHex: '#94A3B8',
    patternType: 'pebbles',
    recommendedPosition: 'Lapisan Paling Atas (Tahap 1)',
    whyItMatters:
      'Jika kerikil tidak diletakkan di atas, kotoran besar langsung menyumbat pasir halus atau kapas sehingga air berhenti mengalir.',
  },
  {
    id: 'ijuk',
    name: 'Ijuk / Sabut Kelapa',
    shortName: 'Ijuk',
    cost: 500,
    poreSizeLabel: 'Serat Sedang (0,5 – 2 mm)',
    poreRank: 2,
    mechanism:
      'Serat alami yang kuat menyaring partikel tersuspensi berukuran sedang dan berfungsi sebagai penyekat antar-lapisan agar butiran pasir tidak bercampur dengan kerikil.',
    mechanismType: 'Penyaringan Mekanis',
    traps: ['Sisa lumut & daun kecil', 'Partikel sedimen sedang', 'Mencegah lapisan tercampur'],
    colorHex: '#574232',
    patternType: 'fiber',
    recommendedPosition: 'Di bawah kerikil atau sebagai penyekat',
    whyItMatters:
      'Bahan ini murah, mudah didapat di sekitar sekolah/desa, dan menjaga struktur lapisan tetap rapi saat air mengalir.',
  },
  {
    id: 'pasir_kasar',
    name: 'Pasir Kasar',
    shortName: 'Pasir Kasar',
    cost: 800,
    poreSizeLabel: 'Pori Sedang (0,5 – 1,5 mm)',
    poreRank: 2,
    mechanism:
      'Menangkap butiran tanah dan endapan kasar yang lolos dari lapisan kerikil sebelum air memasuki lapisan pasir halus.',
    mechanismType: 'Penyaringan Mekanis',
    traps: ['Pasir bawaan sungai', 'Endapan lumpur sedang'],
    colorHex: '#D6B88D',
    patternType: 'coarse_sand',
    recommendedPosition: 'Lapisan Atas–Tengah',
    whyItMatters:
      'Menjadi jembatan ukuran pori antara kerikil yang besar dan pasir halus yang sangat rapat.',
  },
  {
    id: 'pasir_halus',
    name: 'Pasir Halus (Silika)',
    shortName: 'Pasir Halus',
    cost: 1000,
    poreSizeLabel: 'Pori Kecil (0,1 – 0,4 mm)',
    poreRank: 3,
    mechanism:
      'Celah antar-butirannya sangat rapat sehingga efektif menyaring partikel lumpur halus yang menjadi penyebab utama air sungai terlihat keruh kecokelatan.',
    mechanismType: 'Penyaringan Mekanis',
    traps: ['Lumpur halus penyebab keruh', 'Partikel tanah koloid besar'],
    colorHex: '#E8D5B5',
    patternType: 'fine_sand',
    recommendedPosition: 'Lapisan Tengah',
    whyItMatters:
      'Tanpa pasir halus, kekeruhan air hanya turun sedikit karena partikel lumpur kecil masih bisa lewat.',
  },
  {
    id: 'arang',
    name: 'Arang Aktif / Arang Kayu',
    shortName: 'Arang',
    cost: 2000,
    poreSizeLabel: 'Mikropori (Skala Molekul)',
    poreRank: 4,
    mechanism:
      'Bekerja melalui proses ADSORPSI: permukaan arang memiliki jutaan pori mikro yang menarik dan mengikat molekul penyebab bau busuk, warna kuning, serta sisa zat kimia deterjen.',
    mechanismType: 'Adsorpsi Kimiawi',
    traps: ['Bau busuk (gas H₂S)', 'Zat kimia & sisa deterjen', 'Zat pewarna terlarut'],
    colorHex: '#1E293B',
    patternType: 'charcoal',
    recommendedPosition: 'Lapisan Tengah–Bawah',
    whyItMatters:
      'Pasir dan kerikil tidak bisa menghilangkan bau! Hanya arang yang dapat menyerap molekul bau dan racun kimia terlarut.',
  },
  {
    id: 'kapas',
    name: 'Kapas / Kain Kasa / Spons',
    shortName: 'Kapas',
    cost: 1000,
    poreSizeLabel: 'Pori Mikro Halus (< 0,1 mm)',
    poreRank: 5,
    mechanism:
      'Menjadi penyaring akhir tepat di mulut botol agar debu arang yang berwarna hitam serta sisa partikel mikro tidak ikut menetes ke dalam wadah penampung.',
    mechanismType: 'Penyaringan Akhir',
    traps: ['Serbuk halus arang', 'Sisa kekeruhan mikro', 'Penahan lapisan atas'],
    colorHex: '#F1F5F9',
    patternType: 'cotton',
    recommendedPosition: 'Lapisan Paling Bawah (Leher Botol)',
    whyItMatters:
      'Jika diletakkan di paling atas, kapas akan mampet dalam hitungan detik oleh lumpur. Di bagian bawah, kapas membuat hasil tetesan menjadi bening.',
  },
];

// ==========================================
// BAGIAN 3: SIMULATOR RANCANG FILTERMU
// ==========================================

export interface SimulationResult {
  turbidityNTU: number; // Awal 185 NTU, Target <= 15 NTU
  odorReductionPct: number; // Awal 0%, Target >= 80%
  phLevel: number; // Awal 5.8, Target 6.5 - 7.5
  flowStatus: 'Lancar' | 'Lambat' | 'Tersumbat (Mampet)';
  totalCost: number; // Target <= Rp 10.000
  passedAllTargets: boolean;
  clarityGrade: 'Jernih Baik' | 'Agak Keruh' | 'Masih Keruh' | 'Gagal (Tersumbat)';
  waterColorHex: string;
  feedbackTitle: string;
  feedbackMessages: string[];
  layerDiagnostics: {
    slotIndex: number;
    materialId: MaterialId;
    status: 'optimal' | 'warning' | 'clogged';
    note: string;
  }[];
}

export function evaluateFilterDesign(layersTopToBottom: MaterialId[]): SimulationResult {
  const totalCost = layersTopToBottom.reduce((sum, id) => {
    const mat = FILTER_MATERIALS.find((m) => m.id === id);
    return sum + (mat ? mat.cost : 0);
  }, 0);

  if (layersTopToBottom.length === 0) {
    return {
      turbidityNTU: 185,
      odorReductionPct: 0,
      phLevel: 5.8,
      flowStatus: 'Lancar',
      totalCost: 0,
      passedAllTargets: false,
      clarityGrade: 'Masih Keruh',
      waterColorHex: '#8C6D46',
      feedbackTitle: 'Belum Ada Lapisan Penyaring',
      feedbackMessages: ['Tambahkan minimal 3 lapisan bahan dari daftar bahan di sebelah kiri untuk mulai menguji filtermu.'],
      layerDiagnostics: [],
    };
  }

  const hasKerikil = layersTopToBottom.includes('kerikil');
  const hasPasirHalus = layersTopToBottom.includes('pasir_halus');
  const hasPasirKasar = layersTopToBottom.includes('pasir_kasar');
  const hasIjuk = layersTopToBottom.includes('ijuk');
  const hasArang = layersTopToBottom.includes('arang');
  const hasKapas = layersTopToBottom.includes('kapas');

  const topMaterial = layersTopToBottom[0];
  const bottomMaterial = layersTopToBottom[layersTopToBottom.length - 1];

  // Check clogging: fine pore material placed at the very top without coarse pre-filter
  let clogged = false;
  if (topMaterial === 'kapas' || (topMaterial === 'pasir_halus' && !hasKerikil && !hasIjuk && !hasPasirKasar)) {
    clogged = true;
  }

  // Evaluate sequence ordering (should generally increase in poreRank from top to bottom)
  let orderPenalty = 0;
  const layerDiagnostics: SimulationResult['layerDiagnostics'] = layersTopToBottom.map((id, idx) => {
    const mat = FILTER_MATERIALS.find((m) => m.id === id)!;
    const prevMat = idx > 0 ? FILTER_MATERIALS.find((m) => m.id === layersTopToBottom[idx - 1])! : null;

    if (idx === 0 && id === 'kapas') {
      return {
        slotIndex: idx,
        materialId: id,
        status: 'clogged',
        note: 'Kapas berada di paling atas! Lumpur langsung menyumbat pori-porinya.',
      };
    }
    if (idx === 0 && id === 'pasir_halus' && layersTopToBottom.length > 1) {
      orderPenalty += 18;
      return {
        slotIndex: idx,
        materialId: id,
        status: 'warning',
        note: 'Pasir halus di bagian teratas cepat kotor karena belum ada penyaring kasar.',
      };
    }
    if (prevMat && mat.poreRank < prevMat.poreRank) {
      orderPenalty += 12;
      return {
        slotIndex: idx,
        materialId: id,
        status: 'warning',
        note: `${mat.shortName} berpori lebih besar daripada ${prevMat.shortName} di atasnya; urutan kasar ke halus terbalik.`,
      };
    }
    return {
      slotIndex: idx,
      materialId: id,
      status: 'optimal',
      note: `${mat.shortName} bekerja sesuai ukuran pori pada posisi ini.`,
    };
  });

  // Calculate Turbidity (start 185 NTU)
  let turbidity = 185;
  if (hasKerikil) turbidity -= 35;
  if (hasIjuk) turbidity -= 25;
  if (hasPasirKasar) turbidity -= 35;
  if (hasPasirHalus) turbidity -= 55;
  if (hasArang) turbidity -= 22;
  if (hasKapas) turbidity -= 20;

  // Bonus synergy when coarse -> fine -> charcoal -> cotton
  if (hasKerikil && hasPasirHalus && hasKapas && !clogged && orderPenalty === 0) {
    turbidity -= 12;
  }

  // Penalty if charcoal is at the bottom without cotton/sand underneath (black charcoal dust leaks!)
  let charcoalLeak = false;
  const arangIdx = layersTopToBottom.indexOf('arang');
  if (hasArang && arangIdx === layersTopToBottom.length - 1) {
    charcoalLeak = true;
    turbidity += 28;
  }

  turbidity = Math.max(6, Math.min(185, turbidity + orderPenalty));

  // Odor reduction (start 0%)
  let odorReduction = 8;
  if (hasIjuk) odorReduction += 10;
  if (hasPasirHalus) odorReduction += 12;
  if (hasArang) odorReduction += 62;
  if (hasKapas) odorReduction += 5;
  odorReduction = Math.min(96, Math.max(5, odorReduction - Math.round(orderPenalty * 0.4)));

  // pH stabilization (start 5.8)
  let phLevel = 5.8;
  if (hasArang) phLevel += 0.9;
  if (hasKerikil) phLevel += 0.2;
  if (hasPasirHalus || hasPasirKasar) phLevel += 0.1;
  phLevel = Number(Math.min(7.3, phLevel).toFixed(1));

  // Flow rate
  let flowStatus: SimulationResult['flowStatus'] = 'Lancar';
  if (clogged) {
    flowStatus = 'Tersumbat (Mampet)';
  } else if (orderPenalty > 15 || layersTopToBottom.filter((l) => l === 'kapas').length > 1) {
    flowStatus = 'Lambat';
  }

  const feedbackMessages: string[] = [];

  if (clogged) {
    feedbackMessages.push(
      'Filter tersumbat! Bahan berpori sangat rapat (kapas/pasir halus) tidak boleh diletakkan paling atas karena langsung tertutup lumpur sungai.'
    );
  }
  if (!hasArang) {
    feedbackMessages.push(
      'Belum ada Arang Aktif: bau menyengat dan sisa zat kimia deterjen dari saluran kantin tidak dapat diserap (adsorpsi).'
    );
  }
  if (charcoalLeak) {
    feedbackMessages.push(
      'Arang diletakkan paling bawah tanpa kapas atau kain penahan, sehingga serbuk hitam arang ikut turun ke gelas penampung.'
    );
  }
  if (!hasPasirHalus && !hasPasirKasar) {
    feedbackMessages.push(
      'Belum ada lapisan pasir untuk menyaring partikel lumpur halus penyebab warna air keruh.'
    );
  }
  if (bottomMaterial !== 'kapas' && hasKapas) {
    feedbackMessages.push(
      'Tip: Posisikan kapas di bagian paling bawah (leher botol) agar bertindak sebagai penyaring akhir.'
    );
  }
  if (totalCost > 10000) {
    feedbackMessages.push(
      `Biaya bahan (Rp${totalCost.toLocaleString('id-ID')}) melebihi batas anggaran Rp10.000.`
    );
  }
  if (layersTopToBottom.length < 3) {
    feedbackMessages.push('Tambahkan minimal 3–4 jenis bahan agar penyaringan bertingkat bekerja maksimal.');
  }

  const passedAllTargets =
    !clogged &&
    !charcoalLeak &&
    turbidity <= 15 &&
    odorReduction >= 80 &&
    phLevel >= 6.5 &&
    phLevel <= 7.5 &&
    totalCost <= 10000 &&
    layersTopToBottom.length >= 3;

  let clarityGrade: SimulationResult['clarityGrade'] = 'Masih Keruh';
  let waterColorHex = '#8C6D46';
  let feedbackTitle = 'Perlu Perbaikan Desain Filter';

  if (clogged) {
    clarityGrade = 'Gagal (Tersumbat)';
    waterColorHex = '#78583A';
    feedbackTitle = 'Aliran Tersumbat di Lapisan Atas';
  } else if (passedAllTargets) {
    clarityGrade = 'Jernih Baik';
    waterColorHex = '#BAE6FD';
    feedbackTitle = 'Misi Berhasil! Air Keluar Jernih & Tidak Berbau';
    feedbackMessages.unshift(
      'Susunan lapisan dari pori besar ke pori kecil + arang aktif berhasil menyaring lumpur dan mengadsorpsi bau secara efektif dengan biaya terjangkau!'
    );
  } else if (turbidity <= 35 && !charcoalLeak) {
    clarityGrade = 'Agak Keruh';
    waterColorHex = '#CBD5E1';
    feedbackTitle = 'Air Cukup Berubah, Namun Belum Memenuhi Semua Target';
  } else if (charcoalLeak) {
    clarityGrade = 'Masih Keruh';
    waterColorHex = '#475569';
    feedbackTitle = 'Air Berwarna Kehitaman Karena Serbuk Arang Lolos';
  }

  return {
    turbidityNTU: turbidity,
    odorReductionPct: odorReduction,
    phLevel,
    flowStatus,
    totalCost,
    passedAllTargets,
    clarityGrade,
    waterColorHex,
    feedbackTitle,
    feedbackMessages,
    layerDiagnostics,
  };
}

// ==========================================
// BAGIAN 4: KUIS AIR JERNIH
// ==========================================

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topicTag: 'Indikator Pencemaran',
    question:
      'Siswa mengamati sungai di belakang sekolah dan mendapati airnya berwarna cokelat keruh, berbau menyengat, dan suhunya terasa hangat. Ciri-ciri tersebut merupakan indikator pencemaran berdasarkan parameter...',
    options: ['Parameter Fisika', 'Parameter Kimia', 'Parameter Biologi', 'Parameter Geologi'],
    correctIndex: 0,
    explanation:
      'Parameter fisika meliputi warna, bau, rasa, suhu, dan kekeruhan air yang dapat diamati secara langsung maupun dengan alat ukur fisik.',
  },
  {
    id: 'q2',
    topicTag: 'Pencemaran Kimia & Biologi',
    question:
      'Limbah sisa sabun dan deterjen dari saluran cuci piring kantin masuk ke sungai. Dampak langsung yang dapat dideteksi melalui uji laboratorium kimia adalah...',
    options: [
      'Air menjadi lebih jernih dan dingin',
      'Perubahan nilai pH air dan meningkatnya kadar zat kimia surfaktan/fosfat',
      'Berkurangnya jumlah pasir di dasar sungai',
      'Meningkatnya jumlah batu kerikil di tepi sungai',
    ],
    correctIndex: 1,
    explanation:
      'Deterjen bersifat basa dan mengandung fosfat/surfaktan yang mengubah parameter kimia air (pH dan kadar oksigen terlarut).',
  },
  {
    id: 'q3',
    topicTag: 'Fungsi Lapisan Filter',
    question:
      'Dalam rancangan filter air sederhana dari botol plastik, bahan apakah yang berfungsi utama menghilangkan bau tidak sedap dan menyerap zat kimia terlarut melalui proses adsorpsi?',
    options: ['Kerikil besar', 'Pasir kasar', 'Arang aktif / arang kayu', 'Kapas'],
    correctIndex: 2,
    explanation:
      'Arang aktif memiliki jutaan mikropori yang mengikat molekul bau dan zat kimia terlarut di permukaannya (adsorpsi).',
  },
  {
    id: 'q4',
    topicTag: 'Prinsip Urutan Lapisan',
    question:
      'Mengapa lapisan penyaring disusun berurutan dari bahan berpori besar (kerikil) di bagian atas hingga bahan berpori sangat kecil (kapas) di bagian bawah?',
    options: [
      'Agar botol terlihat lebih berwarna-warni saat dipajang',
      'Agar kotoran besar tertahan lebih dulu sehingga lapisan halus tidak cepat tersumbat',
      'Karena kerikil lebih ringan daripada kapas sehingga mengapung',
      'Supaya air mengalir lebih lambat dan tidak pernah menetes',
    ],
    correctIndex: 1,
    explanation:
      'Penyaringan bertingkat dari pori besar ke kecil mencegah penyumbatan dini (clogging) pada lapisan halus di bagian bawah.',
  },
  {
    id: 'q5',
    topicTag: 'Analisis Masalah Rekayasa',
    question:
      'Kelompok Ani meletakkan kapas tepat di lapisan paling atas, kemudian kerikil di bawahnya. Setelah air sungai keruh dituangkan, air tidak mau mengalir keluar. Mengapa hal ini terjadi?',
    options: [
      'Kapas bereaksi dengan air menghasilkan gas beracun',
      'Pori kapas yang sangat kecil langsung tertutup lumpur kasar dari air sungai',
      'Kerikil menyerap seluruh air hingga habis',
      'Arang tidak bekerja jika tidak dicampur gula',
    ],
    correctIndex: 1,
    explanation:
      'Kapas berpori mikro hanya cocok sebagai penyaring tahap akhir di bagian bawah. Jika ditaruh di atas, lumpur langsung menyumbatnya.',
  },
  {
    id: 'q6',
    topicTag: 'Peran Pasir Halus',
    question:
      'Sebuah filter hanya berisi kerikil dan arang tanpa pasir halus. Hasil tetesan airnya tidak lagi berbau, tetapi masih terlihat agak keruh oleh lumpur. Perbaikan terbaik yang harus dilakukan adalah...',
    options: [
      'Menambahkan lapisan pasir halus di antara kerikil dan arang',
      'Mengganti botol plastik dengan ember logam',
      'Menghilangkan kerikil agar air lebih cepat turun',
      'Menambahkan lebih banyak air sungai keruh',
    ],
    correctIndex: 0,
    explanation:
      'Pasir halus memiliki celah antar-butiran yang rapat untuk menyaring partikel lumpur halus penyebab kekeruhan.',
  },
  {
    id: 'q7',
    topicTag: 'Fungsi Penutup Lapisan',
    question:
      'Setelah air melewati lapisan arang, terkadang air hasil saringan terlihat sedikit kehitaman karena serbuk halus arang ikut terbawa. Bahan yang paling tepat dipasang di bawah arang untuk menahannya adalah...',
    options: ['Batu kali besar', 'Kapas atau kain kasa bersih', 'Sampah daun kering', 'Pupuk kompos'],
    correctIndex: 1,
    explanation:
      'Kapas atau kain kasa di leher botol menahan serbuk halus arang agar tidak lolos ke wadah penampung.',
  },
  {
    id: 'q8',
    topicTag: 'Keamanan Air Hasil Filter',
    question:
      'Air sungai hasil saringan filter sederhana sudah tampak sangat jernih dan tidak berbau. Apakah air tersebut boleh langsung diminum tanpa proses lanjutan?',
    options: [
      'Boleh, karena semua air yang jernih pasti bebas kuman',
      'Tidak boleh, karena filter sederhana belum membunuh bakteri/mikroorganisme; air harus dimasak atau didisinfeksi terlebih dahulu',
      'Boleh, asalkan ditambah garam dapur secukupnya',
      'Tidak boleh, karena air harus dibuang kembali ke sungai',
    ],
    correctIndex: 1,
    explanation:
      'Penyaringan fisik & arang belum menghilangkan bakteri mikroskopis seperti E. coli. Air harus direbus hingga mendidih (atau didisinfeksi) sebelum aman diminum.',
  },
];
