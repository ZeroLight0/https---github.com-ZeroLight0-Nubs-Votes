const express = require("express");
const Vote = require("../models/Vote");

const router = express.Router();

// POST a new vote
router.post("/", async (req, res) => {
  try {
    const { fullName, location, selections } = req.body;

    if (!fullName || !location || !selections) {
      return res.status(400).json({
        message: "Full name, location, and at least one selection are required",
      });
      console.log("okay 11111");
    }

    // Save selections directly (no conversion)
    const vote = new Vote({ fullName, location, selections });
    await vote.save();

    res.status(201).json({ message: "Vote submitted successfully", vote });
  } catch (err) {
    res.status(500).json({ message: "Error submitting", error: err.message });
  }
});

// GET all votes
router.get("/", async (req, res) => {
  try {
    const votes = await Vote.find();
    res.json(votes);
  } catch (err) {
    res.status(500).json({ message: "Error fetching votes", error: err });
  }
});

// GET results
router.get("/results", async (req, res) => {
  try {
    const votes = await Vote.find();

    const results = {};

    votes.forEach((vote) => {
      for (const [category, candidateId] of Object.entries(vote.selections)) {
        if (!results[category]) results[category] = {};
        if (!results[category][candidateId]) results[category][candidateId] = 0;
        results[category][candidateId] += 1;
      }
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Error fetching results", error: err.message });
  }
});

module.exports = router;
