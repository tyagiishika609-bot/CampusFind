
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Image Upload Folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const authRoutes = require('./routes/authRoutes');
const lostItemRoutes = require('./routes/lostItemRoutes');
const foundItemRoutes = require('./routes/foundItemRoutes');
const claimRoutes = require('./routes/claimRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/lost-items', lostItemRoutes);
app.use('/api/found-items', foundItemRoutes);
app.use('/api/claims', claimRoutes);
app.use('/api/admin', adminRoutes);

// Home Route
app.get('/', (req, res) => {
  res.send('CampusFind Backend Server is Running!');
});

// MongoDB Connection and Server Start
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 15000,
  family: 4
})
.then(() => {
  console.log('MongoDB Connected Successfully!');

  app.listen(PORT, () => {
    console.log(`CampusFind server running on port ${PORT}`);
  });
})
.catch((error) => {
  console.error('MongoDB Connection Error:', error.message);
});

mongoose.connection.on('error', (error) => {
  console.error('MongoDB Runtime Error:', error.message);
});
