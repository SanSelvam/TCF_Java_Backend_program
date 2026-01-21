const express = require("express");
const app = express();

// middleware (body read panna)
app.use(express.json());

// home route
app.get("/", (req, res) => {
  res.send("Backend Server Running");
});

// simple API
app.get("/api/user", (req, res) => {
  res.json({
    name: "Santhu",
    role: "Backend Beginner"
  });
});

// start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
