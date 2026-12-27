import { createContext, useContext, useEffect, useState } from "react";
import { Heart } from "lucide-react";

const WishlistContext = createContext(null);
const STORAGE_KEY = "mysic_wishlist";

const imageUrls = {
  electricGuitar:
    "https://images.unsplash.com/photo-1620502976908-c92b3d53ef38?auto=format&fit=crop&w=700&h=440&q=80",
  keyboard:
    "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=700&h=440&q=80",
  studioMicrophone:
    "https://images.unsplash.com/photo-1531651008558-ed1740375b39?auto=format&fit=crop&w=700&h=440&q=80",
  classicGuitar:
    "https://images.unsplash.com/photo-1616066959475-3ece465f7025?auto=format&fit=crop&w=700&h=440&q=80",
  headphones:
    "https://images.unsplash.com/photo-1641420661737-fb9c392c542e?auto=format&fit=crop&w=700&h=440&q=80",
  drumKit:
    "https://images.unsplash.com/photo-1630340338969-1e39ed367d06?auto=format&fit=crop&w=700&h=440&q=80",
  blackMicrophone:
    "https://images.unsplash.com/photo-1552174588-6733961c358e?auto=format&fit=crop&w=700&h=440&q=80",
};

const products = [
  {
    id: "electricGuitar",
    name: "Электрогитара Studio",
    category: "Гитары",
    price: 24900,
  },
  {
    id: "keyboard",
    name: "Синтезатор Keys 61",
    category: "Клавишные",
    price: 18500,
  },
  {
    id: "studioMicrophone",
    name: "Микрофон Vocal Pro",
    category: "Студия",
    price: 8700,
  },
  {
    id: "classicGuitar",
    name: "Электрогитара Classic",
    category: "Гитары",
    price: 28900,
  },
  {
    id: "headphones",
    name: "Наушники Monitor",
    category: "Аксессуары",
    price: 6400,
  },
  {
    id: "drumKit",
    name: "Ударная установка Stage",
    category: "Ударные",
    price: 42500,
  },
  {
    id: "blackMicrophone",
    name: "Микрофон Studio Black",
    category: "Студия",
    price: 11200,
  },
];

function readWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved)
      ? [
          ...new Set(
            saved
              .filter((id) => typeof id === "string")
              .map((id) => oldProductIds[id] || id),
          ),
        ]
      : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(readWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {}
  }, [ids]);

  useEffect(() => {
    function sync(event) {
      if (event.key === STORAGE_KEY || event.key === null)
        setIds(readWishlist());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggle(id) {
    setIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <WishlistContext.Provider value={{ ids, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
}

function useWishlist() {
  return useContext(WishlistContext);
}

export function ProductGrid({ limit, favoritesOnly = false }) {
  const { ids, toggle } = useWishlist();
  const visible = products
    .filter((product) => !favoritesOnly || ids.includes(product.id))
    .slice(0, limit);

  if (favoritesOnly && !visible.length) {
    return (
      <p>
        Список избранного пуст. Для добавления товара нажмите на значок
        «Избранное» в каталоге.
      </p>
    );
  }

  return (
    <div className="product-grid">
      {visible.map((product) => {
        const saved = ids.includes(product.id);
        return (
          <article className="product-card" key={product.id}>
            <div className="product-art">
              <img
                src={imageUrls[product.id]}
                alt={product.name}
                loading="lazy"
              />
              <button
                type="button"
                className={`favorite-button${saved ? " saved" : ""}`}
                aria-pressed={saved}
                aria-label={`${saved ? "Удалить из избранного" : "Добавить в избранное"}: ${product.name}`}
                title={saved ? "Удалить из избранного" : "Добавить в избранное"}
                onClick={() => toggle(product.id)}
              >
                <Heart fill={saved ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h2>{product.name}</h2>
              <strong>{product.price.toLocaleString("uk-UA")} ₴</strong>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function WishlistPage() {
  return (
    <div className="container storefront">
      <h1>Избранное</h1>
      <p className="subtitle">Сохранённые товары</p>
      <ProductGrid favoritesOnly />
    </div>
  );
}
