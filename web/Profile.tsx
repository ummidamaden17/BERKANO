
import { translations } from './translations';
import type { Language } from './translations';

type Props = {
  language: Language;
  onSignOut: () => void;
  onSettings: () => void;
};

export default function Profile({
  language,
  onSignOut,
  onSettings,
}: Props) {
  const t = translations[language];

  const guestName = {
    en: 'Guest user',
    kk: 'Қонақ',
    ru: 'Гость',
  };

  return (
    <section className="page">
      <h1>{t.profile}</h1>

      <div className="profile-card">
        <div className="avatar">👤</div>
        <h2>{guestName[language]}</h2>
        <p>Berkano AI Botany</p>
      </div>

      <button className="profile-option" onClick={onSettings}>
        ⚙️ {t.settings}
      </button>

      <button className="profile-option" onClick={onSettings}>
        🌐 {t.language}
      </button>

      <button className="profile-option" onClick={onSettings}>
        🛡️ {t.privacy}
      </button>

      <button className="signout-button" onClick={onSignOut}>
        {t.signOut}
      </button>
    </section>
  );
}
