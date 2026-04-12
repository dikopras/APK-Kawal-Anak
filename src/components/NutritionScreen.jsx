import React from 'react';

const NutritionScreen = ({ child, onBack }) => {
  if (!child) return null;

  return (
    <div className="screen" id="nutrition-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack} aria-label="Kembali">
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Riwayat Nutrisi</h2>
      </div>

      {/* Child Mini Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 20px 16px' }}>
        <img src={child.photo} alt={child.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{child.name}</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{child.age}</p>
        </div>
      </div>

      {/* Current Nutrition Status */}
      <div style={{ margin: '0 20px 16px', padding: '16px', background: 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD0 100%)', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(233,30,144,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="ri-leaf-line" style={{ fontSize: '18px', color: '#E91E90' }}></i>
          </div>
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Status Nutrisi Saat Ini</h4>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{child.nutrition && child.nutrition[0] ? child.nutrition[0].type : 'Belum ada data'}</span>
          </div>
        </div>
        {child.nutrition && child.nutrition[0] && (
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{child.nutrition[0].note}</p>
        )}
      </div>

      {/* Tips Nutrisi */}
      <div style={{ padding: '0 20px 12px' }}>
        <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>Tips Nutrisi</h4>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {[
            { icon: 'ri-drop-line', title: 'ASI Eksklusif', desc: '6 bulan pertama', bg: '#E3F2FD', color: '#1976D2' },
            { icon: 'ri-restaurant-line', title: 'MPASI', desc: 'Mulai usia 6 bulan', bg: '#FFF3E0', color: '#E65100' },
            { icon: 'ri-cup-line', title: 'Vitamin', desc: 'Sesuai anjuran dokter', bg: '#E8F5E9', color: '#388E3C' },
          ].map((tip, idx) => (
            <div key={idx} style={{
              minWidth: '130px', padding: '14px 12px', borderRadius: '14px', background: tip.bg,
              textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0
            }}
            onClick={() => alert(`${tip.title}\n\n${tip.desc}\n\nKonsultasikan dengan dokter atau bidan untuk informasi lebih lanjut.`)}
            >
              <i className={tip.icon} style={{ fontSize: '22px', color: tip.color, display: 'block', marginBottom: '6px' }}></i>
              <span style={{ fontSize: '12px', fontWeight: 600, color: tip.color, display: 'block' }}>{tip.title}</span>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{tip.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Nutrition Timeline */}
      <div style={{ padding: '0 20px' }}>
        <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>Riwayat</h4>
      </div>
      <div className="timeline-list">
        {child.nutrition && child.nutrition.map((n, idx) => (
          <div key={idx} className="timeline-item"
            onClick={() => alert(`Detail Nutrisi\n\nTanggal: ${new Date(n.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}\nJenis: ${n.type}\nCatatan: ${n.note}\nStatus: ${n.status === 'baik' ? 'Baik ✓' : 'Kurang ⚠'}`)}>
            <div className="timeline-date">
              <i className="ri-calendar-line"></i>
              {new Date(n.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{n.type}</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0', lineHeight: 1.4 }}>{n.note}</p>
              </div>
              <span className={`status-badge ${n.status === 'baik' ? 'good' : 'insufficient'}`}>
                {n.status === 'baik' ? 'Baik' : 'Kurang'}
              </span>
            </div>
          </div>
        ))}
        {(!child.nutrition || child.nutrition.length === 0) && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            <i className="ri-leaf-line" style={{ fontSize: '40px', display: 'block', marginBottom: '12px', opacity: 0.5 }}></i>
            <p style={{ fontWeight: 600 }}>Belum ada data nutrisi</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NutritionScreen;
