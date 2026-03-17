const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();

// Create HTTP server
const httpServer = createServer(app);

// Attach Socket.io with CORS
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173", // Vite uses 5173
    methods: ["GET", "POST"]
  }
});

// Socket.io events
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Keep all your existing REST API routes unchanged

// Replace app.listen with httpServer.listen
httpServer.listen(5000, () => {
  console.log('Server running on port 5000');
});