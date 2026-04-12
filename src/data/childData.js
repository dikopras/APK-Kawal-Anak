export const childrenData = [
  {
    id: 1,
    name: 'El Maria',
    age: '2 Bulan 15 Hari',
    ageShort: '1 Tahun 3 Bulan',
    photo: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=300&h=300&fit=crop&crop=face',
    ht: 52, wt: 4.6, hc: 37.3,
    htHome: 17, wtHome: 110, hcHome: 37,
    status: 'Gizi Baik',
    statusColor: '#4CAF50',
    gender: 'Perempuan',
    birthDate: '2026-01-26',
    bloodType: 'O+',
    measurements: [
      { date: '2026-04-10', ht: 52, wt: 4.6, hc: 37.3, status: 'baik', clinic: 'Posyandu Melati' },
      { date: '2026-03-10', ht: 50, wt: 4.1, hc: 36.5, status: 'baik', clinic: 'Posyandu Melati' },
      { date: '2026-02-10', ht: 48, wt: 3.5, hc: 35.2, status: 'kurang', clinic: 'PKM Cimahi' },
      { date: '2026-01-27', ht: 45, wt: 3.1, hc: 33.8, status: 'baik', clinic: 'RS Hasan Sadikin' },
    ],
    nutrition: [
      { date: '2026-04-10', type: 'ASI Eksklusif', note: 'Menyusu 8-10x/hari, pertumbuhan baik', status: 'baik' },
      { date: '2026-03-10', type: 'ASI Eksklusif', note: 'Menyusu 7-8x/hari', status: 'baik' },
      { date: '2026-02-10', type: 'ASI Eksklusif', note: 'Menyusu kurang, perlu pendampingan', status: 'kurang' },
    ],
    vaccines: [
      { name: 'Hepatitis B', dose: 'Dosis 1', date: '2026-01-27', clinic: 'RS Hasan Sadikin', completed: true },
      { name: 'BCG', dose: 'Dosis 1', date: '2026-02-26', clinic: 'Posyandu Melati', completed: true },
      { name: 'DPT', dose: 'Dosis 1', date: '2026-03-26', clinic: 'Posyandu Melati', completed: true },
      { name: 'Polio', dose: 'Dosis 1', date: '2026-03-26', clinic: 'Posyandu Melati', completed: true },
      { name: 'Polio', dose: 'Dosis 2', date: null, clinic: null, completed: false },
      { name: 'DPT', dose: 'Dosis 2', date: null, clinic: null, completed: false },
      { name: 'MMR', dose: 'Dosis 1', date: null, clinic: null, completed: false },
    ],
    growthData: {
      labels: ['Lahir', '1 Bln', '2 Bln', '3 Bln'],
      weight: [3.1, 3.5, 4.1, 4.6],
      height: [45, 48, 50, 52],
      weightRef: [3.2, 4.2, 5.1, 5.8],
      heightRef: [46, 50, 54, 57],
    }
  },
  {
    id: 2,
    name: 'Arya Putra',
    age: '8 Bulan 3 Hari',
    ageShort: '8 Bulan',
    photo: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=300&h=300&fit=crop&crop=face',
    ht: 68, wt: 7.8, hc: 43.5,
    htHome: 68, wtHome: 7800, hcHome: 43,
    status: 'Gizi Baik',
    statusColor: '#4CAF50',
    gender: 'Laki-laki',
    birthDate: '2025-08-08',
    bloodType: 'A+',
    measurements: [
      { date: '2026-04-05', ht: 68, wt: 7.8, hc: 43.5, status: 'baik', clinic: 'Posyandu Dahlia' },
      { date: '2026-03-05', ht: 66, wt: 7.2, hc: 42.8, status: 'baik', clinic: 'Posyandu Dahlia' },
      { date: '2026-02-05', ht: 63, wt: 6.5, hc: 41.5, status: 'baik', clinic: 'Posyandu Dahlia' },
      { date: '2026-01-05', ht: 60, wt: 5.8, hc: 40.2, status: 'kurang', clinic: 'PKM Bandung' },
    ],
    nutrition: [
      { date: '2026-04-05', type: 'MPASI + ASI', note: 'MPASI 3x, ASI 4x/hari, berat naik baik', status: 'baik' },
      { date: '2026-03-05', type: 'MPASI + ASI', note: 'Mulai MPASI bubur saring, ASI lancar', status: 'baik' },
      { date: '2026-02-05', type: 'ASI Eksklusif', note: 'Persiapan MPASI bulan depan', status: 'baik' },
    ],
    vaccines: [
      { name: 'Hepatitis B', dose: 'Dosis 1', date: '2025-08-09', clinic: 'RS Borromeus', completed: true },
      { name: 'BCG', dose: 'Dosis 1', date: '2025-09-08', clinic: 'Posyandu Dahlia', completed: true },
      { name: 'DPT', dose: 'Dosis 1', date: '2025-10-08', clinic: 'Posyandu Dahlia', completed: true },
      { name: 'DPT', dose: 'Dosis 2', date: '2025-12-08', clinic: 'Posyandu Dahlia', completed: true },
      { name: 'Polio', dose: 'Dosis 1', date: '2025-10-08', clinic: 'Posyandu Dahlia', completed: true },
      { name: 'Polio', dose: 'Dosis 2', date: '2025-12-08', clinic: 'Posyandu Dahlia', completed: true },
      { name: 'DPT', dose: 'Dosis 3', date: null, clinic: null, completed: false },
      { name: 'Polio', dose: 'Dosis 3', date: null, clinic: null, completed: false },
      { name: 'MMR', dose: 'Dosis 1', date: null, clinic: null, completed: false },
    ],
    growthData: {
      labels: ['Lahir', '2 Bln', '4 Bln', '6 Bln', '8 Bln'],
      weight: [3.3, 5.0, 6.2, 7.0, 7.8],
      height: [49, 54, 60, 64, 68],
      weightRef: [3.3, 5.2, 6.7, 7.9, 8.6],
      heightRef: [50, 56, 62, 66, 70],
    }
  }
];

