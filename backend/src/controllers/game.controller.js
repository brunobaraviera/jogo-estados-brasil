const State = require("../models/State");
const GameSession = require("../models/GameSession");
const normalize = require("../utils/normalize");

const startGame = async (req, res) => {
  try {
    const states = await State.find();

    if (states.length === 0) {
      return res.status(400).json({ message: "Nenhum estado cadastrado" });
    }

    const randomIndex = Math.floor(Math.random() * states.length);
    const randomState = states[randomIndex];

    const session = await GameSession.create({
      stateId: randomState._id,
      currentHintIndex: 0,
    });

    const firstHint = randomState.hints.find((h) => h.order === 1);

    res.json({
      sessionId: session._id,
      hint: firstHint.text,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao iniciar o jogo" });
  }
};

const guess = async (req, res) => {
  try {
    const { sessionId, answer } = req.body;

    const session = await GameSession.findById(sessionId);
    if (!session || session.finished) {
      return res.status(400).json({ message: "Sessão inválida ou finalizada" });
    }

    const state = await State.findById(session.stateId);

    const normalizedAnswer = normalize(answer);
    const normalizedCorrect = normalize(state.name);

    if (normalizedAnswer === normalizedCorrect) {
      const score = 100 - session.attempts * 20;

      session.score = score;
      session.finished = true;
      await session.save();

      return res.json({
        correct: true,
        message: "Você acertou!",
        score,
      });
    }

    session.attempts += 1;
    session.currentHintIndex += 1;

    if (session.currentHintIndex >= 5) {
      session.finished = true;
      await session.save();

      return res.json({
        correct: false,
        message: `Fim de jogo! O estado era ${state.name}.`,
        score: 0,
      });
    }

    await session.save();

    const nextHint = state.hints.find(
      (h) => h.order === session.currentHintIndex + 1,
    );

    return res.json({
      correct: false,
      message: "Resposta incorreta. Tente novamente.",
      nextHint: nextHint.text,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao processar resposta" });
  }
};

module.exports = { startGame, guess };
