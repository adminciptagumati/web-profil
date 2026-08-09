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
            <div key={item.id} className="card item-card">
              <img
                src={item.image}
                alt={item.name}
                className="item-img"
                loading="lazy"
                decoding="async"
              />
              <div className="item-body">
                <span className="badge badge-success mb-2">{item.category}</span>
                <h3 className="item-title">{item.name}</h3>
                <p className="item-desc"><MapPin size={14} /> {item.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
