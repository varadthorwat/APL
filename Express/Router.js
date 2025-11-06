// routerExample.js
const express = require("express");
const app = express();
const router = express.Router();

// define routes
router.get("/home", (req, res) => res.send("Home Page"));
router.get("/about", (req, res) => res.send("About Page"));
router.get("/contact", (req, res) => res.send("Contact Page"));

// use router
app.use("/pages", router);

app.listen(3000, () => console.log("Router Example: http://localhost:3000/pages/home"));
