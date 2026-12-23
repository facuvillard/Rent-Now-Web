import type { Session, User } from 'api/types';

const TOKEN = 'token';
const USER = 'user';
export const AUTH_EVENT = 'auth-changed';

const changed = () => window.dispatchEvent(new Event(AUTH_EVENT));

export const getToken = () => localStorage.getItem(TOKEN);

export function getStoredUser(): User | null {
  if (!getToken()) return null;
  try {
    return JSON.parse(localStorage.getItem(USER) ?? 'null') as User | null;
  } catch {
    return null;
  }
}

export function saveSession({ token, user }: Session) {
  localStorage.setItem(TOKEN, token);
  localStorage.setItem(USER, JSON.stringify(user));
  changed();
}

export function saveUser(user: User) {
  localStorage.setItem(USER, JSON.stringify(user));
  changed();
}

export function clearSession() {
  localStorage.removeItem(TOKEN);
  localStorage.removeItem(USER);
  changed();
}
