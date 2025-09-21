require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const candidateRoutes = require("./routes/candidates");
const voteRoutes = require("./routes/votes");

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/nubs_voting";
const TRUSTED_ORIGIN = process.env.TRUSTED_ORIGIN || "*";

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, {});

    const app = express();

    // Security middlewares
    app.use(helmet());
    app.use(express.json({ limit: "100kb" }));
    app.use(express.urlencoded({ extended: true }));

    app.use(
      cors({
        origin: TRUSTED_ORIGIN,
        methods: ["GET", "POST", "OPTIONS"],
        allowedHeaders: ["Content-Type", "X-API-KEY"],
      })
    );

    // Rate limiting
    const limiter = rateLimit({
      windowMs: 60 * 1000, // 1 min
      max: 60,
      standardHeaders: true,
      legacyHeaders: false,
    });
    app.use(limiter);

    // Routes
    app.use("/api/candidates", candidateRoutes);
    app.use("/api/votes", voteRoutes);

    app.get("/", (req, res) => res.send("NUBS Voting API"));

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
