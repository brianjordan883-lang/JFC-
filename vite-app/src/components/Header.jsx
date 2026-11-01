import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NAV_LINKS, SECTIONS } from '../config/site';
import { useTranslation } from '../i18n/I18nContext';
import { useAuth } from '../auth/AuthContext';
import LangSwitcher from './LangSwitcher';
import ThemeToggle from './ThemeToggle';
import Link from './Link';
import './Header.css';

// Вход / Админ-панель / Выйти. Кнопку «Войти» видят все,
// но в панель пускает только аккаунт с ролью admin (см. PrivateRoute).
function Account({ onNavigate }) {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  if (!user) {
    return <Link to="/admin/login" className="header-link" onClick={onNavigate}>{t('nav.login')}</Link>;
  }
  return (
    <>
      {user.role === 'admin' && (
        <Link to="/admin" className="header-link header-link--admin" onClick={onNavigate}>{t('nav.admin')}</Link>
      )}
      <button type="button" className="header-link" onClick={() => { logout(); onNavigate?.(); }}>
        {t('nav.logout')}
      </button>
    </>
  );
}

export default function Header({ onBook }) {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const book = () => {
    closeMenu();
    onBook();
  };

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''} ${menuOpen ? 'header-menu-open' : ''}`}>
      <div className="container header-inner">
        <a href={`#${SECTIONS.hero}`} className="logo" onClick={closeMenu}>
          JFC <span>GYM</span>
        </a>

        <nav className="nav-desktop" aria-label={t('nav.menu')}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{t(`nav.${link.key}`)}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <div className="header-account">
            <Account />
          </div>
          <ThemeToggle />
          <LangSwitcher />
          <button type="button" className="btn btn-primary btn-sm header-book" onClick={book}>
            {t('nav.book')}
          </button>
          <button
            type="button"
            className={`burger ${menuOpen ? 'burger-active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      {createPortal(
        <div className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''}`} aria-hidden={!menuOpen}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
                  {t(`nav.${link.key}`)}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-primary" onClick={book} tabIndex={menuOpen ? 0 : -1}>
            {t('hero.book')}
          </button>
          <div className="mobile-nav-extra">
            <Account onNavigate={closeMenu} />
            <ThemeToggle />
            <LangSwitcher />
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
