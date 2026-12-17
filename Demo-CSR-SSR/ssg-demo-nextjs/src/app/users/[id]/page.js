import Link from "next/link";
import { notFound } from "next/navigation";
import { users } from "@/lib/users";

// SSG : génère les 6 URLs /users/[id] au moment du build
export function generateStaticParams() {
  return users.map((user) => ({
    id: user.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const user = users.find((u) => u.id === id);

  if (!user) {
    return { title: "Utilisateur introuvable — NexShop" };
  }

  return {
    title: `${user.name} — NexShop`,
    description: `${user.role} à ${user.city}`,
  };
}

async function getBuildTime() {
  "use cache";
  return new Date().toLocaleString("fr-FR");
}

export default async function UserDetailPage({ params }) {
  const { id } = await params;
  const user = users.find((u) => u.id === id);

  if (!user) {
    notFound();
  }

  const buildTime = await getBuildTime();

  return (
    <main className="container section">
      <Link href="/users" className="back-link">
        ← Retour aux utilisateurs
      </Link>

      <div>
        <span className="build-badge">
          ⚡ Profil statique SSG — Généré au build le {buildTime}
        </span>
      </div>

      <article className="user-detail-card">
        <h1>{user.name}</h1>
        <p className="user-role">{user.role}</p>
        <p className="card-desc">{user.bio}</p>

        <div className="detail-meta">
          <span>Email : {user.email}</span>
          <span>Ville : {user.city}</span>
        </div>
      </article>
    </main>
  );
}