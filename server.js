require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*", // Allow all origins for public access
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling'] // Support both WebSocket and polling
});

const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Middleware
app.use(cors({
  origin: true, // Allow all origins
  credentials: true
}));
app.use(express.json({ limit: '10mb' })); // Increase limit for potential future features
app.use(express.static(path.join(__dirname, 'public')));

// Trust proxy for production (Heroku, Railway, etc.)
if (isProduction) {
  app.set('trust proxy', 1);
}

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ttb-workout', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/workouts', require('./routes/workouts'));

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle step updates from client
  socket.on('step-update', (data) => {
    console.log(`Real-time update from ${data.userId}: ${data.steps} steps, ${data.calories?.toFixed(1)} cal, ${data.distance?.toFixed(2)} km`);
    // Broadcast to all clients or store in database
    socket.broadcast.emit('step-update', data);
  });

  // Handle real-time step tracking
  socket.on('start-step-tracking', (userId) => {
    socket.userId = userId;
    console.log(`User ${userId} started step tracking`);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});