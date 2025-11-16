const http = require("http");

// Récupérer le port depuis la ligne de commande ou mettre 4000 par défaut
const port = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(`Bonjour depuis le serveur Node.js sur le port ${port} !`);
});

server.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
