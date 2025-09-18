// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// สร้าง API เวลา
app.get("/api/time", (req, res) => {
  const now = new Date();
  res.json({ currentTime: now.toLocaleTimeString() });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
