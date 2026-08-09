import React from 'react';
import { NavLink } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight, ShieldCheck, Heart, Lock } from 'lucide-react';
import { villageInfo } from '../../data/villageData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="container footer-content">
        {/* Col 1: Logo & About */}
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <img src={villageInfo.logo} alt="Logo Desa Ciptagumati" className="footer-logo" />
            <div>
              <h3>{villageInfo.name}</h3>
              <p>{villageInfo.regency}</p>
            </div>
          </div>
          <p className="footer-desc">{villageInfo.description}</p>
          <div className="status-badge">
            <ShieldCheck size={18} />
            <span>Status: <strong>{villageInfo.status}</strong></span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="footer-col">
          <h4>Navigasi Halaman</h4>
          <ul className="footer-links">
            <li><NavLink to="/"><ArrowRight size={14} /> Beranda</NavLink></li>
            <li><NavLink to="/profil"><ArrowRight size={14} /> Profil Desa</NavLink></li>
            <li><NavLink to="/infografis"><ArrowRight size={14} /> Infografis & Data</NavLink></li>
            <li><NavLink to="/listing"><ArrowRight size={14} /> Fasilitas Desa</NavLink></li>
            <li><NavLink to="/berita"><ArrowRight size={14} /> Berita & Kabar Desa</NavLink></li>
            <li><NavLink to="/ppid"><ArrowRight size={14} /> Layanan PPID</NavLink></li>
            <li><NavLink to="/admin/login" style={{ color: '#38bdf8', fontWeight: 'bold' }}><Lock size={14} /> Portal Admin Desa</NavLink></li>
          </ul>
        </div>

        {/* Col 3: Contact Info */}
        <div className="footer-col">
          <h4>Kontak & Kantor Desa</h4>
          <div className="contact-item">
            <MapPin size={18} className="contact-icon" />
            <span>{villageInfo.contact.address}</span>
          </div>
          <div className="contact-item">
            <Phone size={18} className="contact-icon" />
            <span>{villageInfo.contact.phone}</span>
          </div>
          <div className="contact-item">
            <Mail size={18} className="contact-icon" />
            <span>{villageInfo.contact.email}</span>
          </div>
          <div className="contact-item">
            <Clock size={18} className="contact-icon" />
            <span>{villageInfo.contact.workingHours}</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-flex">
          <p>© {new Date().getFullYear()} {villageInfo.name} - {villageInfo.regency}. Hak Cipta Dilindungi.</p>
          <p className="credit">
            Dibuat dengan <Heart size={14} color="#e63946" fill="#e63946" /> untuk kemajuan warga Desa Ciptagumati.
            <span> | </span>
            <NavLink to="/admin/login" style={{ color: '#94a3b8', textDecoration: 'underline' }}>Login Perangkat Desa</NavLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
