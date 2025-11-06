// getMethod.js
const express = require("express");
const app = express();

app.get("/user", (req, res) => {
  res.send("GET Request Received: Welcome User!");
});

app.listen(3000, () => console.log("Server running at http://localhost:3000/user"));
