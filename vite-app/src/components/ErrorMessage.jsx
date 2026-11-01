import { useTranslation } from '../i18n/I18nContext';
import './Skeleton.css';

export default function ErrorMessage({ onRetry }) {
  const { t } = useTranslation();
  return (
    <div className="api-error" role="alert">
      <p>{t('common.error')}</p>
      <button className="btn btn-outline btn-sm" onClick={onRetry}>{t('common.retry')}</button>
    </div>
  );
}
