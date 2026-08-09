import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { villageInfo } from '../../data/villageData';
import './AdminLogin.css';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('superadmin');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Save simulated admin session
    sessionStorage.setItem('adminSession', JSON.stringify({
      username: username || 'admin_ciptagumati',
      role: role,
      name: role === 'superadmin' ? 'Bpk Tedi Irawan, S.IP' : 'Dadan Sundayana (Sekdes)',
      loggedInAt: new Date().toISOString()
    }));
    navigate('/admin');
  };

  const handlePreset = (presetRole, defaultUser) => {
    setRole(presetRole);
    setUsername(defaultUser);
    setPassword('ciptagumati2026');
  };

  return (
    <div className="admin-login-page">
      <div className="login-card card">
        <div className="login-header">
          <img src={villageInfo.logo} alt="Logo Ciptagumati" className="login-logo" />
          <h2>Panel Admin Desa Ciptagumati</h2>
          <p>Kecamatan Cikalongwetan, Kabupaten Bandung Barat</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label><User size={16} /> Nama Pengguna / Email Admin</label>
            <input
              type="text"
              placeholder="Masukkan username admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label><Lock size={16} /> Kata Sandi (Password)</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">
            Masuk ke Dashboard Admin <ArrowRight size={16} />
          </button>
        </form>

        {/* Quick Demo Presets */}
        <div className="demo-presets">
          <span>Pilih Akun Demo Perangkat Desa:</span>
          <div className="preset-buttons">
            <button
              className="preset-btn"
              onClick={() => handlePreset('superadmin', 'kades_tedi')}
            >
              <Shield size={14} color="#0058e4" /> Super Admin (Kades/Sekdes)
            </button>
            <button
              className="preset-btn"
              onClick={() => handlePreset('kasi_pem', 'kasi_tria')}
            >
              <User size={14} color="#137333" /> Kasi Pemerintahan (Statistik)
            </button>
          </div>
        </div>

        <div className="login-footer">
          <NavLink to="/" className="back-link">← Kembali ke Website Publik</NavLink>
        </div>
      </div>
    </div>
  );
}

// Inline NavLink helper for login page
function NavLink({ to, children, className }) {
  return <a href={to} className={className}>{children}</a>;
}
