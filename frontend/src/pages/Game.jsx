import { useState } from "react";
import api from "../services/api";
import * as gameService from "../services/gameService";

const initialGameState = {
  sessionId: null,
  hint: "",
  message: "",
  score: null,
  attempts: 0,
  correct: null,
  finished: false,
};

function Game() {
  const [gameState, setGameState] = useState(initialGameState);
  const [answer, setAnswer] = useState("");

  const startGame = async () => {
    const response = await gameService.startGame();

    setGameState({
      ...initialGameState,
      sessionId: response.data.sessionId,
      hint: response.data.hint,
    });
  };

  const sendGuess = async () => {
    if (gameState.finished) return;
    const response = await gameService.guess(gameState.sessionId, answer);

    if (response.data.correct) {
      setGameState((prev) => ({
        ...prev,
        correct: true,
        message: response.data.message,
        score: response.data.score,
        hint: "",
        finished: true,
      }));
    } else {
      setGameState((prev) => ({
        ...prev,
        correct: false,
        message: response.data.message,
      }));

      if (response.data.score === 0 && !response.data.nextHint) {
        setGameState((prev) => ({
          ...prev,
          finished: true,
          hint: "",
        }));
      } else {
        setGameState((prev) => ({
          ...prev,
          attempts: Math.min(prev.attempts + 1, 5),
          hint: response.data.nextHint,
        }));
      }
    }
    setAnswer("");
  };

  const safeAttempts = Math.min(gameState.attempts, 5);
  const progressWidth = `${(safeAttempts / 5) * 100}%`;

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 to-indigo-700 flex item-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md transition-all">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Brasil em 5 Dicas
        </h1>

        {!gameState.sessionId && (
          <button
            onClick={startGame}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition cursor-pointer"
          >
            Iniciar Jogo
          </button>
        )}

        {gameState.hint && (
          <>
            <div className="mb-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-indigo-500 transition-all duration-300"
                  style={{ width: progressWidth }}
                ></div>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Tentativa {safeAttempts + 1 > 5 ? 5 : safeAttempts + 1} de 5
              </p>
            </div>

            <div className="mb-4">
              <p className="font-semibold text-gray-700">Dica:</p>
              <p className="text-gray-600">{gameState.hint}</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendGuess();
              }}
            >
              <input
                autoFocus
                type="text"
                disabled={gameState.finished}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Digite o estado"
                className={`w-full border border-gray-300 rounded-lg p-3 mb-3 ${gameState.finished ? "bg-gray-100 cursor-not-allowed" : ""} focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              />

              <button
                type="submit"
                disabled={gameState.finished}
                className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition cursor-pointer"
              >
                Enviar resposta
              </button>
            </form>
          </>
        )}

        {gameState.message && (
          <div
            className={`mt-4 p-3 rounded-lg text-center font-medium ${gameState.correct === true ? "bg-green-100 text-green-700" : gameState.correct === false ? "bg-red-100 text-red-700" : ""}`}
          >
            {gameState.message}
          </div>
        )}

        {gameState.finished && (
          <div className="mt-4 text-center">
            {gameState.score !== null && (
              <p className="text-xl font-bold text-gray-800">
                Pontuação: {gameState.score}
              </p>
            )}

            <button
              onClick={startGame}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition cursor-pointer"
            >
              Nova partida
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Game;
