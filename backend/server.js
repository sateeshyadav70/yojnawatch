const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Create HTTP server and attach Socket.io for realtime
const http = require('http');
const { Server } = require('socket.io');

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT']
  }
});

// Make io available to routes/controllers via app.set
app.set('io', io);

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
  });
});

// Make uploads folder public
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health endpoint for quick checks
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Connect DB
connectDB();

// Routes
app.use('/api/funds', require('./routes/fundsRoutes'));
app.use('/api/schemes', require('./routes/schemesRoutes'));
app.use('/api/projects', require('./routes/projectsRoutes'));
app.use('/api/complaints', require('./routes/complaintsRoutes'));
app.use('/api/notices', require('./routes/noticesRoutes'));
app.use('/api/work-photos', require('./routes/workPhotosRoutes'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
