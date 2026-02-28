import api from "./api";

export const startGame = () => {
  return api.post("/game/start");
};

export const guess = (sessionId, answer) => {
  return api.post("/game/guess", { sessionId, answer });
};
