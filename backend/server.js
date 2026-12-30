require("dotenv").config();
const express = require('express');
const http = require('http');
const bodyParser = require('body-parser');
const cors = require('cors');
const port = 3000;
const { Server } = require("socket.io");
const app = express();
const mongoose = require("mongoose");
app.use(express.json());

const authRoutes = require('./routes/authRoute');
app.use('/api/auth', authRoutes);
const server = http.createServer(app);
const io = new Server(server ,{
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
const onlineUsers = {};

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // 👉 Step 2: Listen for "register_user" here and broadcast it out
  socket.on("register_user", (userId) => {
    onlineUsers[userId] = socket.id;
//  socket.broadcast.emit("user_registered", socket.id);
 });
  socket.on("send_message", (recipientId , message) => {
 const recipientSocketId = onlineUsers[recipientId];
  if (recipientSocketId) {
    io.to(recipientSocketId).emit("receive_message", message);
  }
  else {
    console.log(`User with ID ${recipientId} is not online.`);
  }
//  socket.broadcast.emit("user_registered", socket.id);
 });
 socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
    // Remove the user from the onlineUsers object
    for (const [userId, socketId] of Object.entries(onlineUsers)) {
      if (socketId === socket.id) {
        delete onlineUsers[userId];
        break;
      }
    }
});
})
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // stops the app if DB fails
  }
};
connectDB();
