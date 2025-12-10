const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());                 // liberado para testes locais
app.use(express.json());

app.get("/login", (req, res) => res.json({ ok: true, ts: Date.now() }));

app.listen(5000, () => console.log("API rodando em http://localhost:5000/login"));