// Заглушка вместо сервера: пользователи хранятся в коде и в localStorage.
// Позже эти функции заменим на запросы к ASP.NET API.

const BUILTIN_USERS = [
  {
    name: "Тестовый пользователь",
    email: "user@mysic.com",
    password: "123456",
  },
];

const USERS_KEY = "mysic_users";
const SESSION_KEY = "mysic_session";

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function allUsers() {
  return BUILTIN_USERS.concat(getStoredUsers());
}

// Возвращает { ok: true } или { ok: false, error: "..." }
export function register(name, email, password) {
  name = (name || "").trim();
  email = (email || "").trim().toLowerCase();
  password = password || "";

  if (!name || !email || !password) {
    return { ok: false, error: "Заполните все поля." };
  }
  if (!email.includes("@")) {
    return { ok: false, error: "Введите корректный email." };
  }
  if (password.length < 6) {
    return { ok: false, error: "Пароль должен быть не короче 6 символов." };
  }
  if (allUsers().some((u) => u.email.toLowerCase() === email)) {
    return { ok: false, error: "Пользователь с таким email уже существует." };
  }

  const users = getStoredUsers();
  users.push({ name, email, password });
  saveStoredUsers(users);
  return { ok: true };
}

export function login(email, password) {
  email = (email || "").trim().toLowerCase();
  const user = allUsers().find(
    (u) => u.email.toLowerCase() === email && u.password === password,
  );
  if (!user) {
    return { ok: false, error: "Неверный email или пароль." };
  }
  const session = {
    name: user.name,
    email: user.email,
    ...profileDetails(user.email),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, user: session };
}

export function currentUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

const PROFILE_KEY = "mysic_profiles";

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
