const express = require("express");
const cors = require("cors");
require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ THIS LINE IS REQUIRED TO VIEW IMAGES
app.use("/uploads", express.static("uploads"));

const auth = require("./routes/auth");

app.use("/auth", auth.router);
app.use("/chat", require("./routes/chat"));
app.use("/history", require("./routes/history"));
app.use("/upload", require("./routes/upload"));

app.listen(5000, () => console.log("Backend running on 5000"));
