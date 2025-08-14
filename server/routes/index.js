const express = require('express');
const userRoutes = require('./userRoutes');

function setupRoutes(app) {
  // API Routes
  const apiRouter = express.Router();
  
  // Use user routes
  apiRouter.use('/users', userRoutes);
  
  // Mount API router
  app.use('/api', apiRouter);
}

module.exports = setupRoutes;
