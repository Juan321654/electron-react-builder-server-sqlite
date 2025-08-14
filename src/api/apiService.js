/**
 * Base API client service
 */
import { API_BASE_URL } from '../config/constants';
import axios from 'axios';

/**
 * Generic API request handler with error handling
 * @param {string} endpoint - API endpoint without base URL
 * @param {Object} options - Fetch options like method, headers, body
 * @returns {Promise<any>} Response data
 */
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const defaultHeaders = {
    'Content-Type': 'application/json',
    // Add auth headers here if needed
  };
  const config = {
    url,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    method: options.method || 'GET',
    data: options.body || undefined,
    ...options,
  };
  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    // Axios error handling
    if (error.response) {
      // Server responded with a status other than 2xx
      console.error('API error:', error.response.status, error.response.data);
      throw new Error(`API error: ${error.response.status} ${error.response.statusText}`);
    } else if (error.request) {
      // No response received
      console.error('No response received:', error.request);
      throw new Error('No response received from API');
    } else {
      // Other errors
      console.error('API request failed:', error.message);
      throw error;
    }
  }
};

/**
 * HTTP method wrappers
 */
export const apiService = {
  get: (endpoint, options = {}) => apiRequest(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, data, options = {}) => apiRequest(endpoint, {
    ...options,
    method: 'POST',
    body: data,
  }),
  put: (endpoint, data, options = {}) => apiRequest(endpoint, {
    ...options,
    method: 'PUT',
    body: data,
  }),
  delete: (endpoint, options = {}) => apiRequest(endpoint, {
    ...options,
    method: 'DELETE',
  }),
};
