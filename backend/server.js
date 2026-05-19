const express = require("express");
const path = require("path");

const app = express();

// 🔥 DB
require("./db");

// 🔥 JSON
app.use(express.json());

// 🔥 static
app.use(express.static(path.join(__dirname, "../frontend")));

// 🔥 auth API
app.use("/api/auth", require("./routes/auth"));

// 🔥 models API
app.use("/api/models", require("./routes/models"));

// 🔥 pages
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/register.html"));
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});