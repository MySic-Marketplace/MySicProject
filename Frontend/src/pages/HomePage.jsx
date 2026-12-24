import { Link } from "react-router-dom";
import { ProductGrid } from "./WishlistPage.jsx";

export default function HomePage() {
  return (
    <div className="container storefront">
      <h1>MySic</h1>
      <p className="subtitle">Маркетплейс музыкальных товаров</p>
      <h2 className="section-title">Примеры товаров</h2>
      <ProductGrid limit={3} />
      <Link className="button" to="/catalog">
        Перейти в каталог
      </Link>
    </div>
  );
}
