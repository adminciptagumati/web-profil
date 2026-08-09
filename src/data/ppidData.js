import rpjmdesPdf from '../assets/BAB II PROFIL DESA (RPJMDES).doc.pdf';

export const ppidCategories = [
  {
    id: "berkala",
    title: "Informasi Berkala",
    description: "Dokumen resmi yang wajib disediakan dan diperbaharui secara berkala oleh Pemerintah Desa Ciptagumati.",
    documents: [
      {
        name: "Dokumen RPJMDes Ciptagumati (BAB II Profil Desa)",
        fileType: "PDF",
        size: "103 KB",
        url: rpjmdesPdf,
        isRealFile: true
      }
    ]
  },
  {
    id: "serta-merta",
    title: "Informasi Serta Merta",
    description: "Informasi mendesak terkait keselamatan dan ketertiban masyarakat Cikalongwetan.",
    documents: []
  },
  {
    id: "setiap-saat",
    title: "Informasi Setiap Saat",
    description: "Dokumen peraturan dan kebijakan desa yang terbuka untuk diakses warga kapan saja.",
    documents: []
  }
];
