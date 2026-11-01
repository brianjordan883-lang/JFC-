import { createClient } from '@supabase/supabase-js';

// Ключи берутся из .env.local (на Vercel — из Environment Variables).
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Секретный ключ (service_role / sb_secret_) обходит защиту базы — в браузер его класть нельзя.
function isSecretKey(value) {
  if (value.startsWith('sb_secret_')) return true;
  try {
    const payload = JSON.parse(atob(value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.role === 'service_role';
  } catch {
    return false; // sb_publishable_… — это нормально
  }
}

if (key && isSecretKey(key)) {
  throw new Error('VITE_SUPABASE_ANON_KEY содержит секретный ключ. Используйте anon / publishable key.');
}

// Нет ключей — сайт работает в демо-режиме (данные из src/data, вход admin / admin123).
export const isSupabaseConfigured = Boolean(url && key);

export const supabase = isSupabaseConfigured
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : null;

// Кнопки входа через Google / GitHub (только те, что включены в Supabase → Authentication → Providers)
export const oauthProviders = (import.meta.env.VITE_AUTH_PROVIDERS || '')
  .split(',')
  .map((p) => p.trim())
  .filter((p) => p === 'google' || p === 'github');
