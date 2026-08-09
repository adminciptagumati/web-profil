import React from 'react';
import { Users, Home, Award, MapPin, Layers, HeartPulse } from 'lucide-react';
import { villageInfo } from '../../data/villageData';
import './StatsSection.css';

export default function StatsSection() {
  const statsList = [
    {
      label: 'Jumlah Penduduk',
      value: villageInfo.stats.population.toLocaleString('id-ID'),
      sub: `${villageInfo.stats.male.toLocaleString('id-ID')} Laki-laki / ${villageInfo.stats.female.toLocaleString('id-ID')} Perempuan`,
      icon: Users,
      color: '#0969ff'
    },
    {
      label: 'Jumlah Kepala Keluarga',
      value: villageInfo.stats.households.toLocaleString('id-ID'),
      sub: 'KK terdaftar di Desa Ciptagumati',
      icon: Home,
      color: '#326A00'
    },
    {
      label: 'Wilayah Administrasi',
      value: `${villageInfo.stats.dusuns} Dusun`,
      sub: `${villageInfo.stats.rwCount} RW / ${villageInfo.stats.rtCount} RT`,
      icon: Layers,
      color: '#8b5cf6'
    },
    {
      label: 'Disabilitas Jiwa',
      value: `${villageInfo.stats.disabilitasCount} Jiwa`,
      sub: 'Dalam perlindungan & binaan sosial',
      icon: HeartPulse,
      color: '#e11d48'
    }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="stat-card card">
                <div className="stat-icon-wrapper" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                  <Icon size={28} />
                </div>
                <div className="stat-info">
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                  <span className="stat-sub">{stat.sub}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
