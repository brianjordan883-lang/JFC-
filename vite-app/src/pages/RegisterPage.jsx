import { useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useTranslation } from '../i18n/I18nContext';
import { navigate } from '../router';
import Link from '../components/Link';
import ThemeToggle from '../components/ThemeToggle';
import OAuthButtons from './OAuthButtons';
import PasswordField from './PasswordField';
import './LoginPage.css';

export default function RegisterPage() {
  const { user, ready, demo, providers, register, oauth } = useAuth();
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (demo) navigate('/admin/login'); // в демо-режиме регистрации нет
  }, [demo]);

  useEffect(() => {
    if (ready && user) navigate(user.role === 'admin' ? '/admin' : '/');
  }, [ready, user]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const fail = (err) => {
    const code = err?.message;
    setError(t(`login.errors.${code}`) !== `login.errors.${code}` ? t(`login.errors.${code}`) : t('login.errors.unknown'));
    setBusy(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (form.name.trim().length < 2) return setError(t('login.errors.name'));
    if (form.password.length < 6) return setError(t('login.errors.short'));
    if (form.password !== form.confirm) return setError(t('login.errors.mismatch'));
    setBusy(true);
    setError('');
    try {
      const { needsConfirmation } = await register({ name: form.name.trim(), email: form.email.trim(), password: form.password });
      if (needsConfirmation) setSent(true);
    } catch (err) {
      fail(err);
    }
  };

  const social = async (provider) => {
    setBusy(true);
    try {
      await oauth(provider);
    } catch (err) {
      fail(err);
    }
  };

  if (sent) {
    return (
      <main className="login-page">
      <div className="login-theme"><ThemeToggle /></div>
        <div className="login-card" role="status">
          <h1>{t('login.checkTitle')}</h1>
          <p className="login-sub">{t('login.checkEmail', { email: form.email })}</p>
          <Link to="/admin/login" className="btn btn-primary">{t('login.submit')}</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="login-page">
      <div className="login-theme"><ThemeToggle /></div>
      <form className="login-card" onSubmit={submit} noValidate>
        <Link to="/" className="logo">JFC <span>GYM</span></Link>
        <h1>{t('login.registerTitle')}</h1>

        <label className="login-field">
          <span>{t('login.name')}</span>
          <input value={form.name} onChange={set('name')} maxLength={80} autoComplete="name" disabled={busy} />
        </label>
        <label className="login-field">
          <span>{t('login.email')}</span>
          <input type="email" value={form.email} onChange={set('email')} autoComplete="email" disabled={busy} />
        </label>
        <PasswordField label={t('login.password')} value={form.password} onChange={set('password')} autoComplete="new-password" disabled={busy} />
        <PasswordField label={t('login.confirm')} value={form.confirm} onChange={set('confirm')} autoComplete="new-password" disabled={busy} />

        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? t('login.submitting') : t('login.submitRegister')}</button>

        <OAuthButtons providers={providers} onSelect={social} disabled={busy} />

        <p className="login-switch">{t('login.haveAccount')} <Link to="/admin/login">{t('login.submit')}</Link></p>
        <Link to="/" className="login-back">{t('login.back')}</Link>
      </form>
    </main>
  );
}
