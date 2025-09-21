// seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const Candidate = require("./models/Candidate"); // ensure file exists & exports with module.exports

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/nubs_voting";

const candidates = [
  {
    name: "Victory Frank",
    level: "300L",
    category: "President",
    photo: "./client/public/president1.jpg",
  },
  {
    name: "Alex Brown",
    level: "200L",
    category: "Vice President",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "John Doe",
    level: "300L",
    category: "Treasurer",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Mary Jane",
    level: "400L",
    category: "Provost 1",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Alex Brown",
    level: "200L",
    category: "Public Relations Officer 1",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Alex Brown",
    level: "200L",
    category: "Public Relations Officer 1",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Alex Brown",
    level: "200L",
    category: "Public Relations Officer 1",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Sarah Lee",
    level: "300L",
    category: "Director of Welfare",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "John Doe",
    level: "300L",
    category: "Director of Welfare",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Mary Jane",
    level: "400L",
    category: "Director of Welfare",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Alex Brown",
    level: "200L",
    category: "Public Relations Officer 2",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Sarah Lee",
    level: "300L",
    category: "Director of Socials",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Sarah Lee",
    level: "300L",
    category: "Director of Socials",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Sarah Lee",
    level: "300L",
    category: "Director of Socials",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "John Doe",
    level: "300L",
    category: "Assistant Secretary",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Mary Jane",
    level: "400L",
    category: "Secretary",
    photo: "https://via.placeholder.com/150",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI, {});
    console.log("Connected to MongoDB");

    // sanity check
    if (!Candidate || typeof Candidate.deleteMany !== "function") {
      console.error(
        "Candidate is not a mongoose model. Check models/Candidate.js export."
      );
      process.exit(1);
    }

    await Candidate.deleteMany({});
    console.log("Cleared old candidates");

    await Candidate.insertMany(candidates);
    console.log("Inserted new candidates");

    await mongoose.disconnect();
    console.log("Done");
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
}

seed();
