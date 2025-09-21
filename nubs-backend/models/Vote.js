const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  location: { type: String, required: true },
  selections: {
    type: Map,
    of: String,
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Vote", voteSchema);
