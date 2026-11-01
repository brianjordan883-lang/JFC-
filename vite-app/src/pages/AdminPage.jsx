import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useTranslation } from '../i18n/I18nContext';
import { navigate } from '../router';
import { api, isDemo } from '../api/api';
import Link from '../components/Link';
import ThemeToggle from '../components/ThemeToggle';
import AdminCrud from '../admin/AdminCrud';
import {
  scheduleFields, scheduleColumns, scheduleName,
  trainerFields, trainerColumns, trainerName,
  membershipFields, membershipColumns, membershipName,
  galleryFields, galleryColumns, galleryName,
} from '../admin/config';
import '../admin/Admin.css';

// Вкладки панели: что можно добавлять, менять и удалять
const TABS = {
  schedule: { fields: scheduleFields, columns: scheduleColumns, getName: scheduleName },
  trainers: { fields: trainerFields, columns: trainerColumns, getName: trainerName },
  memberships: { fields: membershipFields, columns: membershipColumns, getName: membershipName },
  gallery: { fields: galleryFields, columns: galleryColumns, getName: galleryName },
};

export default function AdminPage() {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const [tab, setTab] = useState('schedule');
  const [version, setVersion] = useState(0);

  const reset = () => {
    if (!window.confirm(t('admin.confirmReset'))) return;
    api.reset();
    setVersion((v) => v + 1);
  };

  return (
    <div className="admin">
      <div className="admin-bar">
        <div className="container admin-bar-inner">
          <Link to="/" className="logo">JFC <span>GYM</span></Link>
          <span className="admin-title">{t('admin.title')}</span>
          <div className="admin-bar-actions">
            <span className="admin-user">{user.login}</span>
            <ThemeToggle />
            <Link to="/" className="header-link">{t('admin.toSite')}</Link>
            <button type="button" className="btn btn-outline btn-sm" onClick={async () => { await logout(); navigate('/'); }}>
              {t('nav.logout')}
            </button>
          </div>
        </div>
      </div>

      <main className="container admin-main">
        <div className="admin-tabs" role="tablist">
          {Object.keys(TABS).map((id) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id}
              className={`schedule-tab ${tab === id ? 'schedule-tab-active' : ''}`} onClick={() => setTab(id)}>
              {t(`admin.tabs.${id}`)}
            </button>
          ))}
        </div>

        <AdminCrud key={`${tab}-${version}`} collection={tab} {...TABS[tab]} />

        {isDemo && <button type="button" className="admin-reset" onClick={reset}>{t('admin.reset')}</button>}
      </main>
    </div>
  );
}
