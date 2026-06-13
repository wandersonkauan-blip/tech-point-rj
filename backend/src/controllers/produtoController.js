const db = require("../config/db");

const listarProdutos = (req, res) => {
  const sql = "SELECT * FROM produtos";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        erro: "Erro ao buscar produtos"
      });
    }

    res.json(results);
  });
};

module.exports = { listarProdutos };