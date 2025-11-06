// fsFunctions.js
const fs = require("fs");

// 1. Write to a file
fs.writeFileSync("demo.txt", "Hello File System!");

// 2. Read from a file
const data = fs.readFileSync("demo.txt", "utf8");
console.log("Read:", data);

// 3. Append data
fs.appendFileSync("demo.txt", "\nAppended text.");
console.log("Data appended.");

// 4. Rename the file
fs.renameSync("demo.txt", "renamed.txt");
console.log("File renamed.");

// 5. Delete the file
fs.unlinkSync("renamed.txt");
console.log("File deleted.");
