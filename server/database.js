const { Sequelize } = require('sequelize');
const config = require('./config/database');
const { getDatabasePath } = require('./utils/paths');

// Ensure database directory exists
getDatabasePath();

// Get environment configuration
const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

// Create Sequelize instance
let sequelize;
if (dbConfig.dialect === 'sqlite') {
  sequelize = new Sequelize({
    dialect: dbConfig.dialect,
    storage: dbConfig.storage,
    logging: dbConfig.logging
  });
} else {
  sequelize = new Sequelize(
    dbConfig.database, 
    dbConfig.username, 
    dbConfig.password, 
    {
      host: dbConfig.host,
      dialect: dbConfig.dialect,
      logging: dbConfig.logging
    }
  );
}

// Test database connection
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

module.exports = {
  sequelize,
  testConnection,
  Sequelize
};
