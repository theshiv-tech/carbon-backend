const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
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

// server start (KEEP AT END)
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});