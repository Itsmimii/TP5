const http = require("http");
const fs = require("fs");
const server = http.createServer((req, res) => {
  fs.readFile("message.txt", "utf-8", (err, data) => {
    if (err) {
      // Erreur = renvoyer un code HTTP 500
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Erreur interne : impossible de lire le fichier.");
    }
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(data);
  });
});

server.listen(8080, () => {
  console.log("Serveur démarré sur http://localhost:8080");
});
