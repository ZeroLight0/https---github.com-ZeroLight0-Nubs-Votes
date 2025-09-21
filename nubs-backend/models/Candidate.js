const mongoose = require("mongoose");

const CandidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, required: true },
  category: { type: String, required: true },
  photo: { type: String, required: true },
});

module.exports = mongoose.model("Candidate", CandidateSchema);
