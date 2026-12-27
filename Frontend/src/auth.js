// Работа с реальным API бэкенда (ASP.NET Core).
// В dev-режиме Vite проксирует /api на https://localhost:7268 (см. vite.config.js).

const TOKENS_KEY = "mysic_tokens";
const SESSION_KEY = "mysic_session";
const PROFILE_KEY = "mysic_profiles";

async function apiRequest(path, { method = "GET", body } = {}) {
  const tokens = getTokens();
  const headers = { "Content-Type": "application/json" };
  if (tokens?.accessToken) {
    headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  const response = await fetch(`/api${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // Бэкенд возвращает ошибки и как JSON (validation problem), и как text/plain
  const raw = await response.text();
  let data = null;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = raw;
  }

  if (!response.ok) {
    let error = `Ошибка запроса (${response.status})`;
    if (typeof data === "string" && data.trim()) {
      error = data;
    } else if (data?.errors) {
      error = Object.values(data.errors).flat().join("; ");
    } else if (data?.title) {
      error = data.title;
    } else if (data?.message) {
      error = data.message;
    }
    return { ok: false, error };
  }

  return { ok: true, data };
}

export function getTokens() {
  try {
    return JSON.parse(localStorage.getItem(TOKENS_KEY));
  } catch {
    return null;
  }
}

export function currentUser() {
  try {
    const user = JSON.parse(localStorage.getItem(SESSION_KEY));
    return user ? { ...user, ...profileDetails(user.email) } : null;
  } catch {
    return null;
  }
}

// Получение актуального профиля по JWT (GET /api/profile/me).
export async function fetchMe() {
  const result = await apiRequest("/profile/me");
  if (!result.ok) return result;
  // Локальные данные (аватар, телефон) храним по email из API
  const user = { ...result.data, ...profileDetails(result.data.email) };
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return { ok: true, user };
}

export async function register({ name, surname, lastName, email, password }) {
  const body = {
    Name: name.trim(),
    Surname: surname.trim(),
    LastName: (lastName || "").trim(),
    Email: email.trim().toLowerCase(),
    Password: password,
  };
  const result = await apiRequest("/auth/register", { method: "POST", body });
  if (!result.ok) return result;
  localStorage.setItem(TOKENS_KEY, JSON.stringify(result.data));
  return fetchMe();
}

export async function login(email, password) {
  const result = await apiRequest("/auth/login", {
    method: "POST",
    body: {
      Email: email.trim().toLowerCase(),
      Password: password,
    },
  });
  if (!result.ok) return result;
  localStorage.setItem(TOKENS_KEY, JSON.stringify(result.data));
  return fetchMe();
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(TOKENS_KEY);
}

function getProfiles() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {};
  } catch {
    return {};
  }
}

export function updateProfile(user, changes) {
  const profiles = getProfiles();
  profiles[user.email] = { ...profiles[user.email], ...changes };
  const session = { ...user, ...profiles[user.email] };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function profileDetails(email) {
  return getProfiles()[email] || {};
}
