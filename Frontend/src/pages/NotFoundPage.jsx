import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container">
      <h1>404</h1>
      <p className="subtitle">Запрошенная страница не найдена</p>
      <Link className="button" to="/">
        Перейти на главную страницу
      </Link>
    </div>
  );
}
