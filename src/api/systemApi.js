/**
 * Example API endpoints for a specific resource
 * You can create similar files for different resource types (users, products, etc.)
 */
import { apiService } from './apiService';

export const systemApi = {
  /**
   * Get system information
   * @returns {Promise<Object>} System info data
   */
  getSystemInfo: () => apiService.get('/system-info'),
  
  /**
   * Get system status
   * @returns {Promise<Object>} System status data
   */
  getSystemStatus: () => apiService.get('/system/status'),
  
  /**
   * Update system settings
   * @param {Object} settings - Settings to update
   * @returns {Promise<Object>} Updated settings
   */
  updateSettings: (settings) => apiService.put('/system/settings', settings),
};

// You can export multiple API modules from this file or create separate files
// for different resources like userApi.js, dataApi.js, etc.
