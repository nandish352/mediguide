const express = require("express");
const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

const router = express.Router();

/* ---------------- CREATE CONVERSATION ---------------- */
router.post("/new", async (req, res) => {
  try {
    const convo = await Conversation.create({
      userId: req.body.userId,
      title: "New Conversation",
    });

    res.json(convo);
  } catch (err) {
    res.status(500).json({ error: "Failed to create conversation" });
  }
});

/* ---------------- GET MESSAGES OF A CONVERSATION ---------------- */
/* 🔴 MUST COME BEFORE `/:userId` */
router.get("/messages/:conversationId", async (req, res) => {
  try {
    const messages = await Message.find({
      conversationId: req.params.conversationId,
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

/* ---------------- DELETE CONVERSATION ---------------- */
router.delete("/:conversationId", async (req, res) => {
  try {
    const { conversationId } = req.params;

    await Message.deleteMany({ conversationId });
    await Conversation.findByIdAndDelete(conversationId);

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete conversation" });
  }
});

/* ---------------- GET ALL CONVERSATIONS (SIDEBAR) ---------------- */
/* 🔴 MUST BE LAST */
router.get("/:userId", async (req, res) => {
  try {
    const convos = await Conversation.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(convos);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch conversations" });
  }
});

module.exports = router;
