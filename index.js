// Repositório fictício do teste F3 do Dash4Sec. Este trecho é vulnerável DE PROPÓSITO
// (XSS refletido), para a varredura de código (CodeQL) ter um alerta. Não use.
const express = require("express");

const app = express();

app.get("/ola", (req, res) => {
  res.send("<p>Olá, " + req.query.nome + "</p>");
});

app.listen(3000);
