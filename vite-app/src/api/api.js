// Данные сайта: расписание, тренеры, абонементы, галерея.
//  • Есть ключи Supabase в .env.local → данные в базе Supabase, правки из админки видят ВСЕ посетители.
//  • Нет ключей → демо-режим: данные из src/data, правки из админки — только в этом браузере (localStorage).
// Компоненты не знают, какой режим включён: у обоих одинаковые функции list / create / update / remove.
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import trainers from '../data/trainers';
import memberships from '../data/memberships';
import gallery from '../data/gallery';
import schedule from '../data/schedule';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
const storageKey = (name) => `jfc_${name}`;
const DEFAULTS = { schedule, trainers, memberships, gallery };
export const COLLECTIONS = Object.keys(DEFAULTS);

const clone = (value) => JSON.parse(JSON.stringify(value));

function read(name) {
  if (!(name in DEFAULTS)) throw new Error(`Unknown collection: ${name}`);
  try {
    const saved = localStorage.getItem(storageKey(name));
    if (saved) return JSON.parse(saved);
  } catch {
    try { localStorage.removeItem(storageKey(name)); } catch { /* память недоступна */ }
  }
  return clone(DEFAULTS[name]);
}

function write(name, list) {
  try {
    localStorage.setItem(storageKey(name), JSON.stringify(list));
  } catch {
    throw new Error('storage'); // переполнена память браузера (обычно — слишком большое фото)
  }
  return list;
}

// Сообщаем всем компонентам, что данные изменились (чтобы сайт обновился без перезагрузки).
const notify = (name) => window.dispatchEvent(new CustomEvent('jfc:data', { detail: name }));

const demoApi = {
  async list(name) {
    await delay();
    return read(name);
  },
  async create(name, item) {
    const list = read(name);
    const id = list.reduce((max, x) => Math.max(max, Number(x.id) || 0), 0) + 1;
    const next = write(name, [...list, { ...item, id }]);
    notify(name);
    return next;
  },
  async update(name, id, patch) {
    const next = write(name, read(name).map((x) => (x.id === id ? { ...x, ...patch } : x)));
    notify(name);
    return next;
  },
  async remove(name, id) {
    const next = write(name, read(name).filter((x) => x.id !== id));
    notify(name);
    return next;
  },
  // Вернуть всё как было в файлах src/data
  reset() {
    COLLECTIONS.forEach((name) => {
      try { localStorage.removeItem(storageKey(name)); } catch { /* ignore */ }
      notify(name);
    });
  },
};

// ---------- Supabase ----------
const ORDER = { schedule: 'sort_order', trainers: 'sort_order', memberships: 'sort_order', gallery: 'sort_order' };

const check = ({ data, error }) => {
  if (error) {
    console.error('Supabase:', error.message);
    throw new Error(error.code === '42501' ? 'forbidden' : 'db');
  }
  return data;
};

const supabaseApi = {
  async list(name) {
    if (!(name in DEFAULTS)) throw new Error(`Unknown collection: ${name}`);
    return check(await supabase.from(name).select('*').order(ORDER[name]).order('id'));
  },
  async create(name, item) {
    const { id, ...row } = item;
    const list = await supabaseApi.list(name);
    row.sort_order = list.reduce((max, x) => Math.max(max, x.sort_order ?? 0), 0) + 1;
    check(await supabase.from(name).insert(row).select('id'));
    notify(name);
    return supabaseApi.list(name);
  },
  async update(name, id, patch) {
    const { id: _ignored, created_at: _c, ...row } = patch;
    check(await supabase.from(name).update(row).eq('id', id).select('id'));
    notify(name);
    return supabaseApi.list(name);
  },
  async remove(name, id) {
    check(await supabase.from(name).delete().eq('id', id));
    notify(name);
    return supabaseApi.list(name);
  },
  reset() {
    // В базе «сброса» нет: данные общие для всех посетителей.
  },
};

export const api = isSupabaseConfigured ? supabaseApi : demoApi;
export const isDemo = !isSupabaseConfigured;

// Загрузка фото в хранилище Supabase (bucket jfc-images). Возвращает публичную ссылку.
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
export async function uploadImage(file) {
  if (!TYPES[file.type]) throw new Error('file_type');
  if (file.size > 5 * 1024 * 1024) throw new Error('file_size');
  const path = `uploads/${crypto.randomUUID()}.${TYPES[file.type]}`;
  const storage = supabase.storage.from('jfc-images');
  check(await storage.upload(path, file, { contentType: file.type, cacheControl: '31536000', upsert: false }));
  return storage.getPublicUrl(path).data.publicUrl;
}
