// putMethod.js
const express = require("express");
const app = express();
app.use(express.json());

app.put("/update", (req, res) => {
  const { id, name } = req.body;
  res.send(`PUT Request: Updated ID ${id} with name ${name}`);
});

app.listen(3000, () => console.log("Server running at http://localhost:3000/update"));
