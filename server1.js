const express = require("express");
const app = express();

app.use(express.json());

// POST API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if(username === "admin" && password === "123"){
    res.json({ message: "Login Success" });
  } else {
    res.json({ message: "Invalid Login" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
