import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="container">
      <h1>MySic</h1>
      <p className="subtitle">Маркетплейс музыкальных товаров</p>
      <p>Главная страница. Каталог, избранное и корзина доступны в меню сверху.</p>
      <Link className="button" to="/catalog">
        Перейти в каталог
      </Link>
    </div>
  );
}
