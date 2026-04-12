import React from 'react';

const BottomNav = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: 'ri-home-5-line', activeIcon: 'ri-home-5-fill', label: 'Beranda' },
    { id: 'articles', icon: 'ri-bookmark-line', activeIcon: 'ri-bookmark-fill', label: 'Artikel' },
    { id: 'child', icon: 'ri-heart-pulse-line', activeIcon: 'ri-heart-pulse-fill', label: 'Anak' },
    { id: 'profile', icon: 'ri-user-line', activeIcon: 'ri-user-fill', label: 'Profil' },
  ];

  return (
    <nav className="bottom-nav" id="bottom-nav">
      {tabs.map(tab => (
        <button
          key={tab.id}
          id={`nav-${tab.id}`}
          className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <i className={activeTab === tab.id ? tab.activeIcon : tab.icon}></i>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
