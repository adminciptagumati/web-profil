import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, Compass, Sparkles, Building, Award, HeartHandshake } from 'lucide-react';
import HeroSlider from '../components/sections/HeroSlider';
import StatsSection from '../components/sections/StatsSection';
import { villageInfo } from '../data/villageData';
import { getStoredNews } from '../data/newsData';
import './Pages.css';

export default function Home() {
  const newsList = getStoredNews();

  return (
    <div className="home-page">
      {/* 1. Hero Banner Carousel */}
      <HeroSlider />

      {/* 2. Key Stats Floating Cards */}
      <StatsSection />

      {/* 3. Sambutan Kepala Desa & Profil Overview */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid-2-col align-center">
            <div className="welcome-img-wrapper">
              <img
                src={villageInfo.currentKades.avatar}
                alt={`Kepala Desa ${villageInfo.currentKades.name}`}
                className="welcome-img"
                loading="lazy"
                decoding="async"
              />
              <div className="experience-badge">
                <Award size={32} />
                <div>
                  <strong>{villageInfo.currentKades.name}</strong>
                  <span>{villageInfo.currentKades.title} ({villageInfo.currentKades.period})</span>
                </div>
              </div>
            </div>

            <div className="welcome-text">
              <span className="badge badge-primary">Profil Singkat</span>
              <h2 className="section-title">Selamat Datang di Website Resmi {villageInfo.name}</h2>
              <p className="welcome-lead">
                {villageInfo.description}
              </p>
              <div className="vison-box">
                <h4><Sparkles size={18} color="#0058e4" /> Visi Desa</h4>
                <p>"{villageInfo.vision}"</p>
              </div>
              <NavLink to="/profil" className="btn btn-primary mt-3">
                Baca Selengkapnya Tentang Desa <ArrowRight size={16} />
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Highlight Potensi & Fasilitas Strategis */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge badge-primary"><Compass size={14} /> Fasilitas & Potensi</span>
            <h2 className="section-title center">Potensi Unggulan {villageInfo.name}</h2>
            <p className="section-subtitle">Dukungan sarana kesehatan strategis RSUD Cikalongwetan dan agrobisnis di Kabupaten Bandung Barat</p>
          </div>

          <div className="potensi-grid">
            {villageInfo.potensi.map((item) => (
              <div key={item.id} className="potensi-card card">
                <div className="potensi-img-wrapper">
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                  <span className="location-tag"><MapPin size={12} /> {item.location}</span>
                </div>
                <div className="potensi-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <NavLink to="/listing" className="link-arrow">
                    Lihat Detail Fasilitas <ArrowRight size={14} />
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Berita Terkini */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="header-between mb-4">
            <div>
              <span className="badge badge-primary">Kabar Terbaru</span>
              <h2 className="section-title">Berita & Informasi Desa</h2>
            </div>
            <NavLink to="/berita" className="btn btn-outline">
              Semua Berita <ArrowRight size={16} />
            </NavLink>
          </div>

          <div className="news-grid">
            {newsList.slice(0, 3).map((news) => (
              <div key={news.id} className="news-card card">
                <div className="news-img-box">
                  <img src={news.image} alt={news.title} loading="lazy" decoding="async" />
                  <span className="news-category">{news.category}</span>
                </div>
                <div className="news-card-body">
                  <div className="news-meta">
                    <span><Calendar size={13} /> {news.date}</span>
                    <span>• {news.author}</span>
                  </div>
                  <h3 className="news-card-title">{news.title}</h3>
                  <p className="news-excerpt">{news.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Peta Lokasi Desa Ciptagumati */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-4">
            <span className="badge badge-primary"><Building size={14} /> Peta Wilayah</span>
            <h2 className="section-title center">Lokasi Desa Ciptagumati</h2>
            <p className="section-subtitle">{villageInfo.district}, {villageInfo.regency}, {villageInfo.province} ({villageInfo.postalCode})</p>
          </div>

          <div className="map-frame card">
            <iframe
              title="Peta Desa Ciptagumati"
              src="https://maps.google.com/maps?q=Ciptagumati,+Cikalongwetan,+Kabupaten+Bandung+Barat&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
