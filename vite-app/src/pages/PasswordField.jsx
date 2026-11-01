import { useState } from 'react';
import { useTranslation } from '../i18n/I18nContext';

// Поле пароля с «глазом»: показать / скрыть
export default function PasswordField({ label, ...props }) {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);
  return (
    <label className="login-field">
      <span>{label}</span>
      <span className="login-pass">
        <input {...props} type={show ? 'text' : 'password'} />
        <button type="button" className="login-eye" onClick={() => setShow(!show)}
          aria-label={show ? t('login.hide') : t('login.show')} aria-pressed={show}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
            {show && <path d="M4 4l16 16" />}
          </svg>
        </button>
      </span>
    </label>
  );
}
