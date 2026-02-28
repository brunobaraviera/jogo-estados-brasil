const mongoose = require("mongoose");

const HintSchema = new mongoose.Schema({
  order: Number,
  text: String,
});

const StateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  abbreviation: {
    type: String,
    required: true,
  },
  region: {
    type: String,
    required: true,
  },
  hints: [HintSchema],
});

module.exports = mongoose.model("State", StateSchema);
