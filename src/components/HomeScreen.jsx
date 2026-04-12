import React, { useState } from 'react';

const HomeScreen = ({ children, momName, onSelectChild, onGoToArticles, onGoToChild, onShowNotifications, onShowJournal }) => {
  const [activeChild, setActiveChild] = useState(0);
  const [showNotif, setShowNotif] = useState(false);
  const currentChild = children[activeChild];

  const notifications = [
    { id: 1, text: 'Jadwal imunisasi DPT Dosis 2 untuk El Maria besok!', time: '1 jam lalu', icon: 'ri-syringe-line', color: '#F44336' },
    { id: 2, text: 'Kunjungan Posyandu Melati dijadwalkan 15 April 2026', time: '3 jam lalu', icon: 'ri-calendar-line', color: '#FF9800' },
    { id: 3, text: 'Artikel baru: Tips Nutrisi untuk Balita', time: '5 jam lalu', icon: 'ri-article-line', color: '#4CAF50' },
  ];

  return (
    <div className="screen" id="home-screen">
      {/* Header */}
      <div className="home-header">
        <div className="home-top-row">
          <div>
            <div className="home-welcome">Selamat Datang Kembali</div>
            <h1 className="home-name">{momName}</h1>
          </div>
          <div className="home-icons">
            <button className="home-icon-btn" id="btn-notification" aria-label="Notifikasi" onClick={() => setShowNotif(!showNotif)}>
              <i className="ri-notification-3-line"></i>
              <span className="notif-badge"></span>
            </button>
            <button className="home-icon-btn" id="btn-menu" aria-label="Menu" onClick={() => alert('Menu: Pengaturan, Bantuan, Tentang Aplikasi')}>
              <i className="ri-apps-line"></i>
            </button>
          </div>
        </div>

        <div className="home-search-row">
          <div className="home-search">
            <i className="ri-search-line"></i>
            <input type="text" placeholder="Cari..." id="home-search-input" />
          </div>
          <button className="search-bookmark" aria-label="Tandai" onClick={() => onGoToArticles && onGoToArticles()}>
            <i className="ri-bookmark-line"></i>
          </button>
        </div>
      </div>

      {/* Notification Dropdown */}
      {showNotif && (
        <div style={{
          margin: '0 20px', background: 'white', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
          overflow: 'hidden', animation: 'scaleIn 0.3s ease', position: 'relative', zIndex: 50
        }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
              <i className="ri-notification-3-fill" style={{ color: 'var(--primary)', marginRight: '6px' }}></i>
              Notifikasi
            </h4>
            <button onClick={() => setShowNotif(false)} style={{ border: 'none', background: 'none', fontSize: '18px', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <i className="ri-close-line"></i>
            </button>
          </div>
          {notifications.map(n => (
            <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '10px', alignItems: 'flex-start', cursor: 'pointer' }}
              onClick={() => { setShowNotif(false); alert(n.text); }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: n.color + '20', color: n.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                <i className={n.icon}></i>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: 1.4, margin: 0 }}>{n.text}</p>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Baby Summary Card */}
      {currentChild && (
        <div className="baby-summary-card" onClick={() => onSelectChild && onSelectChild(currentChild)} style={{ cursor: 'pointer' }}>
          <div className="baby-summary-header">
            <img src={currentChild.photo} alt={currentChild.name} className="baby-avatar-small" />
            <div className="baby-info">
              <h4>{currentChild.name}</h4>
              <p>{currentChild.ageShort}</p>
            </div>
            <span className="baby-status-badge">{currentChild.status}</span>
          </div>
          <div className="baby-metrics-row">
            <div className="baby-metric">
              <label>Tinggi Bayi</label>
              <span>{currentChild.htHome} <small>cm</small></span>
            </div>
            <div className="baby-metric">
              <label>Berat Bayi</label>
              <span>{currentChild.wtHome} <small>gr</small></span>
            </div>
            <div className="baby-metric">
              <label>L. Kepala</label>
              <span>{currentChild.hcHome}<small>cm</small></span>
            </div>
          </div>
          <div className="card-dots">
            {children.map((_, idx) => (
              <button
                key={idx}
                className={`card-dot ${idx === activeChild ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveChild(idx);
                }}
                aria-label={`Pilih anak ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Postpartum Daily Journal */}
      <div className="journal-section" onClick={() => onShowJournal && onShowJournal()} style={{ cursor: 'pointer' }}>
        <div className="journal-title">
          <div className="journal-title-icon">
            <i className="ri-calendar-schedule-line"></i>
          </div>
          <h3>Jurnal Harian Ibu</h3>
        </div>
        <p>Sudahkah Anda memperbarui jurnal hari ini?</p>
        <button className="journal-link" id="btn-update-journal" onClick={(e) => { e.stopPropagation(); onShowJournal && onShowJournal(); }}>
          Perbarui Jurnal <i className="ri-arrow-right-line"></i>
        </button>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: '0 20px 20px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>Aksi Cepat</h4>
        <div style={{ display: 'flex', gap: '10px' }}>
          {[
            { icon: 'ri-ruler-line', label: 'Tambah Ukuran', color: 'var(--measurement-bg)', iconColor: 'var(--measurement-icon)', action: () => onGoToChild && onGoToChild() },
            { icon: 'ri-syringe-line', label: 'Cek Vaksin', color: 'var(--vaccine-bg)', iconColor: '#F5A623', action: () => onGoToChild && onGoToChild() },
            { icon: 'ri-article-line', label: 'Baca Artikel', color: 'var(--primary-light)', iconColor: 'var(--primary)', action: () => onGoToArticles && onGoToArticles() },
          ].map((action, idx) => (
            <div key={idx} style={{
              flex: 1, padding: '14px 10px', borderRadius: 'var(--radius-lg)',
              background: action.color, textAlign: 'center', cursor: 'pointer',
              transition: 'all 0.2s', border: '1px solid transparent'
            }}
            onClick={action.action}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
            >
              <i className={action.icon} style={{ fontSize: '24px', color: action.iconColor, display: 'block', marginBottom: '6px' }}></i>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{action.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Jadwal Mendatang */}
      <div style={{ padding: '0 20px 20px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>Jadwal Mendatang</h4>
        {[
          { title: 'Posyandu Melati', date: '15 Apr 2026', time: '08:00 WIB', icon: 'ri-hospital-line', color: '#4CAF50' },
          { title: 'Imunisasi DPT Dosis 2', date: '20 Apr 2026', time: '09:00 WIB', icon: 'ri-syringe-line', color: '#FF9800' },
        ].map((item, idx) => (
          <div key={idx} style={{
            display: 'flex', alignItems: 'center', gap: '12px', padding: '14px',
            background: 'var(--bg-secondary)', borderRadius: '14px', marginBottom: '8px',
            cursor: 'pointer', transition: 'all 0.2s'
          }}
          onClick={() => alert(`Detail: ${item.title}\nTanggal: ${item.date}\nWaktu: ${item.time}`)}
          >
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: item.color + '20', color: item.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px'
            }}>
              <i className={item.icon}></i>
            </div>
            <div style={{ flex: 1 }}>
              <h5 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{item.title}</h5>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0' }}>{item.date} · {item.time}</p>
            </div>
            <i className="ri-arrow-right-s-line" style={{ color: 'var(--text-muted)' }}></i>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
