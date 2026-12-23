import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container">
      <h1>404</h1>
      <p className="subtitle">Такой страницы нет</p>
      <Link className="button" to="/">
        На главную
      </Link>
    </div>
  );
}
