import { useState } from 'react';
import { useTranslation, LANGS } from '../i18n/I18nContext';
import Modal from '../components/Modal';
import ImageInput from './ImageInput';

const toI18n = (v) => (v && typeof v === 'object' ? { ru: '', ky: '', en: '', ...v } : { ru: v ?? '', ky: '', en: '' });

function initialValues(fields, item) {
  const values = {};
  fields.forEach((f) => {
    const v = item?.[f.name];
    if (f.type === 'i18n') values[f.name] = toI18n(v);
    else if (f.type === 'checkbox') values[f.name] = !!v;
    else values[f.name] = v ?? (f.type === 'select' ? f.options[0] : '');
  });
  return values;
}

const isEmpty = (f, v) => (f.type === 'i18n' ? !v.ru.trim() : f.type === 'checkbox' ? false : String(v).trim() === '');

// Универсальная форма: строится из списка fields (см. config.jsx)
export default function EntityForm({ fields, item, onSave, onCancel }) {
  const { t } = useTranslation();
  const [values, setValues] = useState(() => initialValues(fields, item));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const setField = (name, v) => setValues((prev) => ({ ...prev, [name]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (fields.some((f) => f.required && isEmpty(f, values[f.name]))) return setError(t('admin.required'));
    const result = {};
    fields.forEach((f) => {
      const v = values[f.name];
      if (f.type === 'number') result[f.name] = Number(v);
      else if (f.type === 'i18n') result[f.name] = Object.fromEntries(Object.entries(v).map(([k, s]) => [k, s.trim()]));
      else result[f.name] = typeof v === 'string' ? v.trim() : v;
    });
    setSaving(true);
    setError('');
    try {
      await onSave(result);
    } catch {
      setError(t('admin.saveError'));
      setSaving(false);
    }
  };

  const renderField = (f) => {
    const label = t(`admin.fields.${f.label ?? f.name}`) + (f.required ? ' *' : '');
    const v = values[f.name];

    if (f.type === 'checkbox') {
      return (
        <label key={f.name} className="check">
          <input type="checkbox" checked={v} onChange={(e) => setField(f.name, e.target.checked)} />
          {label}
        </label>
      );
    }
    if (f.type === 'image') {
      return (
        <div key={f.name} className="field">
          <span>{label}</span>
          <ImageInput value={v} onChange={(x) => setField(f.name, x)} />
        </div>
      );
    }
    if (f.type === 'i18n') {
      const Tag = f.multiline ? 'textarea' : 'input';
      return (
        <div key={f.name} className="field">
          <span>{label}</span>
          {LANGS.map((l) => (
            <div key={l.code} className="lang-input">
              <b>{l.label}</b>
              <Tag value={v[l.code]} rows={f.multiline ? 3 : undefined}
                onChange={(e) => setField(f.name, { ...v, [l.code]: e.target.value })} />
            </div>
          ))}
        </div>
      );
    }
    if (f.type === 'select') {
      return (
        <label key={f.name} className="field">
          <span>{label}</span>
          <select value={v} onChange={(e) => setField(f.name, e.target.value)}>
            {f.options.map((o) => <option key={o} value={o}>{f.optionLabel ? t(f.optionLabel(o)) : o}</option>)}
          </select>
        </label>
      );
    }
    const listId = f.suggestions ? `suggest-${f.name}` : undefined;
    return (
      <label key={f.name} className="field">
        <span>{label}</span>
        <input type={f.type === 'number' ? 'number' : 'text'} min={f.type === 'number' ? 0 : undefined}
          value={v} placeholder={f.placeholder} list={listId} onChange={(e) => setField(f.name, e.target.value)} />
        {f.suggestions && (
          <datalist id={listId}>{f.suggestions.map((s) => <option key={s} value={s} />)}</datalist>
        )}
      </label>
    );
  };

  return (
    <Modal isOpen onClose={onCancel} className="admin-modal">
      <form onSubmit={submit} noValidate>
        <h3 className="admin-modal-title">{item ? t('admin.edit') : t('admin.add')}</h3>
        {fields.map(renderField)}
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={onCancel}>{t('admin.cancel')}</button>
          <button className="btn btn-primary btn-sm" disabled={saving}>
            {saving ? t('admin.saving') : t('admin.save')}
          </button>
        </div>
      </form>
    </Modal>
  );
}
