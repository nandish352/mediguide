const express = require("express");
const Message = require("../models/Message");
const router = express.Router();

router.post("/save", async (req, res) => {
  const { conversationId, role, content } = req.body;

  await Message.create({
    conversationId,
    role,
    content
  });

  res.json({ ok: true });
});

module.exports = router;
