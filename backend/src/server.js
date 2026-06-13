const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const userRoutes = require("./routes/userRoutes");
const loginRoutes = require("./routes/loginRoutes");
const produtoRoutes = require("./routes/produtoRoutes");
const carrinhoRoutes = require("./routes/carrinhoRoutes");
const agendamentoRoutes = require("./routes/agendamentoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/auth", loginRoutes);
app.use("/api/produtos", produtoRoutes);
app.use("/api/carrinho", carrinhoRoutes);
app.use("/api/agendamentos", agendamentoRoutes);

app.get("/", (req, res) => {
  res.json({
    mensagem: "API Tech Point funcionando"
  });
});

app.get("/teste", (req, res) => {
  res.json({
    status: "API funcionando"
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});