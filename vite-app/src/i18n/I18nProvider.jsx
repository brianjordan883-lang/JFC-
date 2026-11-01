import { useCallback, useEffect, useMemo, useState } from 'react';
import { I18nContext, LANGS } from './I18nContext';
import ru from './locales/ru.json';
import ky from './locales/ky.json';
import en from './locales/en.json';

const dictionaries = { ru, ky, en };
const get = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj);

function initialLang() {
  const saved = localStorage.getItem('jfc_lang');
  return LANGS.some((l) => l.code === saved) ? saved : 'ru';
}

export default function I18nProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    localStorage.setItem('jfc_lang', lang);
    document.documentElement.lang = lang === 'ky' ? 'ky' : lang;
    document.title = get(dictionaries[lang], 'meta.title') ?? document.title; // заголовок вкладки на выбранном языке
  }, [lang]);

  const t = useCallback(
    (key, vars) => {
      let text = get(dictionaries[lang], key) ?? get(dictionaries.ru, key) ?? key;
      if (vars) text = text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
      return text;
    },
    [lang]
  );

  const tr = useCallback(
    (value) => (value && typeof value === 'object' ? value[lang] || value.ru || '' : value ?? ''),
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t, tr }), [lang, t, tr]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
