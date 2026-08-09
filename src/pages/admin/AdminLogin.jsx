import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, User, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { villageInfo } from '../../data/villageData';
import { supabase } from '../../lib/supabase';
import './AdminLogin.css';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Valid Accounts List for Pemdes Ciptagumati
  const validAccounts = [
    { username: 'admin', pass: 'ciptagumati2026', role: 'superadmin', name: 'Bpk Tedi Irawan, S.IP (Kades)' },
    { username: 'kades_tedi', pass: 'ciptagumati2026', role: 'superadmin', name: 'Bpk Tedi Irawan, S.IP (Kades)' },
    { username: 'sekdes_dadan', pass: 'ciptagumati2026', role: 'sekdes', name: 'Dadan Sundayana (Sekdes)' },
    { username: 'kasi_tria', pass: 'ciptagumati2026', role: 'kasi_pem', name: 'Tria Yulianti, SE (Kasi Pem)' },
    { username: 'admin_ciptagumati', pass: 'admin2026', role: 'superadmin', name: 'Admin Pemdes Ciptagumati' }
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    // 1. Try Supabase Auth if configured
    if (supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: username,
          password: password
        });
        if (!error && data.user) {
          sessionStorage.setItem('adminSession', JSON.stringify({
            username: data.user.email,
            role: 'superadmin',
            name: data.user.user_metadata?.full_name || 'Admin Pemdes Ciptagumati',
            token: data.session.access_token,
            loggedInAt: new Date().toISOString()
          }));
          setIsLoading(false);
          navigate('/admin');
          return;
        }
      } catch (err) {
        // Fallthrough to local Pemdes credentials check
      }
    }

    // 2. Validate Pemdes Village Official Accounts
    const matchedAccount = validAccounts.find(
      acc => acc.username.toLowerCase() === username.trim().toLowerCase() && acc.pass === password
    );

    if (matchedAccount) {
      sessionStorage.setItem('adminSession', JSON.stringify({
        username: matchedAccount.username,
        role: matchedAccount.role,
        name: matchedAccount.name,
        loggedInAt: new Date().toISOString()
      }));
      setIsLoading(false);
      navigate('/admin');
    } else {
      setIsLoading(false);
      setErrorMessage('Nama pengguna atau kata sandi tidak cocok. Silakan periksa kembali kredensial Anda.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-card card">
        <div className="login-header">
          <img src={villageInfo.logo} alt="Logo Ciptagumati" className="login-logo" />
          <h2>Panel Admin Desa Ciptagumati</h2>
          <p>Kecamatan Cikalongwetan, Kabupaten Bandung Barat</p>
        </div>

        {errorMessage && (
          <div className="login-alert" style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#991b1b', padding: '0.85rem 1rem', borderRadius: '10px', fontSize: '0.875rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={18} color="#dc2626" className="flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group mb-3">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
              <User size={16} color="#0058e4" /> Nama Pengguna / ID Perangkat
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Masukkan username admin..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-4">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
              <Lock size={16} color="#0058e4" /> Kata Sandi (Password)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingRight: '2.5rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                aria-label="Toggle Password Visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
            {isLoading ? 'Memverifikasi...' : 'Masuk ke Dashboard Admin'} <ArrowRight size={16} />
          </button>
        </form>

        <div className="login-footer" style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link to="/" className="back-link" style={{ color: 'var(--primary-700)', fontSize: '0.9rem', fontWeight: '600' }}>
            ← Kembali ke Website Publik Desa
          </Link>
        </div>
      </div>
    </div>
  );
}
