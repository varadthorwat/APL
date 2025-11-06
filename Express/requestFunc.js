// requestFunctions.js
const express = require("express");
const app = express();

app.get("/info", (req, res) => {
  console.log("1️⃣ URL:", req.url);
  console.log("2️⃣ Method:", req.method);
  console.log("3️⃣ Query:", req.query);
  console.log("4️⃣ Headers:", req.headers);
  console.log("5️⃣ IP Address:", req.ip);

  res.send("Check console for Request Object details!");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000/info"));
