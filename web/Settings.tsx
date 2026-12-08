
import { translations } from './translations';
import type { Language } from './translations';

type Props = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export default function Settings({
  language,
  setLanguage,
}: Props) {
  const t = translations[language];

  return (
    <section className="settings-page">
      <h1>⚙️ {t.settings}</h1>

      <div className="settings-card">
        <h3>🌐 {t.language}</h3>

        {[
          { code: 'kk', name: '🇰🇿 Қазақша' },
          { code: 'en', name: '🇬🇧 English' },
          { code: 'ru', name: '🇷🇺 Русский' },
        ].map((item) => (
          <button
            key={item.code}
            className={
              language === item.code
                ? 'language-option selected'
                : 'language-option'
            }
            onClick={() =>
              setLanguage(item.code as Language)
            }
          >
            {item.name}
            {language === item.code ? ' ✓' : ''}
          </button>
        ))}
      </div>

      <div className="settings-card">
        <h3>🛡️ {t.privacy}</h3>
        <p>
          {language === 'kk'
            ? 'Суреттер дерекқорда сақталмайды.'
            : language === 'ru'
            ? 'Фотографии не сохраняются в базе данных.'
            : 'Photos are not saved in our database.'}
        </p>
      </div>

      <div className="settings-card">
        <h3>🌱 {t.about}</h3>
        <p>Berkano — AI Botany</p>
        <p>Version 1.0</p>
      </div>
    </section>
  );
}
