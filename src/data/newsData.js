export const defaultNewsList = [
  {
    id: 1,
    title: "Pemdes Ciptagumati Optimalkan Pelayanan Kesehatan Bersama RSUD Cikalongwetan",
    category: "Kesehatan & Pelayanan",
    date: "20 Juli 2026",
    author: "Sekretaris Desa",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600",
    excerpt: "Pemerintah Desa Ciptagumati mempererat sinergi dengan RSUD Cikalongwetan guna memastikan seluruh warga mendapat akses kesehatan yang cepat dan terjangkau...",
    content: "Keberadaan RSUD Cikalongwetan di wilayah Desa Ciptagumati memberikan kemudahan akses bagi warga sekitar dalam memperoleh fasilitas medis berstandar tinggi."
  },
  {
    id: 2,
    title: "Peringatan Sejarah Pemekaran Desa Ciptagumati Berdiri Sejak 1982",
    category: "Sejarah & Budaya",
    date: "05 Oktober 2025",
    author: "Tim Humas Desa",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600",
    excerpt: "Desa Ciptagumati merayakan perjalanan sejarah sejak resmi dimekarkan dari Desa Cikalong pada tahun 1982 dan terus mengokohkan pelayanan pembangunan bagi masyarakat...",
    content: "Nama CIPTAGUMATI yang berawal dari 6 Kampung/RW (Cigintung, Pasar, Tagog, Gudang, Mandorbas, Warungjati) menjadi simbol kebanggaan dan kehormatan bersama."
  },
  {
    id: 3,
    title: "Pelatihan Digitalisasi Layanan Administrasi untuk Warga 6 RW Desa Ciptagumati",
    category: "Teknologi & Digital",
    date: "12 Juni 2026",
    author: "Tim IT Desa",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600",
    excerpt: "Kepala Desa Tedi Irawan membuka kegiatan sosialisasi pelayanan surat keterangan berbasis digital demi mempercepat pengurusan administrasi warga...",
    content: "Transformasi desa digital terus diakselerasi agar warga RW 01 hingga RW 06 dapat merasakan kemudahan layanan publik."
  }
];

export const announcementList = [
  {
    id: 101,
    title: "Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) Ciptagumati 2027",
    date: "15 Agustus 2026",
    location: "Aula Kantor Desa Ciptagumati (Gudang RW 04)",
    important: true
  },
  {
    id: 102,
    title: "Jadwal Pelayanan Posyandu Serentak Wilayah RW 01 - RW 06",
    date: "08 Agustus 2026",
    location: "Posyandu Mawar Desa Ciptagumati",
    important: false
  }
];

// Helper Functions for Dynamic Data Sync
export function getStoredNews() {
  const saved = localStorage.getItem('ciptagumati_news');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return defaultNewsList;
    }
  }
  return defaultNewsList;
}

export function saveStoredNews(list) {
  localStorage.setItem('ciptagumati_news', JSON.stringify(list));
}

export const newsList = getStoredNews();
