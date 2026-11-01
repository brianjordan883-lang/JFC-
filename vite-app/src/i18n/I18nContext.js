import { createContext, useContext } from 'react';

export const LANGS = [
  { code: 'ky', label: 'KG' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export const I18nContext = createContext(null);

// const { t, tr, lang, setLang } = useTranslation();
// t('hero.book')  — текст интерфейса из JSON-файлов
// tr(item.name)   — контент из API: строка или { ru, ky, en }
export function useTranslation() {
  return useContext(I18nContext);
}
