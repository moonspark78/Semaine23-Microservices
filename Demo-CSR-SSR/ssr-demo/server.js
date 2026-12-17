// 1. On importe Express
import express from "express";

// 2. On crée l'application
const app = express();
const PORT = 3000;

// 3. On définit la route principale "/"
app.get("/", async (req, res) => {
  try {
    // 4. Le SERVEUR fetche les données (pas le navigateur)
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    // 5. Le serveur construit le HTML complet
    const html = `
      <!DOCTYPE html>
      <html lang="fr">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>SSR Demo</title>
          <style>
            body { font-family: sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; }
            .user-card { border-bottom: 1px solid #e5e7eb; padding: 0.75rem 0; }
            small { display: block; color: #555; }
          </style>
        </head>
        <body>
          <main>
            <h1>Server-Side Rendering (SSR)</h1>
            <p>Données déjà intégrées dans le HTML !</p>
            <h2>Liste des utilisateurs</h2>
            ${users
              .map(
                (user) => `
              <div class="user-card">
                <strong>${user.name}</strong> — ${user.email}
                <small>Ville : ${user.address.city} | Société : ${user.company.name}</small>
              </div>
            `
              )
              .join("")}
          </main>
        </body>
      </html>
    `;

    // 6. On envoie le HTML complet au navigateur
    res.send(html);
  } catch (error) {
    res.status(500).send("<h1>Erreur serveur</h1>");
  }
});

// 7. On démarre le serveur
app.listen(PORT, () => {
  console.log(`SSR : http://localhost:${PORT}`);
});