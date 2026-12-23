export default function ProfilePage({ user, onLogout }) {
  return (
    <div className="container">
      <h1>Личный кабинет</h1>
      <p className="subtitle">Вы вошли в систему</p>

      <div className="profile-row">
        <b>Имя:</b> {user.name}
      </div>
      <div className="profile-row">
        <b>Email:</b> {user.email}
      </div>

      <button className="primary" type="button" onClick={onLogout}>
        Выйти
      </button>
    </div>
  );
}
