import React from 'react';
import { Users, GraduationCap, Home, Layers, MapPin } from 'lucide-react';
import { demographyData } from '../data/infografisData';
import { villageInfo } from '../data/villageData';
import './Pages.css';

export default function Infografis() {
  return (
    <div className="infografis-page">
      <div className="page-header-banner">
        <div className="container">
          <h1>Infografis & Data Penduduk Desa</h1>
          <p>Data resmi kependudukan, wilayah administrasi, demografi usia, dan partisipasi pendidikan (APM) Desa Ciptagumati</p>
        </div>
      </div>

      <div className="container">
        {/* Ringkasan Statistik Utama */}
        <section className="mb-5">
          <div className="stats-grid">
            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#0969ff15', color: '#0969ff' }}>
                <Users size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.population.toLocaleString('id-ID')} Jiwa</h3>
                <p className="stat-label">Total Penduduk</p>
                <span className="stat-sub">{villageInfo.stats.male.toLocaleString('id-ID')} Laki-laki / {villageInfo.stats.female.toLocaleString('id-ID')} Perempuan</span>
              </div>
            </div>

            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#326A0015', color: '#326A00' }}>
                <Home size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.households.toLocaleString('id-ID')} KK</h3>
                <p className="stat-label">Kepala Keluarga</p>
                <span className="stat-sub">Terdaftar Resmi Desa Ciptagumati</span>
              </div>
            </div>

            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#8b5cf615', color: '#8b5cf6' }}>
                <Layers size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.dusuns} Dusun</h3>
                <p className="stat-label">Wilayah Administrasi</p>
                <span className="stat-sub">{villageInfo.stats.rwCount} RW / {villageInfo.stats.rtCount} RT</span>
              </div>
            </div>

            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#e11d4815', color: '#e11d48' }}>
                <MapPin size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.area}</h3>
                <p className="stat-label">Luas Wilayah Desa</p>
                <span className="stat-sub">Wilayah Kecamatan Cikalongwetan</span>
              </div>
            </div>
          </div>
        </section>

        {/* Kependudukan & Partisipasi Sekolah */}
        <section className="card profil-card-section mb-5">
          <div className="flex-align gap-3 mb-4">
            <span className="badge badge-primary"><GraduationCap size={16} /> Pendidikan</span>
            <h2 className="section-title">Angka Partisipasi Murni (APM) Bersekolah (Kuesioner 2026)</h2>
          </div>

          <div className="progress-list mb-5">
            {demographyData.educationStats.map((item, idx) => (
              <div key={idx} className="progress-item" style={{ background: '#f9fafb', padding: '1rem', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
                <div className="progress-label" style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem' }}>
                  <span style={{ fontWeight: 'bold', color: 'var(--primary-900)' }}>{item.level}</span>
                  <strong style={{ color: 'var(--primary-700)' }}>{item.enrolled} Bersekolah dari {item.totalAgeGroup} Anak ({item.apm}%)</strong>
                </div>
                <div className="bar-outer" style={{ height: '10px' }}>
                  <div className="bar-inner" style={{ width: `${item.apm}%`, background: 'linear-gradient(90deg, #1d72fe, #0043b5)' }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Distribusi Usia */}
          <div className="flex-align gap-3 mb-4">
            <span className="badge badge-primary"><Users size={16} /> Demografi Usia</span>
            <h2 className="section-title">Struktur Penduduk Menurut Kelompok Usia</h2>
          </div>

          <div className="job-tags mb-4">
            {demographyData.ageGroup.map((item, idx) => (
              <div key={idx} className="job-card" style={{ background: '#ffffff', border: '1px solid #e5e7eb', padding: '0.85rem 1rem' }}>
                <span className="job-name" style={{ fontSize: '0.9rem', color: '#475569' }}>Usia {item.range}</span>
                <span className="job-count" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary-900)', display: 'block', marginTop: '0.2rem' }}>
                  {item.count.toLocaleString('id-ID')} Jiwa ({item.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
