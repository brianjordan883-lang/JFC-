import { LANGS, useTranslation } from '../i18n/I18nContext';
import './LangSwitcher.css';

export default function LangSwitcher() {
  const { lang, setLang, t } = useTranslation();
  return (
    <div className="lang" role="group" aria-label={t('lang.label')}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          className={`lang-btn ${lang === l.code ? 'is-active' : ''}`}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
