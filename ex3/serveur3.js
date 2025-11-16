const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  fs.readFile("message.txt", "utf-8", (err, contenu) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(
        "<h1>Erreur 500</h1><p>Impossible de lire le fichier.</p>"
      );
    }

    const html = `
            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <title>Page générée par Node.js</title>
            </head>
            <body>
                <h1>Bienvenue sur mon serveur Node.js</h1>
                <p>${contenu}</p>
                <footer>
                    <p>— Créé par Oumaima</p>
                </footer>
            </body>
            </html>
        `;

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  });
});

server.listen(8080, () => {
  console.log("Serveur HTML sur http://localhost:8080");
});
