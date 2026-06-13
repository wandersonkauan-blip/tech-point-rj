const express = require("express");
const router = express.Router();

const {
  criarAgendamento
} = require("../controllers/agendamentoController");

router.post("/", criarAgendamento);

module.exports = router;