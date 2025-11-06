// netFunctions.js
const net = require("net");

// 1️⃣ create server
const server = net.createServer((socket) => {
  console.log("Client connected");

  // 2️⃣ data event
  socket.on("data", (data) => {
    console.log("3️⃣ Received:", data.toString());
    socket.write("4️⃣ Echo: " + data);
  });

  // 5️⃣ client disconnect
  socket.on("end", () => console.log("Client disconnected"));
});

server.listen(4000, () => console.log("Server running on port 4000"));
