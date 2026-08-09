import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Home, Info, BarChart2, List, Newspaper, FileText, Lock } from 'lucide-react';
import { villageInfo } from '../../data/villageData';
import './Header.css';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Profil Desa', path: '/profil', icon: Info },
    { label: 'Infografis', path: '/infografis', icon: BarChart2 },
    { label: 'Fasilitas Desa', path: '/listing', icon: List },
    { label: 'Berita', path: '/berita', icon: Newspaper },
    { label: 'PPID', path: '/ppid', icon: FileText },
  ];

  return (
    <header className={`app-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Brand / Logo with eager loading for fast LCP */}
        <NavLink to="/" className="brand-logo">
          <img
            src={villageInfo.logo}
            alt="Logo Desa Ciptagumati"
            className="logo-img"
            loading="eager"
            decoding="async"
            width="46"
            height="46"
          />
          <div className="brand-text">
            <span className="brand-name">{villageInfo.name}</span>
            <span className="brand-sub">{villageInfo.regency}</span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} className="nav-icon" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
          {/* Permanent Admin Login Action */}
          <NavLink
            to="/admin/login"
            className="nav-link admin-nav-btn"
            style={{ color: '#0058e4', fontWeight: 'bold' }}
          >
            <Lock size={15} />
            <span>Admin</span>
          </NavLink>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-overlay">
          <nav className="mobile-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            <NavLink to="/admin/login" className="mobile-nav-link" style={{ color: '#0058e4', fontWeight: 'bold' }}>
              <Lock size={20} />
              <span>Portal Admin Desa</span>
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
