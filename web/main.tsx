
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

import Auth from './Auth';
import Home from './Home';
import Scanner from './Scanner';
import PlantGuide from './PlantGuide';
import Settings from './Settings';
import Profile from './Profile';

import { translations } from './translations';
import type { Language } from './translations';

type Page =
  | 'home'
  | 'scan'
  | 'history'
  | 'guide'
  | 'settings'
  | 'profile';

function App() {
  const [entered, setEntered] = useState(false);
  const [page, setPage] = useState<Page>('home');

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('berkano-language');

    if (saved === 'en' || saved === 'ru' || saved === 'kk') {
      return saved;
    }

    return 'kk';
  });

  const t = translations[language];

  const labels = {
    kk: {
      history: 'Тарих',
      back: 'Профильге оралу',
    },
    ru: {
      history: 'История',
      back: 'Вернуться в профиль',
    },
    en: {
      history: 'History',
      back: 'Back to profile',
    },
  }[language];

  function changeLanguage(newLanguage: Language) {
    setLanguage(newLanguage);

    localStorage.setItem(
      'berkano-language',
      newLanguage
    );

    document.documentElement.lang = newLanguage;
  }

  function signOut() {
    setEntered(false);
    setPage('home');
  }

  const navigation: {
    id: Page;
    icon: string;
    label: string;
  }[] = [
    { id: 'home', icon: '⌂', label: t.home },
    { id: 'scan', icon: '◎', label: t.scan },
    { id: 'history', icon: '◷', label: labels.history },
    { id: 'guide', icon: '🌿', label: t.guide },
    { id: 'profile', icon: '♙', label: t.profile },
  ];

  if (!entered) {
    return (
      <div className="app">
        <Auth onContinue={() => setEntered(true)} />
      </div>
    );
  }

  return (
    <div className="app">
      <header>
        <div className="logo">🌱 berkano.</div>
        <span className="tag">AI BOTANY</span>
      </header>

      <main>
        {page === 'home' && (
          <Home
  language={language}
  onScan={() => setPage('scan')}
  onGuide={() => setPage('guide')}
  onHistory={() => setPage('history')}
/>
        )}

        {page === 'scan' && (
          <Scanner
            key="scan"
            language={language}
            initialMode="new"
            onHistory={() => setPage('history')}
          />
        )}

        {page === 'history' && (
          <Scanner
            key="history"
            language={language}
            initialMode="library"
            onHistory={() => setPage('history')}
          />
        )}

        {page === 'guide' && (
          <PlantGuide language={language} />
        )}

        {page === 'settings' && (
          <>
            <button
              onClick={() => setPage('profile')}
              style={{
                margin: '16px',
                padding: '12px 18px',
                borderRadius: '12px',
                border: '1px solid #789680',
                background: 'transparent',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              ← {labels.back}
            </button>

            <Settings
              language={language}
              setLanguage={changeLanguage}
            />
          </>
        )}

        {page === 'profile' && (
          <Profile
            language={language}
            onSignOut={signOut}
            onSettings={() => setPage('settings')}
          />
        )}
      </main>

      <nav className="bottom-nav">
        {navigation.map((item) => {
          const active =
            page === item.id ||
            (page === 'settings' &&
              item.id === 'profile');

          return (
            <button
              key={item.id}
              className={
                active
                  ? 'nav-item active'
                  : 'nav-item'
              }
              onClick={() => setPage(item.id)}
              aria-current={
                active ? 'page' : undefined
              }
            >
              <span className="nav-icon">
                {item.icon}
              </span>

              <span className="nav-label">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

createRoot(
  document.getElementById('root')!
).render(<App />);
