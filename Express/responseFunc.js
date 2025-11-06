// responseFunctions.js
const express = require("express");
const app = express();

app.get("/resdemo", (req, res) => {
  res.status(200); // 1️⃣ set status
  res.set("Content-Type", "text/html"); // 2️⃣ set header
  res.cookie("user", "Varad"); // 3️⃣ set cookie
  res.append("X-Powered-By", "Node.js"); // 4️⃣ add header
  res.send("<h2>5️⃣ Response Sent Successfully!</h2>"); // 5️⃣ send response
});

app.listen(3000, () => console.log("Server running on http://localhost:3000/resdemo"));
