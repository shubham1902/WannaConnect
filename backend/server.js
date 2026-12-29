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
    origin: "http://localhost:5173 ",
    methods: ["GET", "POST"],
  },
});
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // 👉 Step 2: Listen for "chat_message" here and broadcast it out
  socket.on("chat_message", (msg) => {
    socket.broadcast.emit("chat_message", msg);
  });
});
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
