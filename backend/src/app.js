const express = require("express");
const cors = require("cors");
const gameRoutes = require("./routes/game.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/game", gameRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Brasil em 5 Dicas rodando" });
});

const State = require("./models/State");

app.get("/states", async (req, res) => {
  const states = await State.find();
  res.json(states);
});

module.exports = app;
