import React from 'react';
import { Target, History, Users, Award, CheckCircle, Building2, BookOpen, Layers, HeartPulse } from 'lucide-react';
import { villageInfo } from '../data/villageData';
import './Pages.css';

export default function ProfilDesa() {
  return (
    <div className="profil-page">
      {/* Header Banner */}
      <div className="page-header-banner">
        <div className="container">
          <h1>Profil {villageInfo.name}</h1>
          <p>{villageInfo.district}, {villageInfo.regency}, {villageInfo.province} (Kode Desa: {villageInfo.villageId})</p>
        </div>
      </div>

      <div className="container">
        {/* Ringkasan Demografi Desa */}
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
                <Layers size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.dusuns} Dusun</h3>
                <p className="stat-label">Wilayah Administrasi</p>
                <span className="stat-sub">{villageInfo.stats.rwCount} RW / {villageInfo.stats.rtCount} RT</span>
              </div>
            </div>

            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#8b5cf615', color: '#8b5cf6' }}>
                <Award size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.households.toLocaleString('id-ID')} KK</h3>
                <p className="stat-label">Kepala Keluarga</p>
                <span className="stat-sub">Terdaftar Resmi di Desa Ciptagumati</span>
              </div>
            </div>

            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#e11d4815', color: '#e11d48' }}>
                <HeartPulse size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.disabilitasCount} Jiwa</h3>
                <p className="stat-label">Disabilitas Jiwa</p>
                <span className="stat-sub">Mendapat Layanan Perlindungan Sosial</span>
              </div>
            </div>
          </div>
        </section>

        {/* Sejarah & Asal Usul Nama CIPTAGUMATI */}
        <section className="card mb-5" style={{ padding: '2.5rem' }}>
          <div className="flex-align gap-3 mb-3">
            <span className="badge badge-primary"><History size={16} /> Sejarah & Legenda Desa</span>
            <h2 className="section-title">Asal Usul & Pemekaran 1982</h2>
          </div>
          <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-dark)' }} className="mb-4">
            {villageInfo.description}
          </p>

          {/* Refined Meaning & Etymology of CIPTAGUMATI */}
          <div className="vison-box mb-4" style={{ backgroundColor: '#eef2ff', borderColor: '#4f46e5', padding: '1.75rem' }}>
            <h3 style={{ color: '#312e81', fontSize: '1.3rem', fontWeight: '800', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={22} color="#4f46e5" /> {villageInfo.meaningOfName.title}
            </h3>
            
            <p style={{ fontStyle: 'normal', color: '#1e1b4b', marginBottom: '1.25rem', fontSize: '1rem', lineHeight: '1.7' }}>
              {villageInfo.meaningOfName.description}
            </p>

            <div className="job-tags mb-4">
              {villageInfo.meaningOfName.acronymList.map((item, idx) => (
                <div key={idx} className="job-card" style={{ background: '#ffffff', border: '1.5px solid #c7d2fe', padding: '1rem' }}>
                  <span className="job-name" style={{ color: '#312e81', fontSize: '1rem' }}>
                    <strong style={{ color: '#4338ca', fontSize: '1.1rem' }}>{item.code}</strong> → {item.source}
                  </span>
                  <span className="job-count" style={{ color: '#4f46e5', fontWeight: 'bold' }}>Wilayah {item.rw}</span>
                </div>
              ))}
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.85)', padding: '1.25rem', borderRadius: '10px', borderLeft: '4px solid #4338ca' }}>
              <h4 style={{ color: '#312e81', fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                Makna Kebahasaan & Harapan Pendiri Desa:
              </h4>
              <p style={{ color: '#1e1b4b', fontStyle: 'italic', fontSize: '0.975rem', lineHeight: '1.6', margin: 0 }}>
                {villageInfo.meaningOfName.etymology}
              </p>
            </div>
          </div>

          <div className="timeline-box mt-4">
            <div className="timeline-item">
              <div className="timeline-year">1982</div>
              <div className="timeline-desc">
                <strong>Musyawarah Pemekaran & Pengesahan Resmi</strong>
                <p>Berdasarkan Surat Instruksi Gubernur Jawa Barat, Desa Cikalong dimekarkan. Panitia 11 berhasil menetapkan nama CIPTAGUMATI yang disahkan pada 05 Oktober 1982 oleh Kepala Kewadanaan Pembantu Bupati.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">Lokasi</div>
              <div className="timeline-desc">
                <strong>Kantor Desa Ciptagumati (Gedung Eks-Gudang Senjata Belanda)</strong>
                <p>Kantor Kepala Desa Ciptagumati berkedudukan di bangunan bersejarah bekas Gudang Senjata Belanda di Kampung Gudang RW 04.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="card mb-5" style={{ padding: '2.5rem' }}>
          <div className="flex-align gap-3 mb-3">
            <span className="badge badge-primary"><Target size={16} /> Visi & Misi</span>
            <h2 className="section-title">Arah Pembangunan Desa</h2>
          </div>

          <div className="visi-misi-grid">
            <div className="visi-card">
              <h3>Visi Utama</h3>
              <p>"{villageInfo.vision}"</p>
            </div>

            <div className="misi-list">
              <h3>Misi Pembangunan</h3>
              <ul>
                {villageInfo.missions.map((misi, idx) => (
                  <li key={idx}>
                    <CheckCircle size={18} color="#0058e4" className="misi-icon" />
                    <span>{misi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Aparatur Pemerintahan Desa */}
        <section className="mb-5">
          <div className="text-center mb-4">
            <span className="badge badge-primary"><Users size={16} /> Struktur Organisasi Resmi</span>
            <h2 className="section-title center">Aparatur Pemerintahan Desa Ciptagumati</h2>
            <p className="section-subtitle">Staf dan jajaran perangkat desa pelaksana pelayanan publik masyarakat Ciptagumati</p>
          </div>

          <div className="aparatur-grid">
            {villageInfo.aparatur.map((staff, idx) => (
              <div key={idx} className="aparatur-card card">
                <img src={staff.avatar} alt={staff.name} className="staff-avatar" />
                <div className="staff-info">
                  <h4>{staff.name}</h4>
                  <span className="staff-role">{staff.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tabel Silsilah Pergantian Kepala Desa */}
        <section className="card mb-5" style={{ padding: '2.5rem' }}>
          <div className="flex-align gap-3 mb-4">
            <span className="badge badge-success"><History size={16} /> Data Historis</span>
            <h2 className="section-title">Data Pergantian Kepala Desa (1982 - Sekarang)</h2>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--primary-900)', color: '#fff' }}>
                  <th style={{ padding: '0.85rem 1rem', borderRadius: '8px 0 0 0' }}>No</th>
                  <th style={{ padding: '0.85rem 1rem' }}>Tahun</th>
                  <th style={{ padding: '0.85rem 1rem' }}>Uraian Masa Jabatan</th>
                  <th style={{ padding: '0.85rem 1rem', borderRadius: '0 8px 0 0' }}>Kepala Desa Terpilih</th>
                </tr>
              </thead>
              <tbody>
                {villageInfo.kadesHistory.map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: idx % 2 === 0 ? '#f9fafb' : '#ffffff' }}>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: 'bold' }}>{item.no}</td>
                    <td style={{ padding: '0.85rem 1rem', color: 'var(--primary-700)', fontWeight: 'bold' }}>{item.year}</td>
                    <td style={{ padding: '0.85rem 1rem' }}>{item.description}</td>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: 'bold', color: 'var(--primary-900)' }}>{item.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
