import React, { useState } from 'react';
import TeraLogo from './TeraLogo';

const LoginScreen = ({ onLogin, onGoToRegister, darkMode, onToggleDark }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [socialLoading, setSocialLoading] = useState(null); // 'google' | 'facebook' | 'apple'

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) { setError('Email harus diisi'); return; }
    if (!password) { setError('Kata sandi harus diisi'); return; }
    if (password.length < 6) { setError('Kata sandi minimal 6 karakter'); return; }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (email.includes('@') && password.length >= 6) {
        onLogin({ email, name: email.split('@')[0] });
      } else {
        setError('Email atau kata sandi tidak valid');
      }
    }, 1200);
  };

  const handleSocialLogin = (provider) => {
    setSocialLoading(provider);
    setError('');

    const socialAccounts = {
      google: { name: 'Sarah Grace Phill', email: 'sarah.grace@gmail.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
      facebook: { name: 'Sarah Grace Phill', email: 'sarah.grace@facebook.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
      apple: { name: 'Sarah Grace Phill', email: 'sarah.grace@icloud.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
    };

    // Simulate OAuth flow
    setTimeout(() => {
      setSocialLoading(null);
      const account = socialAccounts[provider];
      onLogin({ email: account.email, name: account.name, provider, avatar: account.avatar });
    }, 1800);
  };

  const providerNames = { google: 'Google', facebook: 'Facebook', apple: 'Apple' };

  return (
    <div className="auth-screen">
      <div className="auth-container">
        {/* Dark mode toggle */}
        <button className="auth-theme-toggle" onClick={onToggleDark} title={darkMode ? 'Mode Terang' : 'Mode Gelap'}>
          <i className={darkMode ? 'ri-sun-line' : 'ri-moon-line'}></i>
        </button>

        {/* Logo */}
        <div className="auth-logo">
          <TeraLogo size={90} showText={true} />
        </div>

        {/* Welcome Text */}
        <div className="auth-header">
          <h1>Selamat Datang!</h1>
          <p>Masuk ke akun Anda untuk melanjutkan</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="auth-form">
          {error && (
            <div className="auth-error">
              <i className="ri-error-warning-line"></i>
              {error}
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="login-email">
              <i className="ri-mail-line"></i> Email
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="contoh@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">
              <i className="ri-lock-line"></i> Kata Sandi
            </label>
            <div className="auth-password-wrapper">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Masukkan kata sandi"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button type="button" className="auth-toggle-pass" onClick={() => setShowPassword(!showPassword)}>
                <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
              </button>
            </div>
          </div>

          <button type="button" className="auth-forgot" onClick={() => alert('Fitur lupa kata sandi:\n\nSilakan hubungi admin TERA atau petugas posyandu untuk mereset kata sandi Anda.')}>
            Lupa kata sandi?
          </button>

          <button type="submit" className="auth-submit-btn" disabled={loading || socialLoading}>
            {loading ? (
              <><i className="ri-loader-4-line auth-spinner"></i> Memproses...</>
            ) : (
              <><i className="ri-login-box-line"></i> Masuk</>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="auth-divider">
          <span>atau masuk dengan</span>
        </div>

        {/* Social Buttons */}
        <div className="auth-social">
          <button
            className={`auth-social-btn google ${socialLoading === 'google' ? 'loading' : ''}`}
            onClick={() => handleSocialLogin('google')}
            disabled={loading || socialLoading}
          >
            {socialLoading === 'google' ? (
              <i className="ri-loader-4-line auth-spinner"></i>
            ) : (
              <><i className="ri-google-fill"></i><span>Google</span></>
            )}
          </button>
          <button
            className={`auth-social-btn facebook ${socialLoading === 'facebook' ? 'loading' : ''}`}
            onClick={() => handleSocialLogin('facebook')}
            disabled={loading || socialLoading}
          >
            {socialLoading === 'facebook' ? (
              <i className="ri-loader-4-line auth-spinner"></i>
            ) : (
              <><i className="ri-facebook-fill"></i><span>Facebook</span></>
            )}
          </button>
          <button
            className={`auth-social-btn apple ${socialLoading === 'apple' ? 'loading' : ''}`}
            onClick={() => handleSocialLogin('apple')}
            disabled={loading || socialLoading}
          >
            {socialLoading === 'apple' ? (
              <i className="ri-loader-4-line auth-spinner"></i>
            ) : (
              <><i className="ri-apple-fill"></i><span>Apple</span></>
            )}
          </button>
        </div>

        {/* Social loading indicator */}
        {socialLoading && (
          <div style={{
            textAlign: 'center', padding: '8px', fontSize: '13px', color: 'var(--primary)',
            fontWeight: 600, animation: 'fadeIn 0.3s ease'
          }}>
            <i className="ri-shield-check-line" style={{ marginRight: '4px' }}></i>
            Menghubungkan ke {providerNames[socialLoading]}...
          </div>
        )}

        {/* Register Link */}
        <div className="auth-switch">
          <p>Belum punya akun? <button onClick={onGoToRegister}>Daftar Sekarang</button></p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
