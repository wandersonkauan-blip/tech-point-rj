const db = require("../config/db");

const login = (req, res) => {
  const { email, senha } = req.body;

  const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?";

  db.query(sql, [email, senha], (err, results) => {
    if (err) {
      return res.status(500).json({ erro: "Erro no servidor" });
    }

    if (results.length === 0) {
      return res.status(401).json({ erro: "Email ou senha inválidos" });
    }

    res.json({
      mensagem: "Login realizado com sucesso",
      user: results[0]
    });
  });
};

module.exports = { login };