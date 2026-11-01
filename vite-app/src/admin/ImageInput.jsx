import { useState } from 'react';
import { useTranslation } from '../i18n/I18nContext';
import { resizeImage } from '../utils/image';
import { isDemo, uploadImage } from '../api/api';

// Фото: ссылка или файл с компьютера.
// С Supabase файл загружается в хранилище (bucket jfc-images), в демо — хранится в браузере как data-URL.
export default function ImageInput({ value, onChange }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onChange(isDemo ? await resizeImage(file) : await uploadImage(file));
    } catch (err) {
      const key = `admin.uploadErrors.${err.message}`;
      setError(t(key) !== key ? t(key) : t('admin.saveError')); // неизвестная ошибка → общий текст
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="img-input">
      {value && <img className="img-input-preview" src={value} alt="" />}
      <div className="img-input-controls">
        <input
          placeholder={t('admin.imageUrl')}
          value={value.startsWith('data:') ? '' : value}
          onChange={(e) => onChange(e.target.value)}
        />
        <label className="btn btn-outline btn-sm">
          {busy ? '…' : t('admin.upload')}
          <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={onFile} disabled={busy} />
        </label>
        {error && <span className="form-error">{error}</span>}
      </div>
    </div>
  );
}
