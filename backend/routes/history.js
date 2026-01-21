const express = require("express");
const jwt = require("jsonwebtoken");
const Conversation = require("../models/Conversation");
const { SECRET } = require("./auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json([]);

    const decoded = jwt.verify(token, SECRET);

    const history = await Conversation.find({
      userId: decoded.id
    }).sort({ createdAt: -1 }); // newest first

    res.json(history);
  } catch (err) {
    res.status(500).json([]);
  }
});

module.exports = router;
