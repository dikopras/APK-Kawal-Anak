import React, { useState } from 'react';

const MomProfileScreen = ({ profile, onLogout, onOpenEditProfile, onOpenSecurity, onOpenNotifSettings, onAddChild, darkMode, onToggleDark }) => {
  const [editingMood, setEditingMood] = useState(false);
  const [mood, setMood] = useState(profile?.howYouAre || '');
  const [symptoms, setSymptoms] = useState(profile?.symptoms || []);
  const [newSymptom, setNewSymptom] = useState('');
  const [coverImg, setCoverImg] = useState(profile?.cover || '');
  const [avatarImg, setAvatarImg] = useState(profile?.avatar || '');

  if (!profile) return null;

  const handleAddSymptom = () => {
    if (newSymptom.trim()) {
      setSymptoms([...symptoms, newSymptom.trim()]);
      setNewSymptom('');
    }
  };

  const handleRemoveSymptom = (idx) => {
    setSymptoms(symptoms.filter((_, i) => i !== idx));
  };

  const handleCoverChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setCoverImg(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleAvatarChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAvatarImg(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className="screen" id="mom-profile-screen">
      {/* Header */}
      <div className="mom-header">
        <h2>Profil Ibu</h2>
      </div>

      {/* Cover Photo */}
      <div className="mom-cover">
        <img src={coverImg} alt="Sampul" className="mom-cover-img" />
        <label className="mom-cover-edit" aria-label="Ganti foto sampul" style={{ cursor: 'pointer' }}>
          <i className="ri-camera-line"></i>
          <input type="file" accept="image/*" onChange={handleCoverChange} style={{ display: 'none' }} />
        </label>
      </div>

      {/* Avatar */}
      <div className="mom-avatar-wrapper">
        <img src={avatarImg} alt={profile.name} className="mom-avatar" />
        <label className="mom-avatar-edit" aria-label="Ganti foto profil" style={{ cursor: 'pointer' }}>
          <i className="ri-camera-line"></i>
          <input type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
        </label>
      </div>

      {/* Name & Info */}
      <div className="mom-name-section">
        <h3>{profile.name}</h3>
        <span className="mom-role-badge">{profile.role}</span>
        <div className="mom-uid">
          UID {profile.uid}
          <i className="ri-file-copy-line" style={{ cursor: 'pointer' }}
            onClick={() => { navigator.clipboard?.writeText(profile.uid); alert('UID berhasil disalin!'); }}></i>
        </div>
      </div>

      {/* Akun Anda */}
      <div className="account-section">
        <div className="account-section-label">Akun Anda</div>
        <div className="account-row" onClick={() => onOpenEditProfile && onOpenEditProfile()}>
          <div className="account-row-icon"><i className="ri-user-3-line"></i></div>
          <span className="account-row-text">Profil</span>
          <i className="ri-arrow-right-s-line account-row-arrow"></i>
        </div>
      </div>

      {/* Pengaturan Akun */}
      <div className="account-section" style={{ paddingTop: 0 }}>
        <div className="account-section-label">Pengaturan Akun</div>
        <div className="account-row" onClick={() => onOpenSecurity && onOpenSecurity()}>
          <div className="account-row-icon"><i className="ri-lock-line"></i></div>
          <span className="account-row-text">Kata Sandi & Keamanan</span>
          <i className="ri-arrow-right-s-line account-row-arrow"></i>
        </div>
        <div className="account-row" onClick={() => onOpenNotifSettings && onOpenNotifSettings()}>
          <div className="account-row-icon"><i className="ri-notification-3-line"></i></div>
          <span className="account-row-text">Notifikasi</span>
          <i className="ri-arrow-right-s-line account-row-arrow"></i>
        </div>
        <div className="account-row" onClick={onToggleDark}>
          <div className="account-row-icon">
            <i className={darkMode ? 'ri-moon-fill' : 'ri-sun-line'}></i>
          </div>
          <span className="account-row-text">Mode {darkMode ? 'Gelap' : 'Terang'}</span>
          <div className="theme-toggle-switch">
            <div className={`theme-toggle-track ${darkMode ? 'dark' : ''}`}>
              <div className="theme-toggle-thumb">
                <i className={darkMode ? 'ri-moon-fill' : 'ri-sun-fill'} style={{ fontSize: '12px' }}></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="action-links">
        <div className="account-section-label">Aksi</div>
        <button className="action-link add-child" onClick={() => onAddChild && onAddChild()}>
          <i className="ri-add-circle-line" style={{ marginRight: '6px' }}></i>Tambah Anak
        </button>
        <button className="action-link logout" onClick={() => { if (confirm('Apakah Anda yakin ingin keluar?')) { onLogout && onLogout(); } }}>
          <i className="ri-logout-box-r-line" style={{ marginRight: '6px' }}></i>Keluar
        </button>
      </div>

      {/* Kondisi Anda */}
      <div className="health-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4>Kondisi Anda Hari Ini</h4>
          <button onClick={() => setEditingMood(!editingMood)}
            style={{ border: 'none', background: 'none', color: 'var(--primary)', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
            {editingMood ? 'Simpan' : 'Ubah'}
          </button>
        </div>
        {editingMood ? (
          <input
            type="text"
            value={mood}
            onChange={e => setMood(e.target.value)}
            style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px', marginTop: '6px' }}
            placeholder="Bagaimana perasaan Anda hari ini?"
          />
        ) : (
          <p>{mood}</p>
        )}
      </div>

      <div className="health-card" style={{ marginTop: '-4px' }}>
        <h4>Gejala</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
          {symptoms.map((s, idx) => (
            <span key={idx} style={{
              padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 500,
              background: 'var(--status-warning-bg)', color: '#E65100',
              display: 'flex', alignItems: 'center', gap: '4px'
            }}>
              {s}
              <i className="ri-close-circle-fill" style={{ cursor: 'pointer', fontSize: '14px' }}
                onClick={() => handleRemoveSymptom(idx)}></i>
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
          <input
            type="text"
            value={newSymptom}
            onChange={e => setNewSymptom(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddSymptom()}
            placeholder="Tambah gejala..."
            style={{ flex: 1, padding: '8px 12px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}
          />
          <button onClick={handleAddSymptom}
            style={{
              padding: '8px 14px', borderRadius: '8px', border: 'none',
              background: 'var(--primary)', color: 'white', fontSize: '12px', fontWeight: 600, cursor: 'pointer'
            }}>
            Tambah
          </button>
        </div>
      </div>
    </div>
  );
};

export default MomProfileScreen;
