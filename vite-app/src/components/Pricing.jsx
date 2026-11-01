import useApi from '../api/useApi';
import { useTranslation } from '../i18n/I18nContext';
import { SECTIONS } from '../config/site';
import './Pricing.css';

function PlanCard({ plan, onBuy }) {
  const { t, tr } = useTranslation();
  return (
    <article className={`plan-card ${plan.popular ? 'plan-card--popular' : ''}`}>
      {plan.popular && <span className="plan-badge">{t('pricing.popular')}</span>}
      <h3>{tr(plan.name)}</h3>
      {tr(plan.description) && <p>{tr(plan.description)}</p>}
      <div className="plan-price">
        {Number(plan.price).toLocaleString('ru-RU')} <span>{t('pricing.currency')}</span>
      </div>
      <button type="button" className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`} onClick={() => onBuy(plan)}>
        {t('pricing.buy')}
      </button>
    </article>
  );
}

// Абонементы. Цены добавляет и меняет хозяин в админ-панели.
export default function Pricing({ onBook }) {
  const { t, tr } = useTranslation();
  const { data } = useApi('memberships');
  const plans = data ?? [];

  return (
    <section id={SECTIONS.pricing} className="section pricing">
      <div className="container">
        <p className="section-tag">{t('pricing.tag')}</p>
        <h2 className="section-title">{t('pricing.title')}</h2>

        {plans.length > 0 ? (
          <div className="plans-grid">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} onBuy={(p) => onBook({ direction: `${t('pricing.title')}: ${tr(p.name)}` })} />
            ))}
          </div>
        ) : (
          <div className="plans-empty">
            <p>{t('pricing.empty')}</p>
            <button type="button" className="btn btn-primary" onClick={() => onBook({ direction: t('pricing.title') })}>
              {t('pricing.ask')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
