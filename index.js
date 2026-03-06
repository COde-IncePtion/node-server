const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const userRoutes = require('./routes/users');
const serverSentRoutes = require('./routes/server-sent-events');

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Node.js Ashish Server!',
    endpoints: {
      root: '/',
      users: '/users'
    }
  });
});

// User routes
app.use('/users', userRoutes);
app.use('/server-sent-events-stream', serverSentRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;

