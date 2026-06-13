const db = require("../config/db");

const criarAgendamento = (req, res) => {
    console.log("AGENDAMENTO RECEBIDO:", req.body);
    
  const {
    nomeCliente,
    telefone,
    data,
    tipoServico,
    descricaoProblema
  } = req.body;

  const sql = `
    INSERT INTO agendamentos
    (
      nome_cliente,
      telefone,
      data_agendamento,
      tipo_servico,
      descricao_problema
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      nomeCliente,
      telefone,
      data,
      tipoServico,
      descricaoProblema
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          erro: "Erro ao criar agendamento"
        });
      }

      res.json({
        mensagem: "Agendamento criado com sucesso"
      });
    }
  );
};

module.exports = {
  criarAgendamento
};