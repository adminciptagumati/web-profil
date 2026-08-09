import logoDesa from '../assets/logo-desa.png';
import kadesImg from '../assets/kades.jpeg';
import heroImg from '../assets/hero.png';
import visiImg from '../assets/Visidesa.png';

export const villageInfo = {
  name: "Desa Ciptagumati",
  villageId: "3217042001",
  district: "Kecamatan Cikalongwetan",
  regency: "Kabupaten Bandung Barat",
  province: "Jawa Barat",
  postalCode: "40756",
  status: "Pemerintah Desa",
  anniversary: "05 Oktober (Sejak 1982)",
  established: "05 Oktober 1982 (Pemekaran Desa Cikalong)",
  logo: logoDesa,
  heroImages: [
    {
      url: heroImg,
      title: "Selamat Datang di Website Resmi Desa Ciptagumati",
      subtitle: "Menciptakan Kebanggaan dan Kehormatan Bersama Masyarakat Cikalongwetan, Kabupaten Bandung Barat"
    },
    {
      url: visiImg,
      title: "VISI & MISI DESA CIPTAGUMATI 2021-2027",
      subtitle: "Terwujudnya Desa Ciptagumati yang TERTIB (Tertib, Efektif-Ekonomis, Religius, Transparansi, Inspiratif, Bertanggungjawab)"
    },
    {
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200",
      title: "FASILITAS & LINGKUNGAN ASRI",
      subtitle: "Didukung fasilitas kesehatan strategis RSUD Cikalongwetan dan potensi agrobisnis unggulan"
    }
  ],
  description: "Desa Ciptagumati (Kode Desa: 3217042001) merupakan desa hasil pemekaran dari Desa Cikalong yang disahkan pada tanggal 05 Oktober 1982 berdasarkan Surat Instruksi Gubernur Jawa Barat. Berkedudukan di Gedung Bekas Gudang Senjata Belanda di Kampung Gudang RW 04, Desa Ciptagumati kini memiliki 4 Dusun, 11 RW, dan 52 RT, serta terus berkembang menjadi salah satu desa unggulan di Kabupaten Bandung Barat.",
  meaningOfName: {
    title: "Arti & Asal Usul Nama CIPTAGUMATI",
    description: "Nama CIPTAGUMATI berasal dari kombinasi gabungan huruf awal 6 wilayah Kampung/RW awal pembentuk desa saat pertama kali dimekarkan pada tahun 1982:",
    acronymList: [
      { code: "CI", source: "Kampung CIGINTUNG", rw: "RW 01" },
      { code: "P", source: "Kampung PASAR", rw: "RW 02" },
      { code: "TA", source: "Kampung TAGOG", rw: "RW 03" },
      { code: "GU", source: "Kampung GUDANG", rw: "RW 04" },
      { code: "MA", source: "Kampung MANDORBAS", rw: "RW 05" },
      { code: "TI", source: "Kampung WARUNGJATI", rw: "RW 06" }
    ],
    etymology: "Secara kebahasaan, kata CIPTA berarti 'Menciptakan/Membentuk', sedangkan GUMATI berarti 'Kebanggaan/Kehormatan'. Dikonversikan secara utuh, nama CIPTAGUMATI bermakna 'Menciptakan Suatu Kebanggaan dan Kehormatan' yang diharapkan dapat menjadi modal awal pendorong semangat pembangunan desa bagi seluruh masyarakat."
  },
  /* Visi & Misi Resmi Kepala Desa Tedi Irawan (2021-2027) */
  vision: "TERTIB (Tertib, Efektif-Ekonomis, Religius, Transparansi, Inspiratif, dan Bertanggungjawab)",
  missions: [
    "TERTIB: Penertiban semua jenis administrasi desa baik di bidang keuangan, kependudukan, dan aset desa.",
    "EFEKTIF - EKONOMIS: Kesinambungan di segala bidang pemerintahan desa baik bidang pemerintahan, pembangunan kesehatan, pendidikan, pembinaan keamanan, bidang tanggap bencana, bidang olahraga dan pemberdayaan lembaga desa, serta pemulihan ekonomi masyarakat seperti pembentukan UMKM, peternakan, dan pertanian ketahanan pangan.",
    "RELIGIUS: Peningkatan bidang keagamaan untuk sarana dan prasarana keagamaan, kegiatan keagamaan, serta menyejahterakan ustadz dan para guru ngaji melalui lembaga MUI Desa Ciptagumati.",
    "TRANSPARANSI: Penginformasian segala bentuk kegiatan kepada masyarakat luas demi menjaga keterbukaan administrasi desa baik di bidang pemerintahan, pembangunan, pembinaan, dan pemberdayaan masyarakat melalui papan informasi, media sosial, dan elektronik.",
    "INSPIRATIF: Menciptakan sesuatu hal yang baru demi terciptanya Program Inovasi Desa (PID) di semua bidang pemerintahan.",
    "BERTANGGUNGJAWAB: Pertanggungjawaban semua jenis kegiatan yang ada di dalam APBDes desa supaya tercapainya perencanaan yang sesuai dengan pelaksanaan, penganggaran, penatausahaan, dan pelaporan."
  ],
  /* Authentic Data per User Specifications */
  stats: {
    population: 9703,
    male: 4882,
    female: 4821,
    households: 3154,
    dusuns: 4,
    rwCount: 11,
    rtCount: 52,
    disabilitasCount: 38,
    idmScore: 0.885,
    area: "2.06 km² (206 Ha)"
  },
  potensi: [
    {
      id: "rsud-cikalongwetan",
      title: "RSUD Cikalongwetan",
      location: "Desa Ciptagumati, Kec. Cikalongwetan",
      image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600",
      description: "Fasilitas kesehatan rujukan utama Kabupaten Bandung Barat yang berada strategis di wilayah Desa Ciptagumati."
    },
    {
      id: "pertanian-agrobisnis",
      title: "Pertanian & Agrobisnis Perkebunan",
      location: "Wilayah 4 Dusun & 11 RW Desa Ciptagumati",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600",
      description: "Lahan komoditas pertanian dan perkebunan subur khas Cikalongwetan yang menopang perekonomian warga."
    }
  ],
  currentKades: {
    name: "Tedi Irawan, S.IP",
    period: "2021 - 2027",
    title: "Kepala Desa Ciptagumati",
    avatar: kadesImg
  },
  kadesHistory: [
    { no: 1, year: "1982", description: "PJS Kepala Desa", name: "Daday Rukman H.U" },
    { no: 2, year: "1986", description: "Pemilihan Kepala Desa I", name: "Daday Rukman H.U" },
    { no: 3, year: "1994", description: "Pemilihan Kepala Desa II", name: "Mustaram" },
    { no: 4, year: "2003", description: "Pemilihan Kepala Desa III", name: "Oo Komarudin" },
    { no: 5, year: "2008", description: "Pemilihan Kepala Desa IV", name: "Ade Suparman, B.Sc" },
    { no: 6, year: "2014", description: "Penjabat Kepala Desa", name: "Didi Suryadi, SE" },
    { no: 7, year: "2015", description: "Pemilihan Kepala Desa V", name: "Ade Suparman, B.Sc" },
    { no: 8, year: "2021", description: "Penjabat Kepala Desa", name: "Yusep Hidayat" },
    { no: 9, year: "2021 - 2027", description: "Pemilihan Kepala Desa VI", name: "Tedi Irawan, S.IP" }
  ],
  /* Authentic 14 Staff Members from Official Village Table */
  aparatur: [
    { name: "Tedi Irawan, S.IP", role: "Kepala Desa Ciptagumati", education: "S1", avatar: kadesImg },
    { name: "Dadan Sundayana", role: "Sekretaris Desa", birth: "Bandung, 21-01-1977", education: "SLTA", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300" },
    { name: "Lia Rohmaliwati", role: "Kaur Keuangan", birth: "Bandung, 21-01-1977", education: "SLTA", avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=300" },
    { name: "Ma'sum Raksa Sumpena", role: "Kaur Umum & TU", birth: "Bandung, 16-06-1966", education: "SLTA", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300" },
    { name: "Gina Mustika", role: "Kaur Perencanaan", education: "SLTA", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300" },
    { name: "Sandi Rohaendi", role: "Kaur Kesejahteraan", birth: "Bandung, 01-11-1984", education: "SLTA", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300" },
    { name: "Rani Lestari, SE", role: "Kasi Pelayanan", birth: "Bandung, 23-05-1980", education: "S1", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300" },
    { name: "Tria Yulianti, SE", role: "Kasi Pemerintahan", birth: "Bandung, 02-02-1975", education: "S1", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300" },
    { name: "Rahmat Jaenudin", role: "Kepala Dusun I", birth: "Bandung, 09-08-1990", education: "SLTA", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300" },
    { name: "Ilham Muhammad Zaini", role: "Kepala Dusun II", education: "S1", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300" },
    { name: "Cucu Sumardi", role: "Kepala Dusun III", birth: "Bandung, 06-06-1980", education: "SLTA", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300" },
    { name: "Dadan Sudani", role: "Kepala Dusun IV", education: "SLTA", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300" },
    { name: "Anwar Syarif", role: "Staf Kebersihan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300" },
    { name: "Iwan", role: "Staf Mobil Siaga", birth: "Bandung, 05-11-1983", education: "SLTA", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300" }
  ],
  contact: {
    address: "Jl. Raya Cikalongwetan, Kampung Gudang RW 04, Desa Ciptagumati, Kec. Cikalongwetan, Kab. Bandung Barat, Jawa Barat - 40756",
    phone: "0878-2474-4724 (Sekdes Dadan) / 0877-2232-8546",
    email: "pemdes.ciptagumati@bandungbaratkab.go.id",
    workingHours: "Senin - Jumat: 08.00 - 15.30 WIB"
  }
};
