import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Newspaper, Building2, FileText, Settings,
  LogOut, Plus, Edit, Trash2, Save, Upload, Eye, ShieldCheck, CheckCircle2,
  Bell, Search, Globe, ChevronRight, Layers, HeartPulse, UserCheck, Activity, Image as ImageIcon
} from 'lucide-react';
import { villageInfo } from '../../data/villageData';
import { getStoredNews, saveStoredNews, announcementList } from '../../data/newsData';
import { demographyData } from '../../data/infografisData';
import { publicFacilities } from '../../data/listingData';
import { ppidCategories } from '../../data/ppidData';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  // Active Admin Session Mock
  const adminSession = JSON.parse(sessionStorage.getItem('adminSession')) || {
    username: 'kades_tedi',
    role: 'superadmin',
    name: 'Bpk Tedi Irawan, S.IP'
  };

  // Editable Form States (Interactive Demo)
  const [statsData, setStatsData] = useState(villageInfo.stats);
  const [articles, setArticles] = useState(getStoredNews());
  const [announcements, setAnnouncements] = useState(announcementList);
  const [facilities, setFacilities] = useState(publicFacilities);
  const [ppidDocs, setPpidDocs] = useState(ppidCategories);
  const [contactData, setContactData] = useState(villageInfo.contact);

  // New Article Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Kesehatan & Pelayanan');
  const [newExcerpt, setNewExcerpt] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600');
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);

  // Success Notification Toast State
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminSession');
    navigate('/admin/login');
  };

  // File Upload Handler (Converts file to Base64 Data URL)
  const handleImageFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file foto maksimal 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImage(reader.result);
        showToast('Foto berhasil diunggah & siap dipublikasikan!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveStats = (e) => {
    e.preventDefault();
    showToast('Data kependudukan & wilayah berhasil disimpan ke sistem!');
  };

  const handleAddArticle = (e) => {
    e.preventDefault();
    if (!newTitle) return;
    const newArt = {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      author: adminSession.name,
      image: newImage || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600',
      excerpt: newExcerpt || 'Ringkasan berita resmi Desa Ciptagumati...',
      content: newContent || 'Isi berita lengkap yang diterbitkan oleh Pemerintah Desa Ciptagumati.'
    };
    const updated = [newArt, ...articles];
    setArticles(updated);
    saveStoredNews(updated);
    setNewTitle('');
    setNewExcerpt('');
    setNewContent('');
    setIsArticleModalOpen(false);
    showToast('Artikel berita baru berhasil dipublikasikan & langsung tampil di website publik!');
  };

  const handleDeleteArticle = (id) => {
    const updated = articles.filter(a => a.id !== id);
    setArticles(updated);
    saveStoredNews(updated);
    showToast('Artikel berhasil dihapus dari sistem!');
  };

  return (
    <div className="admin-dashboard-container">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="admin-toast">
          <CheckCircle2 size={18} /> {toastMessage}
        </div>
      )}

      {/* Admin Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <img src={villageInfo.logo} alt="Logo Desa" className="sidebar-logo" />
          <div>
            <h3>Desa Ciptagumati</h3>
            <span className="sidebar-sub">Panel Control Admin</span>
          </div>
        </div>

        <nav className="sidebar-menu">
          <button
            className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <LayoutDashboard size={18} /> Overview & Analytics
          </button>
          <button
            className={`sidebar-link ${activeTab === 'profil' ? 'active' : ''}`}
            onClick={() => setActiveTab('profil')}
          >
            <UserCheck size={18} /> Kelola Profil & Visi
          </button>
          <button
            className={`sidebar-link ${activeTab === 'kependudukan' ? 'active' : ''}`}
            onClick={() => setActiveTab('kependudukan')}
          >
            <Users size={18} /> Data Kependudukan
          </button>
          <button
            className={`sidebar-link ${activeTab === 'berita' ? 'active' : ''}`}
            onClick={() => setActiveTab('berita')}
          >
            <Newspaper size={18} /> CMS Berita ({articles.length})
          </button>
          <button
            className={`sidebar-link ${activeTab === 'fasilitas' ? 'active' : ''}`}
            onClick={() => setActiveTab('fasilitas')}
          >
            <Building2 size={18} /> Sarana & Fasilitas
          </button>
          <button
            className={`sidebar-link ${activeTab === 'ppid' ? 'active' : ''}`}
            onClick={() => setActiveTab('ppid')}
          >
            <FileText size={18} /> Layanan PPID
          </button>
          <button
            className={`sidebar-link ${activeTab === 'pengaturan' ? 'active' : ''}`}
            onClick={() => setActiveTab('pengaturan')}
          >
            <Settings size={18} /> Pengaturan Sistem
          </button>
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/" className="view-site-link">
            <Globe size={16} /> Lihat Web Publik
          </NavLink>
        </div>
      </aside>

      {/* Main Content View Area */}
      <div className="admin-main-wrapper">
        {/* Top Navbar Header */}
        <header className="admin-header-bar">
          <div className="header-search">
            <Search size={16} className="search-ic" />
            <input type="text" placeholder="Cari di modul admin..." />
          </div>

          <div className="admin-user-profile">
            <div className="user-info">
              <strong>{adminSession.name}</strong>
              <span className="badge badge-primary">{adminSession.role.toUpperCase()}</span>
            </div>
            <button className="logout-btn" onClick={handleLogout} title="Keluar">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* Dynamic Tab Body */}
        <main className="admin-content-body">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="tab-pane">
              <div className="pane-header">
                <h2>Overview & Dashboard Analytics</h2>
                <p>Ringkasan statistik operasional Desa Ciptagumati, Kec. Cikalongwetan</p>
              </div>

              {/* Counter Grid */}
              <div className="stats-grid mb-5">
                <div className="stat-card card">
                  <div className="stat-icon-wrapper" style={{ backgroundColor: '#0969ff15', color: '#0969ff' }}>
                    <Users size={28} />
                  </div>
                  <div className="stat-info">
                    <h3 className="stat-value">{statsData.population.toLocaleString('id-ID')} Jiwa</h3>
                    <p className="stat-label">Total Penduduk Desa</p>
                    <span className="stat-sub">{statsData.male.toLocaleString('id-ID')} Laki / {statsData.female.toLocaleString('id-ID')} Perempuan</span>
                  </div>
                </div>

                <div className="stat-card card">
                  <div className="stat-icon-wrapper" style={{ backgroundColor: '#326A0015', color: '#326A00' }}>
                    <Layers size={28} />
                  </div>
                  <div className="stat-info">
                    <h3 className="stat-value">{statsData.households.toLocaleString('id-ID')} KK</h3>
                    <p className="stat-label">Kepala Keluarga</p>
                    <span className="stat-sub">{statsData.dusuns} Dusun / {statsData.rwCount} RW / {statsData.rtCount} RT</span>
                  </div>
                </div>

                <div className="stat-card card">
                  <div className="stat-icon-wrapper" style={{ backgroundColor: '#e11d4815', color: '#e11d48' }}>
                    <HeartPulse size={28} />
                  </div>
                  <div className="stat-info">
                    <h3 className="stat-value">{statsData.disabilitasCount} Jiwa</h3>
                    <p className="stat-label">Disabilitas Jiwa</p>
                    <span className="stat-sub">Mendapat Perlindungan Sosial</span>
                  </div>
                </div>

                <div className="stat-card card">
                  <div className="stat-icon-wrapper" style={{ backgroundColor: '#8b5cf615', color: '#8b5cf6' }}>
                    <Newspaper size={28} />
                  </div>
                  <div className="stat-info">
                    <h3 className="stat-value">{articles.length} Berita</h3>
                    <p className="stat-label">Artikel Terbit</p>
                    <span className="stat-sub">Dikelola via CMS Berita</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions & Recent Log */}
              <div className="grid-2-col-sidebar">
                <div className="card" style={{ padding: '1.75rem' }}>
                  <h3>Tombol Aksi Cepat (Quick Actions)</h3>
                  <p className="text-muted mb-4">Pilih tindakan cepat yang ingin dilakukan operator desa</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={() => { setActiveTab('berita'); setIsArticleModalOpen(true); }}>
                      <Plus size={16} /> Buat Berita Baru
                    </button>
                    <button className="btn btn-outline" onClick={() => setActiveTab('kependudukan')}>
                      <Edit size={16} /> Update Data Jiwa & KK
                    </button>
                    <button className="btn btn-outline" onClick={() => setActiveTab('ppid')}>
                      <Upload size={16} /> Upload Dokumen PPID
                    </button>
                    <button className="btn btn-outline" onClick={() => setActiveTab('fasilitas')}>
                      <Building2 size={16} /> Tambah Sarana Publik
                    </button>
                  </div>
                </div>

                <div className="card" style={{ padding: '1.75rem' }}>
                  <h3>Log Aktivitas Perangkat</h3>
                  <div className="activity-list mt-3">
                    <div className="act-item">
                      <CheckCircle2 size={16} color="#137333" />
                      <div>
                        <strong>{adminSession.name}</strong>
                        <span>Memperbarui CMS Berita ({articles.length} Artikel Aktif)</span>
                      </div>
                    </div>
                    <div className="act-item">
                      <CheckCircle2 size={16} color="#137333" />
                      <div>
                        <strong>Tria Yulianti, SE (Kasi Pem)</strong>
                        <span>Memperbarui data 38 Disabilitas Jiwa & 3.154 KK</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROFIL DESA */}
          {activeTab === 'profil' && (
            <div className="tab-pane">
              <div className="pane-header">
                <h2>Kelola Profil & Visi Misi Desa</h2>
                <p>Edit teks sambutan Kepala Desa, Visi & Misi, serta foto resmi Aparatur Desa</p>
              </div>

              <div className="card" style={{ padding: '2rem' }}>
                <form onSubmit={(e) => { e.preventDefault(); showToast('Profil Desa berhasil diperbarui!'); }}>
                  <div className="form-group mb-4">
                    <label>Sambutan Kepala Desa ({villageInfo.currentKades.name}):</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      defaultValue={villageInfo.description}
                    ></textarea>
                  </div>

                  <div className="form-group mb-4">
                    <label>Visi Utama Desa Ciptagumati:</label>
                    <input
                      type="text"
                      className="form-control"
                      defaultValue={villageInfo.vision}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    <Save size={16} /> Simpan Perubahan Profil
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: KEPENDUDUKAN */}
          {activeTab === 'kependudukan' && (
            <div className="tab-pane">
              <div className="pane-header">
                <h2>Kelola Data Kependudukan & Wilayah</h2>
                <p>Perbarui statistik resmi kependudukan Desa Ciptagumati, Kec. Cikalongwetan</p>
              </div>

              <div className="card" style={{ padding: '2rem' }}>
                <form onSubmit={handleSaveStats}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.25rem' }} className="mb-4">
                    <div className="form-group">
                      <label>Total Jumlah Jiwa:</label>
                      <input
                        type="number"
                        className="form-control"
                        value={statsData.population}
                        onChange={(e) => setStatsData({ ...statsData, population: Number(e.target.value) })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Jumlah Penduduk Perempuan:</label>
                      <input
                        type="number"
                        className="form-control"
                        value={statsData.female}
                        onChange={(e) => setStatsData({ ...statsData, female: Number(e.target.value) })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Jumlah Penduduk Laki-laki:</label>
                      <input
                        type="number"
                        className="form-control"
                        value={statsData.male}
                        onChange={(e) => setStatsData({ ...statsData, male: Number(e.target.value) })}
                      />
                    </div>

                    <div className="form-group">
                      <label>Jumlah Kepala Keluarga (KK):</label>
                      <input
                        type="number"
                        className="form-control"
                        value={statsData.households}
                        onChange={(e) => setStatsData({ ...statsData, households: Number(e.target.value) })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Jumlah Dusun:</label>
                      <input
                        type="number"
                        className="form-control"
                        value={statsData.dusuns}
                        onChange={(e) => setStatsData({ ...statsData, dusuns: Number(e.target.value) })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Jumlah RW / RT:</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={`${statsData.rwCount} RW / ${statsData.rtCount} RT`}
                      />
                    </div>

                    <div className="form-group">
                      <label>Penyandang Disabilitas Jiwa:</label>
                      <input
                        type="number"
                        className="form-control"
                        value={statsData.disabilitasCount}
                        onChange={(e) => setStatsData({ ...statsData, disabilitasCount: Number(e.target.value) })}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary">
                    <Save size={16} /> Simpan Data Kependudukan
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 4: CMS BERITA */}
          {activeTab === 'berita' && (
            <div className="tab-pane">
              <div className="pane-header header-between">
                <div>
                  <h2>CMS Berita & Pengumuman Desa</h2>
                  <p>Tambah, edit, upload foto, dan kelola artikel publikasi Desa Ciptagumati ({articles.length} Berita Terbit)</p>
                </div>
                <button className="btn btn-primary" onClick={() => setIsArticleModalOpen(true)}>
                  <Plus size={16} /> Tambah Artikel Berita
                </button>
              </div>

              {/* Article Modal Form */}
              {isArticleModalOpen && (
                <div className="admin-modal-overlay">
                  <div className="admin-modal card" style={{ maxWidth: '680px', width: '90%' }}>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-900)' }}>Tambah Artikel Berita Baru</h3>
                    <form onSubmit={handleAddArticle} className="mt-3">
                      <div className="form-group mb-3">
                        <label>Judul Berita:</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Masukkan judul berita resmi..."
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group mb-3">
                        <label>Kategori Berita:</label>
                        <select
                          className="form-control"
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                        >
                          <option value="Kesehatan & Pelayanan">Kesehatan & Pelayanan</option>
                          <option value="Pemerintahan & Pembangunan">Pemerintahan & Pembangunan</option>
                          <option value="Sejarah & Budaya">Sejarah & Budaya</option>
                          <option value="Teknologi & Digital">Teknologi & Digital</option>
                          <option value="Kegiatan Warga">Kegiatan Warga</option>
                        </select>
                      </div>

                      {/* Photo Upload Section */}
                      <div className="form-group mb-3" style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                        <label style={{ fontWeight: 'bold', color: 'var(--primary-900)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <ImageIcon size={18} color="#0058e4" /> Upload Foto Cover Berita (Langsung Dari Komputer / HP):
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          className="form-control mt-2"
                          onChange={handleImageFileUpload}
                        />
                        <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', marginTop: '0.35rem' }}>
                          Format disarankan: JPG, PNG, WEBP. Maksimal 5MB.
                        </span>

                        <div className="mt-3">
                          <label style={{ fontSize: '0.85rem', color: '#475569' }}>Atau Masukkan URL Gambar (Opsional):</label>
                          <input
                            type="url"
                            className="form-control mt-1"
                            placeholder="https://..."
                            value={newImage}
                            onChange={(e) => setNewImage(e.target.value)}
                          />
                        </div>

                        {/* Image Preview Box */}
                        {newImage && (
                          <div className="mt-3" style={{ textAlign: 'center' }}>
                            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary-900)', display: 'block', marginBottom: '0.35rem' }}>Pratinjau Foto Cover Berita:</span>
                            <img
                              src={newImage}
                              alt="Pratinjau"
                              style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #e2e8f0' }}
                            />
                          </div>
                        )}
                      </div>

                      <div className="form-group mb-3">
                        <label>Ringkasan Singkat (Excerpt):</label>
                        <textarea
                          rows="2"
                          className="form-control"
                          placeholder="Tulis ringkasan 1-2 kalimat untuk kartu depan..."
                          value={newExcerpt}
                          onChange={(e) => setNewExcerpt(e.target.value)}
                        ></textarea>
                      </div>

                      <div className="form-group mb-4">
                        <label>Isi Berita Lengkap (Content):</label>
                        <textarea
                          rows="4"
                          className="form-control"
                          placeholder="Tuliskan isi berita selengkapnya di sini..."
                          value={newContent}
                          onChange={(e) => setNewContent(e.target.value)}
                        ></textarea>
                      </div>

                      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <button type="button" className="btn btn-outline" onClick={() => setIsArticleModalOpen(false)}>
                          Batal
                        </button>
                        <button type="submit" className="btn btn-primary">
                          <Save size={16} /> Terbitkan Berita Sekarang
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Table of Articles */}
              <div className="card" style={{ padding: '1.5rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: 'var(--primary-900)', color: '#fff' }}>
                      <th style={{ padding: '0.75rem 1rem' }}>Foto</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Judul Berita</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Kategori</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Tanggal</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Penulis</th>
                      <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {articles.map((art) => (
                      <tr key={art.id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '0.75rem 1rem' }}>
                          <img
                            src={art.image}
                            alt={art.title}
                            style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                        </td>
                        <td style={{ padding: '0.75rem 1rem', fontWeight: 'bold' }}>{art.title}</td>
                        <td style={{ padding: '0.75rem 1rem' }}><span className="badge badge-primary">{art.category}</span></td>
                        <td style={{ padding: '0.75rem 1rem' }}>{art.date}</td>
                        <td style={{ padding: '0.75rem 1rem' }}>{art.author}</td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                          <button className="btn-icon text-danger" onClick={() => handleDeleteArticle(art.id)} title="Hapus Berita">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: FASILITAS */}
          {activeTab === 'fasilitas' && (
            <div className="tab-pane">
              <div className="pane-header">
                <h2>Kelola Sarana & Fasilitas Publik</h2>
                <p>Mengatur daftar RSUD Cikalongwetan, Kantor Desa, Puskesmas, Posyandu, & Sekolah</p>
              </div>

              <div className="card" style={{ padding: '1.5rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: 'var(--primary-900)', color: '#fff' }}>
                      <th style={{ padding: '0.75rem 1rem' }}>Foto</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Nama Fasilitas</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Kategori</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Alamat Lokasi</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {facilities.map((fac) => (
                      <tr key={fac.id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '0.75rem 1rem' }}>
                          <img
                            src={fac.image}
                            alt={fac.name}
                            style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                        </td>
                        <td style={{ padding: '0.75rem 1rem', fontWeight: 'bold' }}>{fac.name}</td>
                        <td style={{ padding: '0.75rem 1rem' }}><span className="badge badge-success">{fac.category}</span></td>
                        <td style={{ padding: '0.75rem 1rem' }}>{fac.address}</td>
                        <td style={{ padding: '0.75rem 1rem' }}>
                          <button className="btn-icon" title="Edit"><Edit size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: PPID */}
          {activeTab === 'ppid' && (
            <div className="tab-pane">
              <div className="pane-header">
                <h2>Kelola Layanan PPID & Dokumen Publik</h2>
                <p>Upload file dokumen PDF resmi (RPJMDes, Perdes, RKPDes) untuk diunduh warga</p>
              </div>

              <div className="card" style={{ padding: '2rem' }}>
                <form onSubmit={(e) => { e.preventDefault(); showToast('Dokumen PDF PPID berhasil diunggah!'); }}>
                  <div className="form-group mb-3">
                    <label>Nama Dokumen Resmi:</label>
                    <input type="text" className="form-control" placeholder="Contoh: Laporan APBDes Ciptagumati 2026" required />
                  </div>
                  <div className="form-group mb-3">
                    <label>Kategori Informasi PPID:</label>
                    <select className="form-control">
                      <option>Informasi Berkala</option>
                      <option>Informasi Serta Merta</option>
                      <option>Informasi Setiap Saat</option>
                    </select>
                  </div>
                  <div className="form-group mb-4">
                    <label>Pilih File Dokumen (PDF / Foto Document):</label>
                    <input type="file" accept=".pdf,image/*" className="form-control" required />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    <Upload size={16} /> Unggah Dokumen PPID
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 7: PENGATURAN */}
          {activeTab === 'pengaturan' && (
            <div className="tab-pane">
              <div className="pane-header">
                <h2>Pengaturan Kontak & Peta Sistem</h2>
                <p>Update alamat kantor desa, nomor HP Sekdes, email resmi, dan tautan lokasi Google Maps</p>
              </div>

              <div className="card" style={{ padding: '2rem' }}>
                <form onSubmit={(e) => { e.preventDefault(); showToast('Pengaturan sistem berhasil disimpan!'); }}>
                  <div className="form-group mb-3">
                    <label>Alamat Lengkap Kantor Desa:</label>
                    <textarea rows="2" className="form-control" defaultValue={contactData.address}></textarea>
                  </div>
                  <div className="form-group mb-3">
                    <label>Nomor Telepon Official Sekdes:</label>
                    <input type="text" className="form-control" defaultValue={contactData.phone} />
                  </div>
                  <div className="form-group mb-3">
                    <label>Email Resmi Pemerintah Desa:</label>
                    <input type="email" className="form-control" defaultValue={contactData.email} />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    <Save size={16} /> Simpan Pengaturan
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
