import Link from "next/link";
import { products } from "@/lib/products";

// Metadata pour le SEO (générées au build)
export const metadata = {
  title: "NexShop — Tous nos produits",
  description:
    "Démonstration du rendu statique (SSG) avec Next.js. Tous les produits sont pré-rendus au moment du build.",
};

// Composant SSG : pas d'async/await ni de fetch()
export default function HomePage() {
  // Catégories uniques pour les tags
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>🛍️ Bienvenue sur NexShop</h1>
          <p>
            Démonstration du rendu statique (SSG) avec Next.js. Tous les
            produits sont pré-rendus au moment du build.
          </p>
          <span className="badge">⚡ Généré statiquement au build (SSG)</span>
        </div>
      </section>

      <div className="container">
        <div className="categories">
          {categories.map((category) => (
            <span key={category} className="category-tag">
              {category}
            </span>
          ))}
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="product-card"
            >
              <img src={product.image} alt={product.name} />
              <div className="card-body">
                <span className="category-label">{product.category}</span>
                <h2>{product.name}</h2>
                <p className="card-desc">{product.description}</p>
                <div className="card-footer">
                  <span className="price">{product.price} €</span>
                  <span className="rating">⭐ {product.rating}/5</span>
                </div>
                <p className="stock">✓ {product.stock} en stock</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}