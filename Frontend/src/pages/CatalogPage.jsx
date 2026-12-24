import { ProductGrid } from "./WishlistPage.jsx";

export default function CatalogPage() {
  return (
    <div className="container storefront">
      <h1>Каталог</h1>
      <p className="subtitle">
        Гитары, клавишные, ударные, студия, DJ, винил и аксессуары
      </p>
      <ProductGrid />
      <p className="demo-note">Демонстрационные товары</p>
    </div>
  );
}
