const path = require('path');
const electron = require('electron');
const fs = require('fs');

/**
 * Get the base path for the application, handling both development and production builds
 * @returns {string} The absolute base path
 */
function getAppBasePath() {
  // Check if we're in an Electron environment
  if (process.versions && process.versions.electron) {
    // Get the app path from Electron
    const app = electron.app || (electron.remote && electron.remote.app);
    
    if (app) {
      // In packaged app, use the app path
      if (app.isPackaged) {
        // For Windows: app.getAppPath() points to the asar file, go up to the parent directory
        return path.dirname(app.getAppPath());
      } else {
        // In development, use the current directory
        return process.cwd();
      }
    }
  }
  
  // Fallback to the current directory if not in Electron
  return process.cwd();
}

/**
 * Get the database directory path, ensuring it exists
 * @returns {string} The absolute path to the database directory
 */
function getDatabasePath() {
  const basePath = getAppBasePath();
  const dbPath = path.join(basePath, 'database');
  
  // Create the directory if it doesn't exist
  if (!fs.existsSync(dbPath)) {
    try {
      fs.mkdirSync(dbPath, { recursive: true });
    } catch (err) {
      console.error('Failed to create database directory:', err);
      // Fallback to a temp directory if creation fails
      return path.join(require('os').tmpdir(), 'pi-hub-db');
    }
  }
  
  return dbPath;
}

/**
 * Get the path to a specific database file
 * @param {string} filename - The database filename
 * @returns {string} The absolute path to the database file
 */
function getDatabaseFilePath(filename) {
  return path.join(getDatabasePath(), filename);
}

module.exports = {
  getAppBasePath,
  getDatabasePath,
  getDatabaseFilePath
};
