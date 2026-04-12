import React from 'react';

// TERA Logo - Baby on Scale (embedded as inline SVG recreation)
const TeraLogo = ({ size = 100, showText = true, className = '' }) => {
  return (
    <div className={`tera-logo ${className}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
      <svg width={size} height={size * 1.15} viewBox="0 0 200 230" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Bowl / Base */}
        <ellipse cx="100" cy="210" rx="55" ry="10" fill="#00AEEF" />
        
        {/* Swing/Cradle body */}
        <path d="M45 140 C45 100, 50 80, 100 65 C150 80, 155 100, 155 140 C155 165, 140 180, 100 185 C60 180, 45 165, 45 140Z" 
              fill="#7ECBEA" stroke="#2D2D2D" strokeWidth="5" strokeLinejoin="round"/>
        
        {/* Cradle shine */}
        <path d="M55 130 C55 105, 60 90, 95 78 C75 90, 65 105, 65 130 C65 150, 70 160, 85 170" 
              fill="rgba(255,255,255,0.25)" />
        
        {/* Scale circle */}
        <circle cx="100" cy="142" r="32" fill="#F5F0E0" stroke="#8E8E8E" strokeWidth="3"/>
        <circle cx="100" cy="142" r="27" fill="none" stroke="#7ECBEA" strokeWidth="1" strokeDasharray="3 3"/>
        
        {/* Scale ticks */}
        {Array.from({length: 24}).map((_, i) => {
          const angle = (i * 15 - 90) * Math.PI / 180;
          const r1 = i % 3 === 0 ? 22 : 24;
          const r2 = 27;
          return (
            <line key={i}
              x1={100 + Math.cos(angle) * r1}
              y1={142 + Math.sin(angle) * r1}
              x2={100 + Math.cos(angle) * r2}
              y2={142 + Math.sin(angle) * r2}
              stroke="#5BA5B5" strokeWidth={i % 3 === 0 ? 2 : 1}
            />
          );
        })}
        
        {/* Scale needle */}
        <line x1="100" y1="142" x2="100" y2="120" stroke="#E53935" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="100" cy="142" r="3" fill="#E53935"/>
        
        {/* Swing rope/handle - curved line */}
        <path d="M75 65 C60 30, 80 5, 115 5 C140 5, 155 15, 148 35" 
              stroke="#2D2D2D" strokeWidth="5" fill="none" strokeLinecap="round"/>
        
        {/* Curl at top */}
        <path d="M148 35 C155 20, 165 20, 160 30 C155 40, 145 38, 148 35Z" 
              fill="#2D2D2D"/>
        
        {/* Baby head */}
        <ellipse cx="105" cy="48" rx="28" ry="25" fill="#FDDCCC"/>
        
        {/* Baby hair/hat */}
        <path d="M78 42 C78 28, 88 18, 105 18 C122 18, 132 28, 132 42 C132 42, 125 38, 115 42 C110 37, 95 37, 90 42 C85 38, 78 42, 78 42Z" 
              fill="#7ECBEA"/>
        
        {/* Baby eyes - happy closed */}
        <path d="M90 47 C92 43, 98 43, 100 47" stroke="#2D2D2D" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M110 47 C112 43, 118 43, 120 47" stroke="#2D2D2D" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        
        {/* Baby mouth - big smile */}
        <path d="M92 55 C95 62, 105 65, 118 55" fill="#C2185B" stroke="#2D2D2D" strokeWidth="1.5"/>
        <path d="M96 55 C98 59, 108 61, 114 55" fill="#E91E63"/>
        
        {/* Baby cheeks */}
        <circle cx="85" cy="52" r="5" fill="#F8BBB8" opacity="0.5"/>
        <circle cx="125" cy="52" r="5" fill="#F8BBB8" opacity="0.5"/>
        
        {/* Baby arms */}
        <ellipse cx="70" cy="78" rx="12" ry="8" fill="#FDDCCC" transform="rotate(-20 70 78)" stroke="#2D2D2D" strokeWidth="2"/>
        <ellipse cx="135" cy="78" rx="12" ry="8" fill="#FDDCCC" transform="rotate(20 135 78)" stroke="#2D2D2D" strokeWidth="2"/>
        
        {/* Baby body outline on top */}
        <path d="M78 60 C78 70, 82 80, 100 85 C118 80, 122 70, 122 60" 
              stroke="#2D2D2D" strokeWidth="4" fill="none" strokeLinecap="round"/>
      </svg>
      
      {showText && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            fontSize: `${size * 0.22}px`, 
            fontWeight: 800, 
            color: '#29B6F6', 
            letterSpacing: '4px',
            lineHeight: 1 
          }}>
            TERA
          </div>
          <div style={{ 
            fontSize: `${size * 0.09}px`, 
            color: 'var(--text-muted)', 
            letterSpacing: '1px',
            marginTop: '2px'
          }}>
            Timbangan Elektronik Ramah Anak
          </div>
        </div>
      )}
    </div>
  );
};

export default TeraLogo;
