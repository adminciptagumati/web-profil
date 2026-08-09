import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import ProfilDesa from './pages/ProfilDesa';
import Infografis from './pages/Infografis';
import Listing from './pages/Listing';
import Berita from './pages/Berita';
import PPID from './pages/PPID';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="profil" element={<ProfilDesa />} />
          <Route path="infografis" element={<Infografis />} />
          <Route path="listing" element={<Listing />} />
          <Route path="berita" element={<Berita />} />
          <Route path="ppid" element={<PPID />} />
          {/* Catch-all route fallback */}
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Router>
  );
}
