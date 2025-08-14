const express = require('express');
const cors = require('cors');
const os = require('os');
const db = require('../server/models'); // Use models/index.js which has its own sequelize instance
const setupRoutes = require('../server/routes');

// Create Express application
function createServer(port = 3001) { // by default its 3001 but it can be changed in electron.js which it is
  const app = express();
  
  // Middleware
  app.use(cors()); // Enable CORS for all routes
  app.use(express.json()); // Parse JSON request bodies
  
  // Test database connection
  db.sequelize.authenticate()
    .then(() => console.log('Database connection has been established successfully.'))
    .catch(err => console.error('Unable to connect to the database:', err));
  
  // Basic route for testing
  app.get('/', (req, res) => {
    res.json({ message: 'Pi Hub API Server is running' });
  });
  
  // API route for system information
  app.get('/api/system-info', (req, res) => {
    try {
      const systemInfo = {
        cpuCores: os.cpus().length,
        cpuModel: os.cpus()[0].model,
        totalMemory: os.totalmem(),
        freeMemory: os.freemem(),
        platform: os.platform(),
        osType: os.type(),
        osRelease: os.release(),
        hostname: os.hostname(),
        uptime: os.uptime()
      };
      
      res.json(systemInfo);
    } catch (error) {
      res.status(500).json({ error: error.message || 'Failed to get system information' });
    }
  });
  
  // Setup API routes from the routes folder
  setupRoutes(app);
  
  // Error handling middleware
  app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  });
  
  // Start the server
  const server = app.listen(port, () => {
    console.log(`API Server listening on port ${port}`);
    
    // Sync database models with the database
    db.sequelize.sync()
      .then(() => {
        console.log('Database synced');
      })
      .catch(err => {
        console.error('Failed to sync database:', err);
      });
  });
  
  return { app, server };
}

module.exports = createServer;
