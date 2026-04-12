import React from 'react';

const MeasurementScreen = ({ child, onBack }) => {
  if (!child) return null;

  return (
    <div className="screen" id="measurement-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack} aria-label="Kembali">
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Riwayat Pengukuran</h2>
      </div>

      {/* Child Mini Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 20px 16px' }}>
        <img src={child.photo} alt={child.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{child.name}</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{child.age}</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div style={{ display: 'flex', gap: '8px', padding: '0 20px 16px' }}>
        <div style={{ flex: 1, padding: '12px', borderRadius: '12px', background: 'var(--status-good-bg)', textAlign: 'center' }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--status-good)' }}>
            {child.measurements.filter(m => m.status === 'baik').length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--status-good)', fontWeight: 600 }}>Baik</div>
        </div>
        <div style={{ flex: 1, padding: '12px', borderRadius: '12px', background: 'var(--status-danger-bg)', textAlign: 'center' }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--status-danger)' }}>
            {child.measurements.filter(m => m.status === 'kurang').length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--status-danger)', fontWeight: 600 }}>Kurang</div>
        </div>
        <div style={{ flex: 1, padding: '12px', borderRadius: '12px', background: 'var(--primary-light)', textAlign: 'center' }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--primary)' }}>
            {child.measurements.length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 600 }}>Total</div>
        </div>
      </div>

      {/* Timeline */}
      <div className="timeline-list">
        {child.measurements.map((m, idx) => (
          <div key={idx} className="timeline-item" onClick={() => alert(`Detail Pengukuran\n\nTanggal: ${new Date(m.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}\nTinggi: ${m.ht} cm\nBerat: ${m.wt} kg\nLingkar Kepala: ${m.hc} cm\nLokasi: ${m.clinic}\nStatus: ${m.status === 'baik' ? 'Baik ✓' : 'Kurang ⚠'}`)}>
            <div className="timeline-date">
              <i className="ri-calendar-line"></i>
              {new Date(m.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
            <div className="timeline-metrics">
              <div className="timeline-metric">
                <label>Tinggi</label>
                <span>{m.ht} cm</span>
              </div>
              <div className="timeline-metric">
                <label>Berat</label>
                <span>{m.wt} kg</span>
              </div>
              <div className="timeline-metric">
                <label>L. Kepala</label>
                <span>{m.hc} cm</span>
              </div>
            </div>
            <div className="timeline-footer">
              <div className="timeline-clinic">
                <i className="ri-hospital-line"></i>
                {m.clinic}
              </div>
              <span className={`status-badge ${m.status === 'baik' ? 'good' : 'insufficient'}`}>
                {m.status === 'baik' ? 'Baik' : 'Kurang'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MeasurementScreen;
