const express = require("express");
const multer = require("multer");
const fs = require("fs");
const router = express.Router();

/* ---------- MULTER CONFIG ---------- */
const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new Error("Only images allowed"));
    }
    cb(null, true);
  },
});

/* ---------- POST /analyze ---------- */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        summary: "No image received.",
        voiceText: "No image received. Please try again.",
      });
    }

    /* -------- TEMP MOCK AI RESPONSE -------- */
    // 🔜 Replace this block with your friend's AI API call

    const mockResponse = {
      summary:
        "This medicine is Paracetamol. Take one tablet after food. Do not exceed three tablets in a day.",
      voiceText:
        "This medicine is Paracetamol. Take one tablet after food. Do not exceed three tablets in a day.",
    };

    /* -------- CLEANUP FILE -------- */
    fs.unlink(req.file.path, () => {});

    return res.json(mockResponse);
  } catch (err) {
    return res.status(500).json({
      summary: "Error analyzing medicine.",
      voiceText: "Error analyzing medicine. Please try again.",
    });
  }
});

module.exports = router;
