require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;

// Fix Mongoose buffering for connection issues
mongoose.set('bufferCommands', false);

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/api', (req, res) => {
  const state = mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected';
  res.json({ message: 'To-Do API is running! MongoDB: ' + state });
});

// Frontend fallback (after API routes)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('ERROR:', err);
  res.status(500).json({ 
    success: false, 
    message: err.message || 'Server error'
  });
});

// Start MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.log('💡 Start mongod service or update .env MONGO_URI');
  });

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Frontend: http://localhost:${PORT}`);
  console.log(`📱 API: http://localhost:${PORT}/api/tasks`);
  console.log(`🗄️ MongoDB URI:`, process.env.MONGO_URI ? 'Set' : 'Missing');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  mongoose.connection.close(() => {
    server.close(() => {
      console.log('Process terminated');
    });
  });
});
