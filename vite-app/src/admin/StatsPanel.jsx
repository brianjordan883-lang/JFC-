import { useTranslation } from '../i18n/I18nContext';
import useApi from '../api/useApi';
import Skeleton from '../components/Skeleton';
import BarChart from './BarChart';

export default function StatsPanel() {
  const { t } = useTranslation();
  const trainers = useApi('trainers');
  const plans = useApi('memberships');
  const orders = useApi('orders');

  if (trainers.loading || plans.loading || orders.loading) {
    return <Skeleton height={320} />;
  }

  const list = orders.data ?? [];
  const revenue = list.reduce((sum, o) => sum + o.amount, 0);
  const byPlan = {};
  list.forEach((o) => {
    byPlan[o.plan] = (byPlan[o.plan] ?? 0) + o.amount;
  });
  const chart = Object.entries(byPlan)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  const cards = [
    ['stats.trainers', trainers.data?.length ?? 0],
    ['stats.plans', plans.data?.length ?? 0],
    ['stats.orders', list.length],
    ['stats.revenue', revenue.toLocaleString('ru-RU')],
  ];

  return (
    <section>
      <div className="kpis">
        {cards.map(([key, value]) => (
          <div className="kpi" key={key}>
            <b>{value}</b>
            <span>{t(`admin.${key}`)}</span>
          </div>
        ))}
      </div>
      <h3 className="admin-subtitle">{t('admin.stats.chart')}</h3>
      {chart.length ? <BarChart data={chart} /> : <p className="admin-empty">{t('admin.stats.noData')}</p>}
    </section>
  );
}