export const momProfile = {
  name: 'Sarah Grace Phill',
  role: 'Ibu 2 Anak',
  uid: 'LK45194405',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  cover: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=600&h=300&fit=crop',
  email: 'sarah.grace@email.com',
  phone: '+62 812 3456 7890',
  howYouAre: 'Perasaan hari ini sangat baik! 😊',
  symptoms: ['Sedikit lelah', 'Nyeri punggung ringan'],
};

export const vaccineTypes = [
  { name: 'Hepatitis B', color: '#E8DEF8', icon: 'ri-shield-cross-line', totalDoses: 3 },
  { name: 'BCG', color: '#D4E8D0', icon: 'ri-heart-pulse-line', totalDoses: 1 },
  { name: 'DPT', color: '#F5C6D0', icon: 'ri-syringe-line', totalDoses: 3 },
  { name: 'Polio', color: '#F5E6A3', icon: 'ri-drop-line', totalDoses: 4 },
  { name: 'MMR', color: '#D0E8F5', icon: 'ri-capsule-line', totalDoses: 2 },
];

export const journalEntries = [
  { date: '2026-04-11', mood: '😊', note: 'Tidur nyenyak semalam, bayi rewel sedikit pagi ini. ASI lancar.', category: 'Baik' },
  { date: '2026-04-10', mood: '😐', note: 'Agak kelelahan, bayi demam ringan setelah imunisasi. Sudah minum obat.', category: 'Cukup' },
  { date: '2026-04-09', mood: '😊', note: 'Hari yang menyenangkan! Bayi mulai bisa tengkurap sendiri.', category: 'Baik' },
  { date: '2026-04-08', mood: '😟', note: 'Nyeri punggung cukup mengganggu, perlu istirahat lebih.', category: 'Kurang' },
  { date: '2026-04-07', mood: '😊', note: 'Posyandu bulanan, berat bayi naik! Alhamdulillah.', category: 'Baik' },
];
