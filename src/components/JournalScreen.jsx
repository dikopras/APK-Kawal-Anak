import React, { useState } from 'react';
import { journalEntries as initialEntries } from '../data/childData';

const JournalScreen = ({ onBack }) => {
  const [entries, setEntries] = useState(initialEntries);
  const [showAdd, setShowAdd] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [newMood, setNewMood] = useState('😊');
  const [selectedEntry, setSelectedEntry] = useState(null);

  const moods = ['😊', '😐', '😟', '😢', '🤒'];
  const moodLabels = { '😊': 'Baik', '😐': 'Cukup', '😟': 'Kurang', '😢': 'Sedih', '🤒': 'Sakit' };

  const handleAddEntry = () => {
    if (!newNote.trim()) {
      alert('Silakan tulis catatan jurnal Anda!');
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    const newEntry = {
      date: today,
      mood: newMood,
      note: newNote.trim(),
      category: moodLabels[newMood] || 'Baik',
    };
    setEntries([newEntry, ...entries]);
    setNewNote('');
    setNewMood('😊');
    setShowAdd(false);
    alert('Jurnal berhasil ditambahkan! 📝');
  };

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'Baik': return { bg: '#E8F5E9', color: '#388E3C' };
      case 'Cukup': return { bg: '#FFF3E0', color: '#E65100' };
      case 'Kurang': return { bg: '#FFEBEE', color: '#C62828' };
      case 'Sedih': return { bg: '#E3F2FD', color: '#1565C0' };
      case 'Sakit': return { bg: '#FCE4EC', color: '#AD1457' };
      default: return { bg: '#F3E5F5', color: '#6A1B9A' };
    }
  };

  return (
    <div className="screen" id="journal-screen">
      <div className="sub-screen-header">
        <button className="back-btn" onClick={onBack} aria-label="Kembali">
          <i className="ri-arrow-left-line"></i>
        </button>
        <h2>Jurnal Harian Ibu</h2>
      </div>

      {/* Add Button */}
      <div style={{ padding: '8px 20px 0' }}>
        <button
          onClick={() => setShowAdd(!showAdd)}
          style={{
            width: '100%', padding: '14px', borderRadius: '14px', border: '2px dashed var(--primary-light)',
            background: showAdd ? 'var(--primary-light)' : 'var(--bg-secondary)',
            color: 'var(--primary)', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            transition: 'all 0.25s'
          }}
        >
          <i className={showAdd ? 'ri-close-line' : 'ri-add-line'}></i>
          {showAdd ? 'Batal' : 'Tulis Jurnal Hari Ini'}
        </button>
      </div>

      {/* Add Form */}
      {showAdd && (
        <div style={{
          margin: '12px 20px', padding: '16px', background: 'var(--surface)',
          borderRadius: '16px', border: '1px solid var(--border)', animation: 'scaleIn 0.3s ease'
        }}>
          <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '10px', color: 'var(--text-primary)' }}>
            Bagaimana perasaan Anda hari ini?
          </h4>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            {moods.map(m => (
              <button key={m} onClick={() => setNewMood(m)}
                style={{
                  width: '44px', height: '44px', borderRadius: '12px', border: newMood === m ? '2px solid var(--primary)' : '1px solid var(--border)',
                  background: newMood === m ? 'var(--primary-light)' : 'var(--bg-secondary)',
                  fontSize: '22px', cursor: 'pointer', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                {m}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Suasana hati: <strong style={{ color: 'var(--text-primary)' }}>{moodLabels[newMood]}</strong>
          </p>
          <textarea
            value={newNote}
            onChange={e => setNewNote(e.target.value)}
            placeholder="Ceritakan hari Anda... Apa yang Anda rasakan, kegiatan bayi, dll."
            style={{
              width: '100%', height: '80px', padding: '12px', border: '1px solid var(--border)',
              borderRadius: '12px', fontSize: '13px', resize: 'none', lineHeight: 1.5,
              fontFamily: 'inherit'
            }}
          />
          <button onClick={handleAddEntry}
            style={{
              width: '100%', padding: '12px', marginTop: '10px', borderRadius: '12px',
              border: 'none', background: 'var(--primary)', color: 'white',
              fontSize: '14px', fontWeight: 600, cursor: 'pointer'
            }}>
            <i className="ri-save-line" style={{ marginRight: '6px' }}></i>
            Simpan Jurnal
          </button>
        </div>
      )}

      {/* Journal Entries */}
      <div className="timeline-list">
        {entries.map((entry, idx) => {
          const catStyle = getCategoryColor(entry.category);
          return (
            <div key={idx} className="timeline-item" style={{ cursor: 'pointer' }}
              onClick={() => setSelectedEntry(selectedEntry === idx ? null : idx)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div className="timeline-date" style={{ marginBottom: 0 }}>
                  <i className="ri-calendar-line"></i>
                  {new Date(entry.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <span style={{ fontSize: '24px' }}>{entry.mood}</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 8px' }}>{entry.note}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                  background: catStyle.bg, color: catStyle.color
                }}>
                  {entry.category}
                </span>
                {selectedEntry === idx && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Hapus catatan jurnal ini?')) {
                        setEntries(entries.filter((_, i) => i !== idx));
                        setSelectedEntry(null);
                      }
                    }}
                    style={{
                      border: 'none', background: 'var(--status-danger-bg)', color: 'var(--status-danger)',
                      padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 600, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '4px'
                    }}>
                    <i className="ri-delete-bin-line"></i> Hapus
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {entries.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            <i className="ri-book-open-line" style={{ fontSize: '40px', display: 'block', marginBottom: '12px', opacity: 0.5 }}></i>
            <p style={{ fontWeight: 600 }}>Belum ada catatan jurnal</p>
            <p style={{ fontSize: '13px', marginTop: '4px' }}>Mulai tulis jurnal harian Anda!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JournalScreen;
