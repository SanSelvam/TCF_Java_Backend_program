const express = require("express");
const app = express();

app.use(express.json());

let users = [];

app.post("/add", (req, res) => {
  users.push(req.body.name);
  res.send("User Added");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(3000, () => console.log("CRUD server running"));
