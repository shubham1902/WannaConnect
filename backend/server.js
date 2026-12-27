const express = require('express');
const http = require('http');
const bodyParser = require('body-parser');
const cors = require('cors');
const port = 3000;
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // 👉 Step 2: Listen for "chat_message" here and broadcast it out
  socket.on("chat_message", (msg) => {
    io.emit("chat_message", msg);
  });
});
server.listen(3000, () => {
  console.log("Server running on port 3000");
});