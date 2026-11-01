import { useTranslation } from '../i18n/I18nContext';

import { SITE } from '../config/site';

const ADMIN_WHATSAPP = SITE.whatsapp; // номер берётся из config/site.js

// Возвращает функцию openBooking({ direction, trainer, time })
export default function useBooking() {
  const { t } = useTranslation();
  return (data = null) => {
    const lines = [t('booking.hello')];
    if (data?.direction) lines.push(`${t('booking.direction')}: ${data.direction}`);
    if (data?.trainer) lines.push(`${t('booking.trainer')}: ${data.trainer}`);
    if (data?.time) lines.push(`${t('booking.time')}: ${data.time}`);
    window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  };
}
