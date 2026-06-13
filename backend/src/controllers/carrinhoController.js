const db = require("../config/db");

const adicionarCarrinho = (req, res) => {
  const { produto_id, quantidade } = req.body;

  const sql =
    "INSERT INTO carrinho (produto_id, quantidade) VALUES (?, ?)";

  db.query(sql, [produto_id, quantidade], (err, result) => {
    if (err) {
      return res.status(500).json({
        erro: "Erro ao adicionar ao carrinho"
      });
    }

    res.json({
      mensagem: "Produto adicionado ao carrinho"
    });
  });
};

module.exports = {
  adicionarCarrinho
};