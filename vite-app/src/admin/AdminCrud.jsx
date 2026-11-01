import { useState } from 'react';
import { useTranslation } from '../i18n/I18nContext';
import { api } from '../api/api';
import useApi from '../api/useApi';
import { paginate } from '../utils/paginate';
import { filterByName } from '../utils/search';
import SearchBox from '../components/SearchBox';
import Pagination from '../components/Pagination';
import Skeleton from '../components/Skeleton';
import ErrorMessage from '../components/ErrorMessage';
import EntityForm from './EntityForm';

const PAGE_SIZE = 6;

// Таблица с CRUD: список, добавить, изменить, удалить. readOnly — только просмотр.
export default function AdminCrud({ collection, fields, columns, getName, readOnly = false, newestFirst = false }) {
  const { t, tr } = useTranslation();
  const { data, loading, error, reload, setData } = useApi(collection);
  const [editing, setEditing] = useState(null);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');

  const rows = newestFirst ? [...(data ?? [])].reverse() : data ?? [];
  const filtered = getName ? filterByName(rows, query, getName) : rows;
  const { items, pages, current } = paginate(filtered, page, PAGE_SIZE);

  const onSearch = (value) => {
    setQuery(value);
    setPage(1);
  };

  const save = async (values) => {
    const list = editing === 'new'
      ? await api.create(collection, values)
      : await api.update(collection, editing.id, values);
    setData(list);
    setEditing(null);
  };

  const remove = async (item) => {
    if (!window.confirm(t('admin.confirmDelete'))) return;
    setData(await api.remove(collection, item.id));
  };

  return (
    <section>
      <div className="admin-toolbar">
        {!readOnly && (
          <button className="btn btn-primary admin-add" onClick={() => setEditing('new')}>
            + {t('admin.add')}
          </button>
        )}
        {getName && <SearchBox value={query} onChange={onSearch} placeholder={t('admin.search')} />}
      </div>

      {error && <ErrorMessage onRetry={reload} />}
      {loading && [1, 2, 3, 4].map((n) => <Skeleton key={n} height={56} className="admin-skeleton" />)}

      {data && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                {columns.map((c) => <th key={c.key}>{t(`admin.cols.${c.key}`)}</th>)}
                {!readOnly && <th>{t('admin.actions')}</th>}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  {columns.map((c) => <td key={c.key}>{c.render(item, tr, t)}</td>)}
                  {!readOnly && (
                    <td className="admin-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => setEditing(item)}>{t('admin.edit')}</button>
                      <button className="btn btn-danger btn-sm" onClick={() => remove(item)}>{t('admin.delete')}</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="admin-empty">{rows.length === 0 ? t('admin.empty') : t('admin.noMatch')}</p>
          )}
        </div>
      )}

      <Pagination page={current} pages={pages} onChange={setPage} />

      {editing && (
        <EntityForm
          fields={fields}
          item={editing === 'new' ? null : editing}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}
    </section>
  );
}
