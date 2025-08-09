const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const seedRoutes = require('./routes/seed');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/seed', seedRoutes); // run once to create admin

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 3004, () => {
      console.log(`✅ Server running on port ${process.env.PORT || 3004}`);
      console.log("✅ Connected to MongoDB");
    });
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));
