const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobportal', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.log('MongoDB connection error:', err));

// Import Routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const jobRoutes = require('./routes/jobs');
const applicationRoutes = require('./routes/applications');
const profileRoutes = require('./routes/profile');
const chatRoutes = require('./routes/chat');
const interviewRoutes = require('./routes/interview');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/interview', interviewRoutes);

// Socket.IO for real-time chat and video calls
const users = {};

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // User joins with their ID
  socket.on('user-join', (userId) => {
    users[userId] = socket.id;
    console.log(`User ${userId} connected with socket ${socket.id}`);
  });

  // Send message
  socket.on('send-message', (data) => {
    const { to, from, message, timestamp } = data;
    const receiverSocketId = users[to];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('receive-message', {
        from,
        message,
        timestamp,
        type: 'text'
      });
    }
  });

  // Video call signaling
  socket.on('call-user', (data) => {
    const { to, from, signal, name } = data;
    const receiverSocketId = users[to];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('incoming-call', {
        from,
        signal,
        name
      });
    }
  });

  socket.on('answer-call', (data) => {
    const { to, signal } = data;
    const receiverSocketId = users[to];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('call-answered', { signal });
    }
  });

  socket.on('end-call', (data) => {
    const { to } = data;
    const receiverSocketId = users[to];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('call-ended');
    }
  });

  socket.on('disconnect', () => {
    for (let userId in users) {
      if (users[userId] === socket.id) {
        delete users[userId];
        console.log(`User ${userId} disconnected`);
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});