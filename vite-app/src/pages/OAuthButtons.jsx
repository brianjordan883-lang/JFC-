import { useTranslation } from '../i18n/I18nContext';

// «Продолжить с Google / GitHub». Показываются только провайдеры из VITE_AUTH_PROVIDERS.
export default function OAuthButtons({ providers, onSelect, disabled }) {
  const { t } = useTranslation();
  if (!providers.length) return null;
  return (
    <div className="login-oauth">
      <span className="login-or">{t('login.or')}</span>
      {providers.map((provider) => (
        <button key={provider} type="button" className="btn btn-outline" disabled={disabled} onClick={() => onSelect(provider)}>
          {t(`login.${provider}`)}
        </button>
      ))}
    </div>
  );
}
