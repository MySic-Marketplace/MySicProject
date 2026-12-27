import { useState } from "react";
import { updateProfile } from "../auth.js";

function prepareAvatar(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      try {
        const size = Math.min(image.width, image.height);
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 256;
        canvas
          .getContext("2d")
          .drawImage(
            image,
            (image.width - size) / 2,
            (image.height - size) / 2,
            size,
            size,
            0,
            0,
            256,
            256,
          );
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      } catch (error) {
        reject(error);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Не удалось обработать изображение."));
    };
    image.src = url;
  });
}

export default function ProfilePage({ user, onLogout, onUpdate }) {
  const [phone, setPhone] = useState(user.phone ?? "+380 67 123 45 67");
  const [message, setMessage] = useState("");

  function save(changes) {
    try {
      onUpdate(updateProfile(user, changes));
      setMessage("Изменения сохранены локально в текущем браузере.");
    } catch {
      setMessage(
        "Не удалось сохранить изменения. Проверьте свободное место в браузере.",
      );
    }
  }

  async function uploadAvatar(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setMessage("Допустимы изображения форматов JPG, PNG или WebP размером до 5 МБ.");
      return;
    }
    try {
      save({ avatar: await prepareAvatar(file) });
    } catch {
      setMessage("Не удалось обработать изображение. Повторите попытку.");
    }
  }

  return (
    <div className="container">
      <h1>Личный кабинет</h1>
      <p className="subtitle">Авторизация выполнена</p>
      <div className="avatar-editor">
        {user.avatar ? (
          <img className="profile-avatar" src={user.avatar} alt="Изображение профиля" />
        ) : (
          <div className="avatar-placeholder">
            {user.name?.[0]?.toUpperCase() || "?"}
          </div>
        )}
        <label className="upload-button">
          Загрузить изображение профиля
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={uploadAvatar}
          />
        </label>
        {user.avatar && (
          <button type="button" onClick={() => save({ avatar: "" })}>
            Удалить изображение
          </button>
        )}
      </div>
      <div className="profile-row">
        <b>Имя:</b> {user.name}
      </div>
      {user.surname && (
        <div className="profile-row">
          <b>Фамилия:</b> {user.surname}
        </div>
      )}
      {user.lastName && (
        <div className="profile-row">
          <b>Отчество:</b> {user.lastName}
        </div>
      )}
      <div className="profile-row">
        <b>Email:</b> {user.email}
      </div>
      {user.role && (
        <div className="profile-row">
          <b>Роль:</b> {user.role}
        </div>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save({ phone: phone.trim() });
        }}
      >
        <label htmlFor="phone">Телефон</label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
        <div className="credits">
          Номер телефона сохраняется локально в браузере; синхронизация с сервером пока не реализована.
        </div>
        <button type="submit" className="profile-save">
          Сохранить номер телефона
        </button>
      </form>
      <p className="message" role="status">
        {message}
      </p>
      <button className="primary" type="button" onClick={onLogout}>
        Выйти
      </button>
    </div>
  );
}
