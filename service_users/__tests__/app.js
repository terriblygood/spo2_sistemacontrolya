process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/systema_kontrola_dev';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
process.env.PORT = process.env.PORT || 3001;

const express = require('express');
const cors = require('cors');
const userRoutes = require('../src/routes/userRoutes');
const { errorHandler } = require('../src/middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/v1/users', userRoutes);
app.use(errorHandler);

module.exports = app;
