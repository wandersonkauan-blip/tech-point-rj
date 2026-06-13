const express = require("express");
const router = express.Router();

const {
  adicionarCarrinho
} = require("../controllers/carrinhoController");

router.post("/", adicionarCarrinho);

module.exports = router;