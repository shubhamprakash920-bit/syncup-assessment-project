const { Router } = require("express");
const { pool } = require("./db");
const redis = require("./redis");

const router = Router();
const CACHE_KEY = "feeds";
const CACHE_TTL = 60; // seconds

router.get("/feed", async (req, res) => {
  try {
    const cached = await redis.get(CACHE_KEY);
    if (cached) {
      return res.json({ source: "cache", data: JSON.parse(cached) });
    }

    const { rows } = await pool.query(
      "SELECT * FROM feeds ORDER BY created_at DESC"
    );
    await redis.setex(CACHE_KEY, CACHE_TTL, JSON.stringify(rows));
    res.json({ source: "db", data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch feeds" });
  }
});

router.post("/feed", async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }

  try {
    const { rows } = await pool.query(
      "INSERT INTO feeds (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );
    const newFeed = rows[0];

    // Invalidate cache so next GET fetches fresh data
    await redis.del(CACHE_KEY);

    // Emit realtime event — io is attached in index.js
    const io = req.app.get("io");
    io.emit("new_feed", newFeed);

    res.status(201).json(newFeed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create feed" });
  }
});

module.exports = router;
