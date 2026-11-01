import { useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useTranslation } from '../i18n/I18nContext';
import { navigate } from '../router';
import Link from '../components/Link';

// <PrivateRoute role="admin">…</PrivateRoute> — пускает только админа.
// Настоящая защита данных — правила RLS в базе (supabase/schema.sql), это лишь удобство интерфейса.
export default function PrivateRoute({ role, children }) {
  const { user, ready } = useAuth();
  const { t } = useTranslation();

  useEffect(() => {
    if (ready && !user) navigate('/admin/login');
  }, [ready, user]);

  if (!ready) return <div className="denied"><p>{t('common.loading')}</p></div>;
  if (!user) return null;

  if (role && user.role !== role) {
    return (
      <div className="denied">
        <h1>{t('denied.title')}</h1>
        <p>{t('denied.text')}</p>
        <Link to="/" className="btn btn-primary">{t('denied.back')}</Link>
      </div>
    );
  }

  return children;
}
