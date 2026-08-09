import React, { useState } from 'react';
import { Search, Calendar, User, Bell } from 'lucide-react';
import { getStoredNews, announcementList } from '../data/newsData';
import './Pages.css';

export default function Berita() {
  const [searchTerm, setSearchTerm] = useState('');
  const newsList = getStoredNews();

  const filteredNews = newsList.filter(news =>
    news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    news.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="berita-page">
      <div className="page-header-banner">
        <div className="container">
          <h1>Berita & Pengumuman Desa</h1>
          <p>Kabar terkini seputar kegiatan, pembangunan, dan pengumuman warga Desa Ciptagumati</p>
        </div>
      </div>

      <div className="container">
        {/* Search Bar */}
        <div className="search-box mb-5">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Cari berita atau kegiatan desa..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid-2-col-sidebar mb-5">
          {/* Main News List */}
          <div className="main-news-col">
            <h2 className="section-title mb-4">Artikel Berita ({filteredNews.length})</h2>
            <div className="news-vertical-list">
              {filteredNews.map((news) => (
                <div key={news.id} className="card news-horizontal-card">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="news-h-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="news-h-body">
                    <span className="badge badge-primary mb-2">{news.category}</span>
                    <h3 className="news-h-title">{news.title}</h3>
                    <p className="news-h-excerpt">{news.excerpt}</p>
                    <div className="news-meta">
                      <span><Calendar size={13} /> {news.date}</span>
                      <span><User size={13} /> {news.author}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Pengumuman */}
          <div className="sidebar-col">
            <div className="card announcement-box">
              <div className="announcement-header">
                <Bell size={20} color="#0058e4" />
                <h3>Pengumuman Penting</h3>
              </div>
              <div className="announcement-list">
                {announcementList.map((ann) => (
                  <div key={ann.id} className="ann-item">
                    <span className="ann-date">{ann.date}</span>
                    <h4 className="ann-title">{ann.title}</h4>
                    <p className="ann-loc">📍 {ann.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
