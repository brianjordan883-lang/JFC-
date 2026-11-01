import { useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useTranslation } from '../i18n/I18nContext';
import { navigate } from '../router';
import Link from '../components/Link';
import ThemeToggle from '../components/ThemeToggle';
import OAuthButtons from './OAuthButtons';
import PasswordField from './PasswordField';
import './LoginPage.css';

export default function LoginPage() {
  const { user, ready, demo, providers, login, oauth } = useAuth();
  const { t } = useTranslation();
  const [form, setForm] = useState({ login: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Уже вошёл: админа — в панель, остальных — на сайт
  useEffect(() => {
    if (ready && user) navigate(user.role === 'admin' ? '/admin' : '/');
  }, [ready, user]);

  const fail = (err) => {
    const code = err?.message;
    setError(code && code !== 'unknown' && t(`login.errors.${code}`) !== `login.errors.${code}` ? t(`login.errors.${code}`) : t('login.invalid'));
    setBusy(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await login(form.login.trim(), form.password);
    } catch (err) {
      fail(err);
    }
  };

  // Google / GitHub уводят на свою страницу и возвращают обратно уже вошедшим
  const social = async (provider) => {
    setBusy(true);
    setError('');
    try {
      await oauth(provider);
    } catch (err) {
      fail(err);
    }
  };

  return (
    <main className="login-page">
      <div className="login-theme"><ThemeToggle /></div>
      <form className="login-card" onSubmit={submit} noValidate>
        <Link to="/" className="logo">JFC <span>GYM</span></Link>
        <h1>{t('login.title')}</h1>
        <p className="login-sub">{t('login.subtitle')}</p>

        <label className="login-field">
          <span>{demo ? t('login.login') : t('login.email')}</span>
          <input name="login" type={demo ? 'text' : 'email'} value={form.login} autoComplete={demo ? 'username' : 'email'}
            onChange={(e) => setForm({ ...form, login: e.target.value })} disabled={busy} />
        </label>
        <PasswordField label={t('login.password')} name="password" value={form.password} autoComplete="current-password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} disabled={busy} />

        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? t('login.submitting') : t('login.submit')}</button>

        <OAuthButtons providers={providers} onSelect={social} disabled={busy} />

        {demo ? (
          <small className="login-demo">{t('login.demo')}</small>
        ) : (
          <p className="login-switch">{t('login.noAccount')} <Link to="/register">{t('login.register')}</Link></p>
        )}
        <Link to="/" className="login-back">{t('login.back')}</Link>
      </form>
    </main>
  );
}
