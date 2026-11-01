import { useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import { readSession, signIn as demoSignIn, signOut as demoSignOut } from '../api/auth';
import { supabase, isSupabaseConfigured, oauthProviders } from '../lib/supabase';

// Понятные коды ошибок входа → тексты в locales (login.errors.*)
function authError(error) {
  const message = String(error?.message ?? '');
  if (/invalid login credentials/i.test(message)) return new Error('invalid');
  if (/email not confirmed/i.test(message)) return new Error('notConfirmed');
  if (/already registered|already been registered/i.test(message)) return new Error('exists');
  if (/password should|weak/i.test(message)) return new Error('weak');
  if (/rate limit/i.test(message)) return new Error('rateLimit');
  console.error('Auth:', message);
  return new Error('unknown');
}

// ---------- Демо-режим (нет ключей Supabase) ----------
function DemoAuthProvider({ children }) {
  const [user, setUser] = useState(readSession);
  const value = useMemo(
    () => ({
      user,
      ready: true,
      demo: true,
      providers: [],
      login: async (login, password) => setUser(await demoSignIn(login, password)),
      register: async () => { throw new Error('demo'); },
      oauth: async () => { throw new Error('demo'); },
      logout: () => {
        demoSignOut();
        setUser(null);
      },
    }),
    [user]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ---------- Supabase: email + пароль, Google, GitHub ----------
function SupabaseAuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined — ещё проверяем
  const [profile, setProfile] = useState({ userId: null, data: null });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user?.id ?? null;

  // Роль берём из таблицы profiles — её нельзя изменить из браузера
  useEffect(() => {
    if (!userId) return undefined;
    let alive = true;
    supabase
      .from('profiles')
      .select('name, role')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) console.error('Profile:', error.message);
        if (alive) setProfile({ userId, data: data ?? null });
      });
    return () => {
      alive = false;
    };
  }, [userId]);

  const value = useMemo(() => {
    const profileReady = !userId || profile.userId === userId;
    const data = profile.userId === userId ? profile.data : null;
    const user = session?.user
      ? {
          id: session.user.id,
          email: session.user.email,
          login: data?.name || session.user.user_metadata?.name || session.user.user_metadata?.full_name || session.user.email,
          role: data?.role ?? 'user',
        }
      : null;

    return {
      user,
      ready: session !== undefined && profileReady,
      demo: false,
      providers: oauthProviders,
      async login(email, password) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw authError(error);
      },
      // Возвращает { needsConfirmation: true }, если в Supabase включено подтверждение email
      async register({ name, email, password }) {
        const { data: res, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name }, emailRedirectTo: window.location.origin },
        });
        if (error) throw authError(error);
        if (res.user && res.user.identities?.length === 0) throw new Error('exists');
        return { needsConfirmation: !res.session };
      },
      async oauth(provider) {
        const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: `${window.location.origin}/admin/login` } });
        if (error) throw authError(error);
      },
      async logout() {
        const { error } = await supabase.auth.signOut();
        if (error) await supabase.auth.signOut({ scope: 'local' });
      },
    };
  }, [session, userId, profile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default function AuthProvider({ children }) {
  return isSupabaseConfigured
    ? <SupabaseAuthProvider>{children}</SupabaseAuthProvider>
    : <DemoAuthProvider>{children}</DemoAuthProvider>;
}
