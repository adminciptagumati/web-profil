import React from 'react';
import { Target, History, Users, Award, CheckCircle, BookOpen, Layers, MapPin, Home } from 'lucide-react';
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
        {/* 1. Ringkasan Demografi Desa */}
        <section className="mb-5">
          <div className="stats-grid">
            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#0969ff15', color: '#0969ff' }}>
                <Users size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.population.toLocaleString('id-ID')} Jiwa</h3>
                <p className="stat-label">Total Penduduk</p>
                <span className="stat-sub">{villageInfo.stats.male.toLocaleString('id-ID')} Laki / {villageInfo.stats.female.toLocaleString('id-ID')} Perempuan</span>
              </div>
            </div>

            <div className="stat-card card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: '#326A0015', color: '#326A00' }}>
                <Home size={28} />
              </div>
              <div className="stat-info">
                <h3 className="stat-value">{villageInfo.stats.households.toLocaleString('id-ID')} KK</h3>
                <p className="stat-label">Kepala Keluarga</p>
                <span className="stat-sub">Terdaftar Resmi di Ciptagumati</span>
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
                <span className="stat-sub">Kecamatan Cikalongwetan</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Sejarah & Asal Usul Nama CIPTAGUMATI */}
        <section className="card profil-card-section mb-5">
          <div className="flex-align gap-3 mb-3">
            <span className="badge badge-primary"><History size={16} /> Sejarah Desa</span>
            <h2 className="section-title">Asal Usul & Pemekaran 1982</h2>
          </div>
          <p style={{ fontSize: '1.025rem', lineHeight: '1.75', color: 'var(--text-dark)' }} className="mb-4">
            {villageInfo.description}
          </p>

          {/* Refined Meaning & Etymology of CIPTAGUMATI */}
          <div className="vison-box mb-4" style={{ backgroundColor: '#eef2ff', borderColor: '#4f46e5', padding: '1.25rem' }}>
            <h3 style={{ color: '#312e81', fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={20} color="#4f46e5" /> {villageInfo.meaningOfName.title}
            </h3>
            
            <p style={{ fontStyle: 'normal', color: '#1e1b4b', marginBottom: '1rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
              {villageInfo.meaningOfName.description}
            </p>

            <div className="job-tags mb-4">
              {villageInfo.meaningOfName.acronymList.map((item, idx) => (
                <div key={idx} className="job-card" style={{ background: '#ffffff', border: '1px solid #c7d2fe', padding: '0.85rem' }}>
                  <span className="job-name" style={{ color: '#312e81', fontSize: '0.95rem' }}>
                    <strong style={{ color: '#4338ca', fontSize: '1.05rem' }}>{item.code}</strong> → {item.source}
                  </span>
                  <span className="job-count" style={{ color: '#4f46e5', fontWeight: 'bold' }}>Wilayah {item.rw}</span>
                </div>
              ))}
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.9)', padding: '1rem', borderRadius: '10px', borderLeft: '4px solid #4338ca' }}>
              <h4 style={{ color: '#312e81', fontSize: '1rem', fontWeight: '700', marginBottom: '0.25rem' }}>
                Makna Kebahasaan & Harapan Pendiri Desa:
              </h4>
              <p style={{ color: '#1e1b4b', fontStyle: 'italic', fontSize: '0.925rem', lineHeight: '1.55', margin: 0 }}>
                {villageInfo.meaningOfName.etymology}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Visi & Misi */}
        <section className="card profil-card-section mb-5">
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

        {/* 4. Aparatur Pemerintahan Desa */}
        <section className="mb-5">
          <div className="text-center mb-4">
            <span className="badge badge-primary"><Users size={16} /> Struktur Organisasi Resmi</span>
            <h2 className="section-title center">Aparatur Pemerintahan Desa</h2>
            <p className="section-subtitle">Staf dan jajaran perangkat desa pelaksana pelayanan publik Ciptagumati</p>
          </div>

          <div className="aparatur-grid">
            {villageInfo.aparatur.map((staff, idx) => (
              <div key={idx} className="aparatur-card card">
                <img
                  src={staff.avatar}
                  alt={staff.name}
                  className="staff-avatar"
                  loading="lazy"
                  decoding="async"
                  width="80"
                  height="80"
                />
                <div className="staff-info">
                  <h4>{staff.name}</h4>
                  <span className="staff-role">{staff.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Tabel Silsilah Pergantian Kepala Desa */}
        <section className="card profil-card-section mb-5">
          <div className="flex-align gap-3 mb-4">
            <span className="badge badge-success"><History size={16} /> Data Historis</span>
            <h2 className="section-title">Data Pergantian Kepala Desa (1982 - Sekarang)</h2>
          </div>

          <div className="table-responsive-wrapper" style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--primary-900)', color: '#fff' }}>
                  <th style={{ padding: '0.75rem 0.85rem', borderRadius: '6px 0 0 0' }}>No</th>
                  <th style={{ padding: '0.75rem 0.85rem' }}>Tahun</th>
                  <th style={{ padding: '0.75rem 0.85rem' }}>Uraian Masa Jabatan</th>
                  <th style={{ padding: '0.75rem 0.85rem', borderRadius: '0 6px 0 0' }}>Kepala Desa Terpilih</th>
                </tr>
              </thead>
              <tbody>
                {villageInfo.kadesHistory.map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: idx % 2 === 0 ? '#f9fafb' : '#ffffff' }}>
                    <td style={{ padding: '0.75rem 0.85rem', fontWeight: 'bold' }}>{item.no}</td>
                    <td style={{ padding: '0.75rem 0.85rem', color: 'var(--primary-700)', fontWeight: 'bold', whitespace: 'nowrap' }}>{item.year}</td>
                    <td style={{ padding: '0.75rem 0.85rem' }}>{item.description}</td>
                    <td style={{ padding: '0.75rem 0.85rem', fontWeight: 'bold', color: 'var(--primary-900)' }}>{item.name}</td>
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
