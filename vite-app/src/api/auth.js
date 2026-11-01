// ДЕМО-авторизация: токен в формате JWT создаётся прямо в браузере.
// В настоящем проекте логин/пароль проверяет сервер и подписывает токен.
const TOKEN_KEY = 'jfc_token';
const HOUR = 60 * 60 * 1000;

const USERS = [
  { login: 'admin', password: 'admin123', role: 'admin' },
  { login: 'user', password: 'user123', role: 'user' },
];

const encode = (obj) => btoa(JSON.stringify(obj)).replace(/=+$/, '');
const decode = (part) => JSON.parse(atob(part));

export function readSession() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    const payload = decode(token.split('.')[1]);
    if (payload.exp < Date.now()) {
      signOut();
      return null;
    }
    return { login: payload.sub, role: payload.role };
  } catch {
    return null;
  }
}

export async function signIn(login, password) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const found = USERS.find((u) => u.login === login && u.password === password);
  if (!found) throw new Error('invalid');
  const payload = { sub: found.login, role: found.role, exp: Date.now() + HOUR };
  const token = [encode({ alg: 'none', typ: 'JWT' }), encode(payload), encode({ demo: true })].join('.');
  localStorage.setItem(TOKEN_KEY, token);
  return readSession();
}

export function signOut() {
  localStorage.removeItem(TOKEN_KEY);
}
