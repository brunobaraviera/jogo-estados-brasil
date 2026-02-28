const mongoose = require("mongoose");

const GameSessionSchema = new mongoose.Schema(
  {
    stateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },
    attempts: {
      type: Number,
      default: 0,
    },
    score: {
      type: Number,
      default: 0,
    },
    currentHintIndex: {
      type: Number,
      default: 0,
    },
    finished: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("GameSession", GameSessionSchema);
