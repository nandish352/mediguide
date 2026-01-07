const express = require("express");
const router = express.Router();

/**
 * POST /chat
 * body: { userId, message, context }
 */
router.post("/", async (req, res) => {
  const { message } = req.body;

  // TEMP mock (replace with your friend's AI later)
  const reply =
    "For this medicine, take it after food. If symptoms continue, consult a doctor.";

  res.json({
    reply,
    voiceText: reply
  });
});

module.exports = router;
