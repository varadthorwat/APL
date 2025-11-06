// appUseExample.js
const express = require("express");
const app = express();

// middleware function
app.use((req, res, next) => {
  console.log(`Request URL: ${req.url}`);
  next(); // pass control to next handler
});

app.get("/", (req, res) => res.send("Welcome to Homepage"));
app.get("/about", (req, res) => res.send("About Page"));

app.listen(3000, () => console.log("Server running on http://localhost:3000/"));
