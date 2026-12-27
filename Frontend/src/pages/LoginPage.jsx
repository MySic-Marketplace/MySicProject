import { useState } from "react";
import { login, register } from "../auth.js";
import PasswordInput from "../components/PasswordInput.jsx";

export default function LoginPage({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [busy, setBusy] = useState(false);

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({
    name: "",
    surname: "",
    lastName: "",
    email: "",
    password: "",
  });

  async function handleLogin(e) {
    e.preventDefault();
    if (!loginData.email.trim() || !loginData.password) {
      setMessage({
        text: "Укажите адрес электронной почты и пароль.",
        type: "error",
      });
      return;
    }
    setBusy(true);
    setMessage({ text: "", type: "" });
    const result = await login(loginData.email, loginData.password);
    setBusy(false);
    if (result.ok) {
      setMessage({ text: "Вход выполнен успешно.", type: "success" });
      onLogin(result.user);
    } else {
      setMessage({ text: result.error, type: "error" });
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    const letters = /^[a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ]+$/;
    const nameFields = [
      ["Имя", regData.name],
      ["Фамилия", regData.surname],
      ["Отчество", regData.lastName],
    ];
    for (const [label, value] of nameFields) {
      const v = value.trim();
      if (v.length < 2 || v.length > 25 || !letters.test(v)) {
        setMessage({
          text: `${label}: от 2 до 25 символов, допустимы только буквы.`,
          type: "error",
        });
        return;
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regData.email.trim())) {
      setMessage({
        text: "Укажите корректный адрес электронной почты.",
        type: "error",
      });
      return;
    }
    if (
      regData.password.length < 10 ||
      regData.password.length > 24 ||
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S+$/.test(regData.password)
    ) {
      setMessage({
        text: "Пароль должен содержать от 10 до 24 символов: заглавные и строчные латинские буквы, цифру. Пробелы не допускаются.",
        type: "error",
      });
      return;
    }
    setBusy(true);
    setMessage({ text: "", type: "" });
    const result = await register(regData);
    setBusy(false);
    if (result.ok) {
      setMessage({ text: "Регистрация завершена успешно.", type: "success" });
      onLogin(result.user);
    } else {
      setMessage({ text: result.error, type: "error" });
    }
  }

  return (
    <div className="container">
      <h1>MySic</h1>
      <p className="subtitle">Специализированный маркетплейс музыкальных товаров</p>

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
          <label htmlFor="login-email">Адрес электронной почты</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={loginData.email}
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
          />

          <PasswordInput
            id="login-password"
            label="Пароль"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
            autoComplete="current-password"
          />

          <button className="primary" type="submit" disabled={busy}>
            {busy ? "Выполнение запроса..." : "Войти"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister}>
          <label htmlFor="reg-name">Имя</label>
          <input
            id="reg-name"
            type="text"
            autoComplete="given-name"
            value={regData.name}
            onChange={(e) => setRegData({ ...regData, name: e.target.value })}
          />

          <label htmlFor="reg-surname">Фамилия</label>
          <input
            id="reg-surname"
            type="text"
            autoComplete="family-name"
            value={regData.surname}
            onChange={(e) => setRegData({ ...regData, surname: e.target.value })}
          />

          <label htmlFor="reg-lastname">Отчество</label>
          <input
            id="reg-lastname"
            type="text"
            value={regData.lastName}
            onChange={(e) => setRegData({ ...regData, lastName: e.target.value })}
          />

          <label htmlFor="reg-email">Адрес электронной почты</label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            value={regData.email}
            onChange={(e) => setRegData({ ...regData, email: e.target.value })}
          />

          <PasswordInput
            id="reg-password"
            label="Пароль"
            value={regData.password}
            onChange={(e) =>
              setRegData({ ...regData, password: e.target.value })
            }
            autoComplete="new-password"
          />
          <div className="credits">
            Отчество обязательно для заполнения: от 2 до 25 букв. Пароль: от 10 до 24 символов, заглавные и строчные латинские буквы, цифра, без пробелов.
          </div>

          <button className="primary" type="submit" disabled={busy}>
            {busy ? "Выполнение запроса..." : "Зарегистрироваться"}
          </button>
        </form>
      )}

      <div className={`message ${message.type}`}>{message.text}</div>
    </div>
  );
}
