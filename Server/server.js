require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { AppError } = require('./utils/errorHandler');
const authRoutes = require('./routes/userRoutes.js');
const instituteRoutes = require('./routes/instituteRoutes.js');
const submissionRoutes = require('./routes/submissionRoutes.js');
const configRoutes = require('./routes/configRoutes.js');
const sectionCRoutes = require('./routes/sectionCRoutes.js');
const sectionDRoutes = require('./routes/SectionDRoutes.js');
const sectionERoutes = require('./routes/SectionERoutes.js');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'], // Allow both Vite and Create React App origins
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/institution', instituteRoutes);
app.use('/api/submit', submissionRoutes);
app.use('/api/submit', sectionCRoutes);
app.use('/api/submit', sectionDRoutes);
app.use('/api/submit', sectionERoutes);
app.use('/api/config', configRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ status: 'fail', error: 'Not Found' });
});

// Global error handler
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(statusCode).json({ status: 'error', error: message });
});