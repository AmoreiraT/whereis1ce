import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
] as const;

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="lang-switcher" role="group" aria-label="Language selector">
      {LANGUAGES.map((language) => (
        <button
          key={language.code}
          className={i18n.resolvedLanguage?.startsWith(language.code) ? 'active' : ''}
          onClick={() => {
            if (!i18n.resolvedLanguage?.startsWith(language.code)) {
              void i18n.changeLanguage(language.code);
            }
          }}
          type="button"
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
