import React, { useState } from 'react';

const SecurityScreen = ({ onBack }) => {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const handleChangePassword = () => {
    if (!currentPass) { alert('Masukkan kata sandi saat ini!'); return; }
    if (newPass.length < 6) { alert('Kata sandi baru minimal 6 karakter!'); return; }
    if (newPass !== confirmPass) { alert('Konfirmasi kata sandi tidak cocok!'); return; }
    alert('Kata sandi berhasil diubah! ✅');
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
  };

  return (
    <div className="screen" id="security-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack}>
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Kata Sandi & Keamanan</h2>
      </div>

      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Change Password Section */}
        <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>Ubah Kata Sandi</h4>

        <div className="auth-field">
          <label><i className="ri-lock-line"></i> Kata Sandi Saat Ini</label>
          <div className="auth-password-wrapper">
            <input type={showCurrent ? 'text' : 'password'} value={currentPass} onChange={e => setCurrentPass(e.target.value)} placeholder="Masukkan kata sandi saat ini" />
            <button type="button" className="auth-toggle-pass" onClick={() => setShowCurrent(!showCurrent)}>
              <i className={showCurrent ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
            </button>
          </div>
        </div>

        <div className="auth-field">
          <label><i className="ri-lock-password-line"></i> Kata Sandi Baru</label>
          <div className="auth-password-wrapper">
            <input type={showNew ? 'text' : 'password'} value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="Minimal 6 karakter" />
            <button type="button" className="auth-toggle-pass" onClick={() => setShowNew(!showNew)}>
              <i className={showNew ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
            </button>
          </div>
        </div>

        <div className="auth-field">
          <label><i className="ri-lock-check-line"></i> Konfirmasi Kata Sandi Baru</label>
          <input type="password" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} placeholder="Ulangi kata sandi baru" />
        </div>

        <button onClick={handleChangePassword} style={{
          width: '100%', padding: '14px', borderRadius: '14px', border: 'none',
          background: 'var(--primary)', color: 'white', fontSize: '15px', fontWeight: 600,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
        }}>
          <i className="ri-shield-check-line"></i> Ubah Kata Sandi
        </button>

        {/* Security Info */}
        <div style={{ marginTop: '16px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>Keamanan Akun</h4>
          {[
            { icon: 'ri-shield-check-line', label: 'Verifikasi Email', status: 'Terverifikasi', color: '#4CAF50' },
            { icon: 'ri-smartphone-line', label: 'Verifikasi Telepon', status: 'Terverifikasi', color: '#4CAF50' },
            { icon: 'ri-time-line', label: 'Login Terakhir', status: 'Hari ini, 08:30 WIB', color: 'var(--text-muted)' },
          ].map((item, idx) => (
            <div key={idx} style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px',
              background: 'var(--bg-secondary)', borderRadius: '12px', marginBottom: '8px'
            }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: item.color + '20', color: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                <i className={item.icon}></i>
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>{item.label}</span>
                <p style={{ fontSize: '12px', color: item.color, margin: '2px 0 0', fontWeight: 600 }}>{item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecurityScreen;
