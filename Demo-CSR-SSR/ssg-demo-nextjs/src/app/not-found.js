import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container not-found">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>La page que vous recherchez n&apos;existe pas sur NexShop.</p>
      <Link href="/" className="btn">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}