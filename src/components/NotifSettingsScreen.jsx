import React, { useState } from 'react';

const NotifSettingsScreen = ({ onBack }) => {
  const [settings, setSettings] = useState({
    imunisasi: true,
    posyandu: true,
    artikel: true,
    pengukuran: false,
    tips: true,
    promo: false,
  });

  const toggleSetting = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const notifItems = [
    { key: 'imunisasi', icon: 'ri-syringe-line', label: 'Jadwal Imunisasi', desc: 'Pengingat jadwal vaksinasi anak', color: '#F44336' },
    { key: 'posyandu', icon: 'ri-hospital-line', label: 'Kunjungan Posyandu', desc: 'Pengingat jadwal kunjungan posyandu', color: '#FF9800' },
    { key: 'artikel', icon: 'ri-article-line', label: 'Artikel Baru', desc: 'Notifikasi artikel kesehatan terbaru', color: '#4CAF50' },
    { key: 'pengukuran', icon: 'ri-ruler-line', label: 'Pengingat Pengukuran', desc: 'Pengingat untuk mengukur tumbuh kembang', color: '#2196F3' },
    { key: 'tips', icon: 'ri-lightbulb-line', label: 'Tips Harian', desc: 'Tips nutrisi dan parenting harian', color: '#9C27B0' },
    { key: 'promo', icon: 'ri-megaphone-line', label: 'Info & Promo', desc: 'Informasi program dan promo kesehatan', color: '#607D8B' },
  ];

  return (
    <div className="screen" id="notif-settings-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack}>
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Pengaturan Notifikasi</h2>
      </div>

      <div style={{ padding: '16px 20px' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.5 }}>
          Atur notifikasi mana yang ingin Anda terima. Anda dapat mengaktifkan atau menonaktifkan setiap jenis notifikasi.
        </p>

        {notifItems.map(item => (
          <div key={item.key} style={{
            display: 'flex', alignItems: 'center', gap: '12px', padding: '14px',
            background: 'var(--surface)', border: '1px solid var(--border-light)', borderRadius: '14px',
            marginBottom: '10px', cursor: 'pointer', transition: 'all 0.2s'
          }}
          onClick={() => toggleSetting(item.key)}
          >
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: item.color + '18', color: item.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0
            }}>
              <i className={item.icon}></i>
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', display: 'block' }}>{item.label}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.desc}</span>
            </div>
            <div style={{
              width: '48px', height: '28px', borderRadius: '14px',
              background: settings[item.key] ? 'var(--primary)' : 'var(--bg-tertiary)',
              padding: '3px', transition: 'all 0.3s ease', cursor: 'pointer', flexShrink: 0
            }}>
              <div style={{
                width: '22px', height: '22px', borderRadius: '50%', background: 'white',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                transform: settings[item.key] ? 'translateX(20px)' : 'translateX(0)',
                transition: 'transform 0.3s ease'
              }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotifSettingsScreen;
