import { useTranslation } from '../i18n/I18nContext';
import './Pagination.css';

export default function Pagination({ page, pages, onChange }) {
  const { t } = useTranslation();
  if (pages <= 1) return null;

  return (
    <nav className="pagination" aria-label={t('common.page')}>
      <button className="page-btn" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label={t('common.prev')}>
        ←
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          className={`page-btn ${n === page ? 'is-active' : ''}`}
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button className="page-btn" disabled={page === pages} onClick={() => onChange(page + 1)} aria-label={t('common.next')}>
        →
      </button>
    </nav>
  );
}
