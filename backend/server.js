const express = require("express");
const cors = require("cors");

/* ---------- DB CONNECTION (FIRST) ---------- */
require("./db");

const app = express();

/* ---------- MIDDLEWARE ---------- */
app.use(cors());
app.use(express.json());

/* ---------- ROUTES ---------- */
const analyzeRoute = require("./routes/analyze");
const chatRoute = require("./routes/chat");
const historyRoute = require("./routes/history");
const conversationRoute = require("./routes/conversation");
const messageRoute = require("./routes/message");

app.use("/analyze", analyzeRoute);
app.use("/chat", chatRoute);
app.use("/history", historyRoute);
app.use("/conversation", conversationRoute);
app.use("/message", messageRoute);

/* ---------- HEALTH CHECK ---------- */
app.get("/health", (req, res) => {
  res.json({ status: "Backend running successfully" });
});

/* ---------- GLOBAL ERROR HANDLER ---------- */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Something went wrong on the server"
  });
});

/* ---------- SERVER ---------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
