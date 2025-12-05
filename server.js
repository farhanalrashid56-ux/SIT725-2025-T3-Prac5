const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");
const Movie = require("./models/Movie");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movieLibraryDB";

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB error:", err));

// Routes
app.get("/api/movies", async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch {
    res.status(500).json({ error: "Failed fetching movies" });
  }
});

app.post("/api/movies", async (req, res) => {
  try {
    const movie = new Movie(req.body);
    const saved = await movie.save();
    res.status(201).json(saved);
  } catch {
    res.status(500).json({ error: "Failed creating movie" });
  }
});

app.put("/api/movies/:id", async (req, res) => {
  try {
    const updated = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Failed updating movie" });
  }
});

app.delete("/api/movies/:id", async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ error: "Failed deleting movie" });
  }
});

// Serve frontend
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


app.listen(3000, () => console.log("Server running on http://localhost:3000"));
