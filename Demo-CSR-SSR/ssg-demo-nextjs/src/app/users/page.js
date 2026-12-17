import Link from "next/link";
import { users } from "@/lib/users";

export const metadata = {
  title: "Utilisateurs — NexShop",
  description: "Liste des utilisateurs pré-rendue statiquement (SSG).",
};

export default function UsersPage() {
  return (
    <main className="container section">
      <h1>Nos utilisateurs</h1>
      <p className="card-desc" style={{ marginTop: "0.5rem" }}>
        Liste pré-générée statiquement au moment du build (SSG).
      </p>

      <div className="users-grid">
        {users.map((user) => (
          <Link key={user.id} href={`/users/${user.id}`} className="user-card">
            <h2>{user.name}</h2>
            <p className="user-role">{user.role}</p>
            <p className="card-desc">{user.email}</p>
            <span className="category-label">{user.city}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}