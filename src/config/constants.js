/**
 * Application-wide constants
 */

// API URLs
const PORT = 49880;
export const API_BASE_URL = `http://localhost:${PORT}/api`;

// Other constants can be added here
export const APP_NAME = 'PI-HUB';
export const APP_VERSION = '0.1.0';

// Environment-specific configs
export const IS_PRODUCTION = process.env.NODE_ENV === 'production';
export const IS_DEVELOPMENT = process.env.NODE_ENV === 'development';
