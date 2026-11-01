import { SECTIONS } from '../config/site';
import { useTranslation } from '../i18n/I18nContext';
import './HeroRock.css';

export default function HeroRock({ onBook }) {
  const { t } = useTranslation();
  return (
    <section className="hr" id={SECTIONS.hero}>
      <div className="hr__body" style={{ backgroundImage: "url('/grind.webp')" }}>
        <div className="hr__box">
          <h1>
            {t('hero.title1')} <span>{t('hero.title2')}</span>
          </h1>
          <p>{t('hero.subtitle')}</p>
          <div className="hr__btns">
            <button type="button" className="hr__btn hr__btn--fill" onClick={() => onBook()}>
              {t('hero.book')}
            </button>
            <a className="hr__btn hr__btn--line" href={`#${SECTIONS.gallery}`}>
              {t('hero.gym')}
            </a>
          </div>
        </div>

        <div className="hr__tag">
          <span>{t('hero.tagTop')}</span>
          <b>{t('hero.tagBottom')}</b>
        </div>
      </div>
    </section>
  );
}
