import { Link, NavLink, Outlet } from "react-router-dom";

export default function Layout({ user }) {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">
          MySic
        </Link>
        <nav>
          <NavLink to="/" end>
            Главная
          </NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/wishlist">Избранное</NavLink>
          <NavLink to="/cart">Корзина</NavLink>
          {user ? (
            <NavLink to="/profile">{user.name}</NavLink>
          ) : (
            <NavLink to="/login">Вход</NavLink>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
