import { Link } from "react-router-dom";
import { ProductGrid } from "./WishlistPage.jsx";

export default function HomePage() {
  return (
    <div className="container storefront">
      <h1>MySic</h1>
      <p className="subtitle">Специализированный маркетплейс музыкальных товаров</p>
      <h2 className="section-title">Демонстрационные позиции каталога</h2>
      <ProductGrid limit={3} />
      <Link className="button" to="/catalog">
        Перейти в каталог
      </Link>
    </div>
  );
}
