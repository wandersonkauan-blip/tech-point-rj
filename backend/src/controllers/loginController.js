const db = require("../config/db");

const login = (req, res) => {
  console.log("LOGIN RECEBIDO:", req.body);

  const { email, senha } = req.body;

  const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?";

  db.query(sql, [email, senha], (err, results) => {
    if (err) {
      return res.status(500).json({
        erro: "Erro no servidor"
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        erro: "Email ou senha inválidos"
      });
    }

    return res.status(200).json({
      mensagem: "Login realizado com sucesso",
      usuario: results[0]
    });
  });
};

module.exports = { login };