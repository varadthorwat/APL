// postMethod.js
const express = require("express");
const app = express();

app.use(express.json()); // to read JSON data

app.post("/register", (req, res) => {
  const { name, email } = req.body;
  res.send(`POST Received. Name: ${name}, Email: ${email}`);
});

app.listen(3000, () => console.log("Server running at http://localhost:3000/register"));
