const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123", // ton mot de passe MySQL root
  database: "artisansDB"
});

db.connect(err => {
  if (err) console.log("Erreur de connexion à MySQL :", err);
  else console.log("Connecté à MySQL !");
});


app.get("/api/artisans", (req, res) => {
  db.query("SELECT * FROM artisans", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.listen(5000, () => {
  console.log("Serveur backend lancé sur http://localhost:5000");
});