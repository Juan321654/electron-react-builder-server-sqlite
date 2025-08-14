const { getDatabaseFilePath } = require('../utils/paths');

module.exports = {
  "development": {
    "dialect": "sqlite",
    "storage": getDatabaseFilePath('development.sqlite'),
    "logging": console.log
  },
  "test": {
    "dialect": "sqlite",
    "storage": getDatabaseFilePath('test.sqlite'),
    "logging": false
  },
  "production": {
    "dialect": "sqlite",
    "storage": getDatabaseFilePath('production.sqlite'),
    "logging": false
  }
}
