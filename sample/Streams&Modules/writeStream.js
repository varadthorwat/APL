// writeStream.js
const fs = require("fs");

const writer = fs.createWriteStream("outputStream.txt");

writer.write("This line is written using a writable stream.\n");
writer.write("Streams are efficient for handling large data.\n");
writer.end();

writer.on("finish", () => {
  console.log("Data written successfully!");
});
