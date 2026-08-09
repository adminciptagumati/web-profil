import React from 'react';
import { Building2, MapPin } from 'lucide-react';
import { publicFacilities } from '../data/listingData';
import './Pages.css';

export default function Listing() {
  return (
    <div className="listing-page">
      <div className="page-header-banner">
        <div className="container">
          <h1>Fasilitas & Sarana Desa</h1>
          <p>Daftar lengkap sarana infrastruktur publik, fasilitas kesehatan, pemerintahan, dan pendidikan di Desa Ciptagumati</p>
        </div>
      </div>

      <div className="container">
        <div className="text-center mb-5">
          <span className="badge badge-primary"><Building2 size={14} /> Sarana Publik</span>
          <h2 className="section-title center">Fasilitas Utama Desa Ciptagumati</h2>
          <p className="section-subtitle">Dukungan infrastruktur vital untuk pelayanan masyarakat Kecamatan Cikalongwetan</p>
        </div>

        <div className="potensi-grid mb-5">
          {publicFacilities.map((item) => (
            <div key={item.id} className="card item-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ height: '240px', width: '100%', overflow: 'hidden', position: 'relative', backgroundColor: '#e2e8f0' }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  loading="lazy"
                  decoding="async"
                />
                <span className="badge badge-success" style={{ position: 'absolute', top: '1rem', left: '1rem', backdropFilter: 'blur(4px)', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                  {item.category}
                </span>
              </div>
              <div className="item-body" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <h3 className="item-title" style={{ fontSize: '1.2rem', color: 'var(--primary-900)', fontWeight: '700', marginBottom: '0.5rem' }}>{item.name}</h3>
                  <p className="item-desc" style={{ color: 'var(--text-muted)', fontSize: '0.925rem', margin: 0 }}>
                    <MapPin size={14} style={{ display: 'inline', marginRight: '4px', color: 'var(--primary-700)' }} />
                    {item.address}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
