export const demographyData = {
  total: 9703,
  male: 4882,
  female: 4821,
  households: 2455,
  femaleHouseholds: 624,
  unemployed: 355,
  rwDistribution: [
    { rw: "RW 01 (Cigintung)", count: 1650 },
    { rw: "RW 02 (Pasar)", count: 1820 },
    { rw: "RW 03 (Tagog)", count: 1610 },
    { rw: "RW 04 (Gudang)", count: 1540 },
    { rw: "RW 05 (Mandorbas)", count: 1480 },
    { rw: "RW 06 (Warungjati)", count: 1603 }
  ],
  /* Authentic APM & Education statistics from Indeks Desa 2026 Questionnaire */
  educationStats: [
    { level: "PAUD / TK (Usia 3-6 Thn)", totalAgeGroup: 690, enrolled: 277, apm: 40.1 },
    { level: "SD / MI / Sederajat (Usia 7-12 Thn)", totalAgeGroup: 902, enrolled: 877, apm: 97.2 },
    { level: "SMP / MTs / Sederajat (Usia 13-15 Thn)", totalAgeGroup: 591, enrolled: 570, apm: 96.4 },
    { level: "SMA / SMK / MA (Usia 16-18 Thn)", totalAgeGroup: 513, enrolled: 460, apm: 89.7 }
  ],
  ageGroup: [
    { range: "0 - 6 Tahun (Balita & PAUD)", count: 690, percentage: 7.1 },
    { range: "7 - 12 Tahun (Usia SD)", count: 902, percentage: 9.3 },
    { range: "13 - 15 Tahun (Usia SMP)", count: 591, percentage: 6.1 },
    { range: "16 - 18 Tahun (Usia SMA)", count: 513, percentage: 5.3 },
    { range: "19 - 59 Tahun (Usia Produktif)", count: 5664, percentage: 58.4 },
    { range: ">= 60 Tahun (Lansia)", count: 801, percentage: 8.3 }
  ],
  jobs: [
    { job: "Petani / Pekebun", count: 3250 },
    { job: "Wiraswasta / Pedagang Pasar", count: 2100 },
    { job: "Karyawan Swasta / Industri", count: 1850 },
    { job: "PNS / Tenaga Medis / Perangkat Desa", count: 480 },
    { job: "Pelajar / Mahasiswa", count: 1672 },
    { job: "Lainnya / Pengangguran Terbuka", count: 351 }
  ]
};

export const apbdData = {
  year: 2026,
  padesUsaha: "Rp 130.000.000",
  pades2024: "Rp 160.750.000",
  modalBumdes: "Rp 70.000.000",
  revenue: [
    { source: "Dana Desa (APBN Kemendesa)", amount: "Rp 1.120.000.000" },
    { source: "Alokasi Dana Desa (ADD Kab. Bandung Barat)", amount: "Rp 680.000.000" },
    { source: "Hasil Usaha Pendapatan Asli Desa (PADes)", amount: "Rp 130.000.000" },
    { source: "Bagi Hasil Pajak & Retribusi Daerah", amount: "Rp 95.000.000" }
  ],
  expenditure: [
    { sector: "Penyelenggaraan Pemerintahan Desa", amount: "Rp 540.000.000", percentage: 28 },
    { sector: "Pelaksanaan Pembangunan Desa (Jalan & Drainase)", amount: "Rp 850.000.000", percentage: 44 },
    { sector: "Pembinaan Kemasyarakatan", amount: "Rp 210.000.000", percentage: 11 },
    { sector: "Pemberdayaan Masyarakat & Penyertaan Modal BUMDes", amount: "Rp 260.000.000", percentage: 13 },
    { sector: "Penanggulangan Bencana & Darurat", amount: "Rp 80.000.000", percentage: 4 }
  ]
};

export const idmData = {
  status: "Desa Ciptagumati",
  year: 2026,
  skorTotal: 0.885,
  dimensi: [
    { name: "Indeks Ketahanan Sosial (IKS)", score: 0.91, status: "Sangat Baik" },
    { name: "Indeks Ketahanan Ekonomi (IKE)", score: 0.84, status: "Baik" },
    { name: "Indeks Ketahanan Lingkungan (IKL)", score: 0.90, status: "Sangat Baik" }
  ]
};
