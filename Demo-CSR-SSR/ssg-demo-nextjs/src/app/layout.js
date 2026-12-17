import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "NexShop — Démo SSG",
  description: "Démonstration du Static Site Generation (SSG) avec Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              🛒 NexShop
            </Link>
            <nav className="nav-links">
              <Link href="/">Produits</Link>
              <Link href="/users">Utilisateurs</Link>
            </nav>
          </div>
        </header>

        <div className="page-content">{children}</div>

        <footer className="site-footer">
          <div className="container">
            <p>NexShop - Démonstration SSG avec Next.js © 2026</p>
          </div>
        </footer>
      </body>
    </html>
  );
}