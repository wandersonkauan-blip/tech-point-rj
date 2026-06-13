const db = require("../config/db");

const register = (req, res) => {
  console.log("BODY RECEBIDO:", req.body);

  const { nome, email, senha } = req.body;

  const sql =
    "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";

  db.query(sql, [nome, email, senha], (err, result) => {
    if (err) {
      console.error("ERRO MYSQL:", err);
      return res.status(500).json({
        erro: "Erro ao cadastrar usuário"
      });
    }

    res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso!"
    });
  });
};

module.exports = { register };