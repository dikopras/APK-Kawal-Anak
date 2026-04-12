import React, { useState } from 'react';

const AddChildScreen = ({ onBack, onSave }) => {
  const [form, setForm] = useState({
    name: '', birthDate: '', gender: 'Perempuan', bloodType: 'O+',
    ht: '', wt: '', hc: ''
  });
  const [photo, setPhoto] = useState(null);

  const updateField = (field, value) => setForm({ ...form, [field]: value });

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSave = () => {
    if (!form.name.trim()) { alert('Nama anak harus diisi!'); return; }
    if (!form.birthDate) { alert('Tanggal lahir harus diisi!'); return; }
    alert(`Data anak berhasil ditambahkan! ✅\n\nNama: ${form.name}\nTanggal Lahir: ${form.birthDate}\nJenis Kelamin: ${form.gender}`);
    onBack();
  };

  return (
    <div className="screen" id="add-child-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack}>
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Tambah Anak</h2>
      </div>

      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Photo Upload */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <label style={{
            width: '100px', height: '100px', borderRadius: '20px', border: '2px dashed var(--border)',
            background: photo ? 'transparent' : 'var(--bg-secondary)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', transition: 'all 0.2s'
          }}>
            {photo ? (
              <img src={photo} alt="Foto anak" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center' }}>
                <i className="ri-camera-line" style={{ fontSize: '28px', color: 'var(--text-muted)' }}></i>
                <p style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '4px 0 0' }}>Foto Anak</p>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
          </label>
        </div>

        <div className="auth-field">
          <label><i className="ri-user-smile-line"></i> Nama Anak</label>
          <input type="text" value={form.name} onChange={e => updateField('name', e.target.value)} placeholder="Nama lengkap anak" />
        </div>

        <div className="auth-field">
          <label><i className="ri-calendar-line"></i> Tanggal Lahir</label>
          <input type="date" value={form.birthDate} onChange={e => updateField('birthDate', e.target.value)} />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <div className="auth-field" style={{ flex: 1 }}>
            <label><i className="ri-women-line"></i> Jenis Kelamin</label>
            <select value={form.gender} onChange={e => updateField('gender', e.target.value)}
              style={{ width: '100%', padding: '12px 14px', border: '1.5px solid var(--border)', borderRadius: '12px', fontSize: '14px', background: 'var(--bg-secondary)' }}>
              <option>Perempuan</option>
              <option>Laki-laki</option>
            </select>
          </div>
          <div className="auth-field" style={{ flex: 1 }}>
            <label><i className="ri-heart-pulse-line"></i> Gol. Darah</label>
            <select value={form.bloodType} onChange={e => updateField('bloodType', e.target.value)}
              style={{ width: '100%', padding: '12px 14px', border: '1.5px solid var(--border)', borderRadius: '12px', fontSize: '14px', background: 'var(--bg-secondary)' }}>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bt => <option key={bt}>{bt}</option>)}
            </select>
          </div>
        </div>

        <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
          <i className="ri-ruler-line" style={{ marginRight: '6px' }}></i>Pengukuran Awal (Opsional)
        </h4>

        <div style={{ display: 'flex', gap: '10px' }}>
          <div className="auth-field" style={{ flex: 1 }}>
            <label>Tinggi (cm)</label>
            <input type="number" step="0.1" value={form.ht} onChange={e => updateField('ht', e.target.value)} placeholder="cm" />
          </div>
          <div className="auth-field" style={{ flex: 1 }}>
            <label>Berat (kg)</label>
            <input type="number" step="0.1" value={form.wt} onChange={e => updateField('wt', e.target.value)} placeholder="kg" />
          </div>
          <div className="auth-field" style={{ flex: 1 }}>
            <label>L. Kepala (cm)</label>
            <input type="number" step="0.1" value={form.hc} onChange={e => updateField('hc', e.target.value)} placeholder="cm" />
          </div>
        </div>

        <button onClick={handleSave} style={{
          width: '100%', padding: '14px', borderRadius: '14px', border: 'none',
          background: 'var(--primary)', color: 'white', fontSize: '15px', fontWeight: 600,
          cursor: 'pointer', marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
        }}>
          <i className="ri-add-circle-line"></i> Tambah Anak
        </button>
      </div>
    </div>
  );
};

export default AddChildScreen;
