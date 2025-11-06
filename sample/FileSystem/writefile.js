// writeFile.js
const fs = require("fs");

const content = "This text was written using Node.js fs module.";

fs.writeFile("output.txt", content, (err) => {
  if (err) {
    console.error("Error writing file:", err);
  } else {
    console.log("File written successfully!");
  }
});
