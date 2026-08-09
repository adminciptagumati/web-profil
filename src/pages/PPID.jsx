import React from 'react';
import { FileText, Download, ShieldCheck, Info } from 'lucide-react';
import { ppidCategories } from '../data/ppidData';
import { villageInfo } from '../data/villageData';
import './Pages.css';

export default function PPID() {
  return (
    <div className="ppid-page">
      <div className="page-header-banner">
        <div className="container">
          <h1>PPID (Pejabat Pengelola Informasi & Dokumentasi)</h1>
          <p>Layanan keterbukaan informasi publik dan akuntabilitas Pemerintah Desa Tamang</p>
        </div>
      </div>

      <div className="container">
        {/* Informational Banner */}
        <div className="card ppid-info-box mb-5">
          <ShieldCheck size={48} color="#0058e4" className="flex-shrink-0" />
          <div>
            <h2>Komitmen Keterbukaan Informasi Publik</h2>
            <p>
              Sesuai UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik, TIM PPID Desa Tamang siap memberikan akses informasi transparan mengenai kebijakan, pengelolaan anggaran, dan dokumen resmi desa bagi seluruh warga.
            </p>
          </div>
        </div>

        {/* Categories of Documents */}
        <div className="ppid-categories-list mb-5">
          {ppidCategories.map((cat, idx) => (
            <div key={idx} className="card ppid-cat-card mb-4">
              <div className="cat-header">
                <h3><FileText size={20} color="#0058e4" /> {cat.title}</h3>
                <p>{cat.description}</p>
              </div>

              <div className="doc-list">
                {cat.documents.map((doc, dIdx) => (
                  <div key={dIdx} className="doc-item">
                    <div className="doc-info">
                      <span className="doc-name">{doc.name}</span>
                      <span className="doc-meta">Format: {doc.fileType} ({doc.size})</span>
                    </div>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => alert(`Mengunduh dokumen: ${doc.name}`)}
                    >
                      <Download size={14} /> Unduh
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
