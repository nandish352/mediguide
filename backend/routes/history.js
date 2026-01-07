const express = require("express");
const router = express.Router();

const historyStore = {}; // { userId: [ {role, content, time} ] }

router.post("/save", (req, res) => {
  const { userId, role, content } = req.body;
  if (!historyStore[userId]) historyStore[userId] = [];
  historyStore[userId].push({ role, content, time: Date.now() });
  res.json({ ok: true });
});

router.get("/:userId", (req, res) => {
  res.json(historyStore[req.params.userId] || []);
});

module.exports = router;
