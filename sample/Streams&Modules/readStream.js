// readStream.js
const fs = require("fs");

const reader = fs.createReadStream("input.txt", "utf8");

reader.on("data", (chunk) => {
  console.log("Received chunk:\n", chunk);
});

reader.on("end", () => {
  console.log("File reading completed!");
});

reader.on("error", (err) => {
  console.error("Error:", err);
});
