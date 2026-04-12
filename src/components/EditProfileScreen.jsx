import React, { useState } from 'react';

const EditProfileScreen = ({ profile, onBack, onSave }) => {
  const [form, setForm] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
    role: profile?.role || '',
  });

  const updateField = (field, value) => setForm({ ...form, [field]: value });

  const handleSave = () => {
    if (!form.name.trim()) { alert('Nama tidak boleh kosong!'); return; }
    onSave && onSave(form);
    alert('Profil berhasil diperbarui! ✅');
    onBack();
  };

  return (
    <div className="screen" id="edit-profile-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack}>
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Edit Profil</h2>
      </div>

      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="auth-field">
          <label><i className="ri-user-line"></i> Nama Lengkap</label>
          <input type="text" value={form.name} onChange={e => updateField('name', e.target.value)} placeholder="Nama lengkap" />
        </div>

        <div className="auth-field">
          <label><i className="ri-mail-line"></i> Email</label>
          <input type="email" value={form.email} onChange={e => updateField('email', e.target.value)} placeholder="Email" />
        </div>

        <div className="auth-field">
          <label><i className="ri-phone-line"></i> Nomor Telepon</label>
          <input type="tel" value={form.phone} onChange={e => updateField('phone', e.target.value)} placeholder="Nomor telepon" />
        </div>

        <div className="auth-field">
          <label><i className="ri-user-heart-line"></i> Status</label>
          <select value={form.role} onChange={e => updateField('role', e.target.value)}
            style={{ width: '100%', padding: '12px 14px', border: '1.5px solid var(--border)', borderRadius: '12px', fontSize: '14px', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
            <option>Ibu 1 Anak</option>
            <option>Ibu 2 Anak</option>
            <option>Ibu 3 Anak</option>
            <option>Bidan</option>
            <option>Petugas Posyandu</option>
          </select>
        </div>

        <button onClick={handleSave} style={{
          width: '100%', padding: '14px', borderRadius: '14px', border: 'none',
          background: 'var(--primary)', color: 'white', fontSize: '15px', fontWeight: 600,
          cursor: 'pointer', marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
        }}>
          <i className="ri-save-line"></i> Simpan Perubahan
        </button>
      </div>
    </div>
  );
};

export default EditProfileScreen;
