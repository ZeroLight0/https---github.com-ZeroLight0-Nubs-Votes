const express = require("express");
const Candidate = require("../models/Candidate");

const router = express.Router();

// GET all candidates
router.get("/", async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ message: "Error fetching candidates", error: err });
  }
});

module.exports = router;
