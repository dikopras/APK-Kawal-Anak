import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const ChildProfileScreen = ({ child, children, selectedIdx, onSelectChild, onOpenMeasurement, onOpenNutrition, onOpenVaccine }) => {
  const [chartType, setChartType] = useState('weight');

  if (!child) return null;

  const chartData = {
    labels: child.growthData.labels,
    datasets: [
      {
        label: chartType === 'weight' ? 'Berat Badan (kg)' : 'Tinggi Badan (cm)',
        data: chartType === 'weight' ? child.growthData.weight : child.growthData.height,
        borderColor: '#D8A0B8',
        backgroundColor: 'rgba(216,160,184,0.15)',
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: '#D8A0B8',
        fill: true,
      },
      {
        label: 'Rujukan WHO',
        data: chartType === 'weight' ? child.growthData.weightRef : child.growthData.heightRef,
        borderColor: '#B0BEC5',
        borderDash: [5, 5],
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: '#B0BEC5',
        fill: false,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'bottom', labels: { boxWidth: 12, usePointStyle: true, font: { size: 11 } } },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
      y: {
        title: { display: true, text: chartType === 'weight' ? 'Berat (kg)' : 'Tinggi (cm)', font: { size: 11 } },
        ticks: { font: { size: 10 } },
        grid: { color: 'rgba(0,0,0,0.04)' }
      }
    }
  };

  return (
    <div className="screen" id="child-profile-screen">
      {/* Pink Header with Photo */}
      <div className="child-profile-header">
        <h2>Profil Anak</h2>
        <div className="child-photo-wrapper">
          <img src={child.photo} alt={child.name} className="child-photo" />
          <button className="child-photo-edit" aria-label="Edit foto" onClick={() => alert('Fitur ganti foto akan segera hadir!')}>
            <i className="ri-camera-line"></i>
          </button>
          {children && children.length > 1 && (
            <button className="child-photo-nav" aria-label="Anak selanjutnya"
              onClick={() => {
                const nextIdx = (selectedIdx + 1) % children.length;
                onSelectChild && onSelectChild(nextIdx);
              }}>
              <i className="ri-arrow-right-s-line"></i>
            </button>
          )}
        </div>
      </div>

      {/* Dots */}
      {children && children.length > 1 && (
        <div className="card-dots" style={{ marginTop: '8px' }}>
          {children.map((_, idx) => (
            <button
              key={idx}
              className={`card-dot ${idx === selectedIdx ? 'active' : ''}`}
              onClick={() => onSelectChild && onSelectChild(idx)}
              aria-label={`Pilih anak ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Name */}
      <div className="child-name-section">
        <h3>{child.name}</h3>
        <p>{child.age}</p>
      </div>

      {/* Metrics */}
      <div className="child-metrics">
        <div className="child-metric">
          <span className="value">{child.ht}<span className="unit"> cm</span></span>
          <span className="label">Tinggi</span>
        </div>
        <div className="child-metric">
          <span className="value">{child.wt}<span className="unit"> kg</span></span>
          <span className="label">Berat</span>
        </div>
        <div className="child-metric">
          <span className="value">{child.hc}<span className="unit"> cm</span></span>
          <span className="label">L. Kepala</span>
        </div>
      </div>

      {/* Child Details */}
      <h4 className="child-details-title">Detail Anak</h4>
      <div className="child-details-grid">
        <div className="detail-card measurement" onClick={onOpenMeasurement}>
          <div className="detail-card-icon">
            <i className="ri-ruler-line"></i>
          </div>
          <span>Pengukuran</span>
        </div>
        <div className="detail-card nutrition" onClick={onOpenNutrition}>
          <div className="detail-card-icon">
            <i className="ri-leaf-line"></i>
          </div>
          <span>Nutrisi</span>
        </div>
        <div className="detail-card vaccine" onClick={onOpenVaccine}>
          <div className="detail-card-icon">
            <i className="ri-syringe-line"></i>
          </div>
          <span>Vaksin</span>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="growth-section">
        <h4>Pertumbuhan Anak</h4>
        <select
          className="growth-select"
          value={chartType}
          onChange={e => setChartType(e.target.value)}
          id="growth-chart-select"
        >
          <option value="weight">Berat Badan terhadap Tinggi</option>
          <option value="height">Tinggi Badan terhadap Usia</option>
        </select>
        <div className="growth-chart-container">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Info tambahan */}
      <div style={{ padding: '0 20px 20px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>Informasi Lainnya</h4>
        <div style={{ background: 'var(--bg-secondary)', borderRadius: '16px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Jenis Kelamin</span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{child.gender}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Tanggal Lahir</span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
              {new Date(child.birthDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Golongan Darah</span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{child.bloodType}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChildProfileScreen;
