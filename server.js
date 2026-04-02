const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.post("/login", (req, res) => {
  const { name, email, photo } = req.body;

  const token = jwt.sign(
    { name, email, photo },
    "secret123",
    { expiresIn: "1d" }
  );

  res.json({ token });
});

// ✅ ADD THIS
app.get("/verify", (req, res) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  try {
    const decoded = jwt.verify(token, "secret123");
    res.json({ user: decoded });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
