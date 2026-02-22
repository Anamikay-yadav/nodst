const express = require("express");
const os = require("os");
const cors = require("cors");

const app = express();
app.use(cors());

// Memory Route (Total + Free)
app.get("/memory", (req, res) => {
  res.json({
    totalMemory: os.totalmem(),
    freeMemory: os.freemem()
  });
});

// Users Route
app.get("/users", (req, res) => {
  res.json(os.userInfo());
});

// CPU Route
app.get("/cpu", (req, res) => {
  res.json({
    architecture: os.arch()
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
