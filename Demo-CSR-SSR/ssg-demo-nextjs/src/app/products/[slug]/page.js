import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

// SSG : génère les 10 URLs /products/[slug] au moment du build
export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// SSG : génère les balises <meta> SEO pour chaque fiche produit
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return { title: "Produit non trouvé — NexShop" };
  }

  return {
    title: `${product.name} — NexShop`,
    description: product.description,
  };
}
async function getBuildTime() {
  "use cache";
  return new Date().toLocaleString("fr-FR");
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

const buildTime = await getBuildTime();

  return (
    <main className="container section">
      <Link href="/" className="back-link">
        ← Retour aux produits
      </Link>

      <div>
        <span className="build-badge">
          ⚡ Page statique SSG — Générée au build le {buildTime}
        </span>
      </div>

      <article className="detail-card">
        <img
          src={product.image}
          alt={product.name}
          className="detail-image"
        />
        <div className="detail-body">
          <span className="category-label">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">{product.price} €</p>
          <p className="card-desc">{product.description}</p>

          <h2>Caractéristiques</h2>
          <ul className="features-list">
            {product.features.map((feature) => (
              <li key={feature}>✓ {feature}</li>
            ))}
          </ul>

          <div className="detail-meta">
            <span>Note : ⭐ {product.rating}/5</span>
            <span>Stock : {product.stock} unités</span>
          </div>
        </div>
      </article>
    </main>
  );
}