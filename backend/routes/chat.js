const express = require("express");
const jwt = require("jsonwebtoken");
const Conversation = require("../models/Conversation");
const { SECRET } = require("./auth");

const router = express.Router();

router.post("/", async (req, res) => {
  const decoded = jwt.verify(req.headers.authorization, SECRET);

  // AI handled externally (placeholder)
  const answer = "Explanation generated using AI API";

  await Conversation.create({
    userId: decoded.id,
    question: req.body.question,
    answer
  });

  res.json({ answer });
});

module.exports = router;
