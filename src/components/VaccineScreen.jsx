import React from 'react';
import { vaccineTypes } from '../data/childData';

const VaccineScreen = ({ child, onBack }) => {
  if (!child) return null;

  const completedVaccines = child.vaccines.filter(v => v.completed);
  const pendingVaccines = child.vaccines.filter(v => !v.completed);

  const vaccineSummary = vaccineTypes.map(vt => ({
    ...vt,
    completedDoses: child.vaccines.filter(v => v.name === vt.name && v.completed).length,
  }));

  const totalCompleted = completedVaccines.length;
  const totalAll = child.vaccines.length;
  const progressPercent = Math.round((totalCompleted / totalAll) * 100);

  return (
    <div className="screen" id="vaccine-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack} aria-label="Kembali">
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Riwayat Vaksinasi</h2>
      </div>

      {/* Child Mini Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 20px 0' }}>
        <img src={child.photo} alt={child.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{child.name}</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{child.age}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Progres Vaksinasi</span>
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>{progressPercent}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', borderRadius: '4px', background: 'var(--bg-tertiary)' }}>
          <div style={{
            width: `${progressPercent}%`, height: '100%', borderRadius: '4px',
            background: 'linear-gradient(90deg, var(--primary-light), var(--primary))',
            transition: 'width 0.8s ease'
          }}></div>
        </div>
        <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
          {totalCompleted} dari {totalAll} dosis selesai
        </p>
      </div>

      {/* Vaccine Type Grid */}
      <div className="vaccine-grid">
        {vaccineSummary.map((vt, idx) => (
          <div key={idx} className="vaccine-type-card" style={{ background: vt.color + '55' }}
            onClick={() => alert(`${vt.name}\nDosis selesai: ${vt.completedDoses}/${vt.totalDoses}`)}>
            <div className="vaccine-type-icon" style={{ background: vt.color }}>
              <i className={vt.icon}></i>
            </div>
            <span>{vt.name}</span>
            <small>{vt.completedDoses}/{vt.totalDoses} dosis</small>
          </div>
        ))}
      </div>

      {/* Completed */}
      {completedVaccines.length > 0 && (
        <>
          <h4 className="vaccine-history-title">
            <i className="ri-check-double-line" style={{ color: 'var(--status-good)', marginRight: '6px' }}></i>
            Selesai ({completedVaccines.length})
          </h4>
          <div className="vaccine-history-list">
            {completedVaccines.map((v, idx) => (
              <div key={idx} className="vaccine-item"
                onClick={() => alert(`✅ ${v.name} - ${v.dose}\n\nTanggal: ${new Date(v.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}\nLokasi: ${v.clinic}`)}>
                <div className="vaccine-check done">
                  <i className="ri-check-line"></i>
                </div>
                <div className="vaccine-item-info">
                  <h4>{v.name}</h4>
                  <p>
                    {v.clinic} · {new Date(v.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <span className="vaccine-dose-badge">{v.dose}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Pending */}
      {pendingVaccines.length > 0 && (
        <>
          <h4 className="vaccine-history-title">
            <i className="ri-time-line" style={{ color: 'var(--status-warning)', marginRight: '6px' }}></i>
            Belum Dilakukan ({pendingVaccines.length})
          </h4>
          <div className="vaccine-history-list">
            {pendingVaccines.map((v, idx) => (
              <div key={idx} className="vaccine-item" style={{ opacity: 0.75 }}
                onClick={() => alert(`⏳ ${v.name} - ${v.dose}\n\nStatus: Belum dijadwalkan\nSilakan hubungi posyandu terdekat untuk menjadwalkan.`)}>
                <div className="vaccine-check pending">
                  <i className="ri-time-line"></i>
                </div>
                <div className="vaccine-item-info">
                  <h4>{v.name}</h4>
                  <p>Belum dijadwalkan</p>
                </div>
                <span className="vaccine-dose-badge">{v.dose}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default VaccineScreen;
