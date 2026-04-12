import React, { useState } from 'react';
import TeraLogo from './TeraLogo';

const RegisterScreen = ({ onRegister, onGoToLogin, darkMode, onToggleDark }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

  const updateField = (field, value) => setForm({ ...form, [field]: value });

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) { setError('Nama lengkap harus diisi'); return; }
    if (!form.email.includes('@')) { setError('Email tidak valid'); return; }
    if (!form.phone.trim()) { setError('Nomor telepon harus diisi'); return; }
    if (form.password.length < 6) { setError('Kata sandi minimal 6 karakter'); return; }
    if (form.password !== form.confirmPassword) { setError('Konfirmasi kata sandi tidak cocok'); return; }
    if (!agreed) { setError('Anda harus menyetujui syarat dan ketentuan'); return; }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onRegister({ email: form.email, name: form.name });
    }, 1500);
  };

  return (
    <div className="auth-screen">
      <div className="auth-container">
        {/* Dark mode toggle */}
        <button className="auth-theme-toggle" onClick={onToggleDark} title={darkMode ? 'Mode Terang' : 'Mode Gelap'}>
          <i className={darkMode ? 'ri-sun-line' : 'ri-moon-line'}></i>
        </button>

        {/* Logo */}
        <div className="auth-logo">
          <TeraLogo size={70} showText={false} />
        </div>

        {/* Header */}
        <div className="auth-header">
          <h1>Buat Akun Baru</h1>
          <p>Daftarkan diri Anda untuk mulai memantau tumbuh kembang si kecil</p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="auth-form">
          {error && (
            <div className="auth-error">
              <i className="ri-error-warning-line"></i>
              {error}
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="reg-name">
              <i className="ri-user-line"></i> Nama Lengkap
            </label>
            <input
              id="reg-name"
              type="text"
              placeholder="Masukkan nama lengkap"
              value={form.name}
              onChange={e => updateField('name', e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-email">
              <i className="ri-mail-line"></i> Email
            </label>
            <input
              id="reg-email"
              type="email"
              placeholder="contoh@email.com"
              value={form.email}
              onChange={e => updateField('email', e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-phone">
              <i className="ri-phone-line"></i> Nomor Telepon
            </label>
            <input
              id="reg-phone"
              type="tel"
              placeholder="+62 812 3456 7890"
              value={form.phone}
              onChange={e => updateField('phone', e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-password">
              <i className="ri-lock-line"></i> Kata Sandi
            </label>
            <div className="auth-password-wrapper">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Minimal 6 karakter"
                value={form.password}
                onChange={e => updateField('password', e.target.value)}
              />
              <button type="button" className="auth-toggle-pass" onClick={() => setShowPassword(!showPassword)}>
                <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
              </button>
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="reg-confirm">
              <i className="ri-lock-check-line"></i> Konfirmasi Kata Sandi
            </label>
            <input
              id="reg-confirm"
              type="password"
              placeholder="Ulangi kata sandi"
              value={form.confirmPassword}
              onChange={e => updateField('confirmPassword', e.target.value)}
            />
          </div>

          {/* Terms */}
          <label className="auth-checkbox">
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
            <span>Saya menyetujui <button type="button" onClick={() => alert('Syarat & Ketentuan TERA:\n\n1. Data anak akan dijaga kerahasiaannya\n2. Layanan gratis untuk seluruh pengguna\n3. Data hanya digunakan untuk monitoring tumbuh kembang\n4. Pengguna bertanggung jawab atas keakuratan data yang dimasukkan')} style={{ color: 'var(--primary)', fontWeight: 600, border: 'none', background: 'none', cursor: 'pointer', padding: 0, fontSize: 'inherit' }}>Syarat & Ketentuan</button></span>
          </label>

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? (
              <><i className="ri-loader-4-line auth-spinner"></i> Mendaftar...</>
            ) : (
              <><i className="ri-user-add-line"></i> Daftar Sekarang</>
            )}
          </button>
        </form>

        {/* Login Link */}
        <div className="auth-switch">
          <p>Sudah punya akun? <button onClick={onGoToLogin}>Masuk</button></p>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;
