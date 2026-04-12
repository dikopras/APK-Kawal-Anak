import React, { useState, useEffect } from 'react';
import BottomNav from './components/BottomNav';
import HomeScreen from './components/HomeScreen';
import ArticlesScreen from './components/ArticlesScreen';
import ChildProfileScreen from './components/ChildProfileScreen';
import MeasurementScreen from './components/MeasurementScreen';
import NutritionScreen from './components/NutritionScreen';
import VaccineScreen from './components/VaccineScreen';
import MomProfileScreen from './components/MomProfileScreen';
import JournalScreen from './components/JournalScreen';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import EditProfileScreen from './components/EditProfileScreen';
import SecurityScreen from './components/SecurityScreen';
import NotifSettingsScreen from './components/NotifSettingsScreen';
import AddChildScreen from './components/AddChildScreen';
import { childrenData, momProfile } from './data/childData';

const App = () => {
  const [user, setUser] = useState(null);
  const [authPage, setAuthPage] = useState('login');
  const [activeTab, setActiveTab] = useState('home');
  const [subScreen, setSubScreen] = useState(null);
  const [selectedChildIdx, setSelectedChildIdx] = useState(0);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('kia_dark_mode');
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply dark mode
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('kia_dark_mode', darkMode);
  }, [darkMode]);

  // Check for existing session
  useEffect(() => {
    const session = localStorage.getItem('kia_session');
    if (session) {
      setUser(JSON.parse(session));
    }
  }, []);

  const currentChild = childrenData[selectedChildIdx];

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Auth handlers
  const handleLogin = (userData) => {
    localStorage.setItem('kia_session', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('kia_session');
    setUser(null);
    setAuthPage('login');
    setActiveTab('home');
    setSubScreen(null);
  };

  // Show Login / Register if not authenticated
  if (!user) {
    if (authPage === 'register') {
      return <RegisterScreen onRegister={handleLogin} onGoToLogin={() => setAuthPage('login')} darkMode={darkMode} onToggleDark={toggleDarkMode} />;
    }
    return <LoginScreen onLogin={handleLogin} onGoToRegister={() => setAuthPage('register')} darkMode={darkMode} onToggleDark={toggleDarkMode} />;
  }

  const handleSelectChild = (child) => {
    const idx = childrenData.findIndex(c => c.id === child.id);
    if (idx >= 0) {
      setSelectedChildIdx(idx);
      setActiveTab('child');
      setSubScreen(null);
    }
  };

  const handleSelectChildByIdx = (idx) => {
    setSelectedChildIdx(idx);
  };

  const handleTabChange = (tab) => {
    setSubScreen(null);
    setActiveTab(tab);
  };

  // Sub-screen rendering
  const subScreenMap = {
    measurement: <MeasurementScreen child={currentChild} onBack={() => setSubScreen(null)} />,
    nutrition: <NutritionScreen child={currentChild} onBack={() => setSubScreen(null)} />,
    vaccine: <VaccineScreen child={currentChild} onBack={() => setSubScreen(null)} />,
    journal: <JournalScreen onBack={() => setSubScreen(null)} />,
    editProfile: <EditProfileScreen profile={momProfile} onBack={() => setSubScreen(null)} />,
    security: <SecurityScreen onBack={() => setSubScreen(null)} />,
    notifSettings: <NotifSettingsScreen onBack={() => setSubScreen(null)} />,
    addChild: <AddChildScreen onBack={() => setSubScreen(null)} />,
  };

  if (subScreen && subScreenMap[subScreen]) {
    return (
      <div className="app-shell">
        {subScreenMap[subScreen]}
        <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      {activeTab === 'home' && (
        <HomeScreen
          children={childrenData}
          momName={momProfile.name}
          onSelectChild={handleSelectChild}
          onGoToArticles={() => handleTabChange('articles')}
          onGoToChild={() => handleTabChange('child')}
          onShowJournal={() => setSubScreen('journal')}
        />
      )}
      {activeTab === 'articles' && (
        <ArticlesScreen momName={momProfile.name} />
      )}
      {activeTab === 'child' && (
        <ChildProfileScreen
          child={currentChild}
          children={childrenData}
          selectedIdx={selectedChildIdx}
          onSelectChild={handleSelectChildByIdx}
          onOpenMeasurement={() => setSubScreen('measurement')}
          onOpenNutrition={() => setSubScreen('nutrition')}
          onOpenVaccine={() => setSubScreen('vaccine')}
        />
      )}
      {activeTab === 'profile' && (
        <MomProfileScreen
          profile={momProfile}
          onLogout={handleLogout}
          onOpenEditProfile={() => setSubScreen('editProfile')}
          onOpenSecurity={() => setSubScreen('security')}
          onOpenNotifSettings={() => setSubScreen('notifSettings')}
          onAddChild={() => setSubScreen('addChild')}
          darkMode={darkMode}
          onToggleDark={toggleDarkMode}
        />
      )}
      <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
    </div>
  );
};

export default App;
