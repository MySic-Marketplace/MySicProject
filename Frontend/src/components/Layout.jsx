import { Heart, ShoppingCart, UserRound } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";

function HeaderIconLink({ to, label, children }) {
  return (
    <NavLink className="nav-icon" to={to} aria-label={label} title={label}>
      {children}
    </NavLink>
  );
}

export default function Layout({ user }) {
  const accountPath = user ? "/profile" : "/login";
  const accountLabel = user ? "Профиль" : "Вход";

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">
          MySic
        </Link>
        <nav aria-label="Основная навигация">
          <NavLink to="/catalog">Каталог</NavLink>
          <HeaderIconLink to="/wishlist" label="Избранное">
            <Heart />
          </HeaderIconLink>
          <HeaderIconLink to="/cart" label="Корзина">
            <ShoppingCart />
          </HeaderIconLink>
          <HeaderIconLink to={accountPath} label={accountLabel}>
            {user?.avatar ? (
              <img className="nav-avatar" src={user.avatar} alt="" />
            ) : (
              <UserRound />
            )}
          </HeaderIconLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
