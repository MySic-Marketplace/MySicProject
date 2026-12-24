import { useState } from "react";
import { login, register } from "../auth.js";

export default function LoginPage({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [message, setMessage] = useState({ text: "", type: "" });

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({ name: "", email: "", password: "" });

  function handleLogin(e) {
    e.preventDefault();
    const result = login(loginData.email, loginData.password);
    if (result.ok) {
      setMessage({ text: "Успешный вход...", type: "success" });
      onLogin(result.user);
    } else {
      setMessage({ text: result.error, type: "error" });
    }
  }

  function handleRegister(e) {
    e.preventDefault();
    const result = register(regData.name, regData.email, regData.password);
    if (result.ok) {
      setMessage({ text: "Аккаунт создан. Теперь войдите.", type: "success" });
      setTab("login");
      setLoginData({ email: regData.email, password: "" });
    } else {
      setMessage({ text: result.error, type: "error" });
    }
  }

  return (
    <div className="container">
      <h1>MySic</h1>
      <p className="subtitle">Маркетплейс музыкальных товаров</p>

      <div className="tabs">
        <button
          type="button"
          className={tab === "login" ? "active" : ""}
          onClick={() => setTab("login")}
        >
          Вход
        </button>
        <button
          type="button"
          className={tab === "register" ? "active" : ""}
          onClick={() => setTab("register")}
        >
          Регистрация
        </button>
      </div>

      {tab === "login" ? (
        <form onSubmit={handleLogin}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="user@mysic.com"
            autoComplete="email"
            value={loginData.email}
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
          />

          <label htmlFor="login-password">Пароль</label>
          <input
            id="login-password"
            type="password"
            placeholder="123456"
            autoComplete="current-password"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />

          <button className="primary" type="submit">
            Войти
          </button>
          <div className="credits">
            Тестовый аккаунт: user@mysic.com / 123456
          </div>
        </form>
      ) : (
        <form onSubmit={handleRegister}>
          <label htmlFor="reg-name">Имя</label>
          <input
            id="reg-name"
            type="text"
            placeholder="Ваше имя"
            autoComplete="name"
            value={regData.name}
            onChange={(e) => setRegData({ ...regData, name: e.target.value })}
          />

          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={regData.email}
            onChange={(e) => setRegData({ ...regData, email: e.target.value })}
          />

          <label htmlFor="reg-password">Пароль</label>
          <input
            id="reg-password"
            type="password"
            placeholder="Минимум 6 символов"
            autoComplete="new-password"
            value={regData.password}
            onChange={(e) =>
              setRegData({ ...regData, password: e.target.value })
            }
          />

          <button className="primary" type="submit">
            Зарегистрироваться
          </button>
        </form>
      )}

      <div className={`message ${message.type}`}>{message.text}</div>
    </div>
  );
}
