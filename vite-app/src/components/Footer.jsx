import { NAV_LINKS, SECTIONS, SITE, whatsappUrl } from '../config/site';
import InstagramLink from './InstagramLink';
import { useTranslation } from '../i18n/I18nContext';
import './Footer.css';

const icons = {
  pin: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.2 13.2L11 12.5V6h1.5v5.6l4.4 2.3-.7 1.3z',
  phone:
    'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z',
};

function FooterItem({ icon, title, children }) {
  return (
    <div className="footer-item">
      <div className="footer-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]} /></svg>
      </div>
      <div>
        <h4>{title}</h4>
        {children}
      </div>
    </div>
  );
}

// Ссылки подвала = меню шапки без «Главной»
const footerLinks = NAV_LINKS.filter((link) => link.id !== SECTIONS.hero);

export default function Footer() {
  const { t } = useTranslation();
  const phoneHref = `tel:${SITE.phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer id={SECTIONS.contacts} className="footer">
      <div className="container footer-contact">
        <FooterItem icon="pin" title={t('footer.address')}>
          <p>
            <a href={SITE.mapUrl} target="_blank" rel="noreferrer">{t('footer.addressValue')}</a>
            <br />
            <a href={SITE.mapUrl} target="_blank" rel="noreferrer" className="footer-map-link">{t('footer.openMap')} →</a>
          </p>
        </FooterItem>
        <FooterItem icon="clock" title={t('footer.hours')}>
          <p>
            {SITE.hours}
            <br />
            {t('footer.dayOff')}
          </p>
        </FooterItem>
        <FooterItem icon="phone" title={t('footer.contact')}>
          <p>
            <a href={phoneHref}>{SITE.phone}</a>
            <br />
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">{t('footer.whatsapp')}</a>
          </p>
        </FooterItem>
      </div>

      <div className="container footer-main">
        <div className="footer-brand">
          <a href={`#${SECTIONS.hero}`} className="logo footer-logo">JFC <span>GYM</span></a>
          <InstagramLink handle={SITE.instagram.handle} href={SITE.instagram.url} />
        </div>

        <nav className="footer-nav" aria-label={t('footer.nav')}>
          <h4>{t('footer.nav')}</h4>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{t(`nav.${link.key}`)}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>{t('footer.rights')}</p>
      </div>
    </footer>
  );
}
