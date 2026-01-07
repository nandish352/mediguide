const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  conversationId: String,
  role: String, // user | assistant | image
  content: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Message", MessageSchema);
