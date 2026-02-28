const express = require("express");
const router = express.Router();
const { startGame, guess } = require("../controllers/game.controller");

router.post("/start", startGame);
router.post("/guess", guess);

module.exports = router;
