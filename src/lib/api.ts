import axios from 'axios';

/**
 * API client configuration
 * Environment variables must be set in .env file
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Validate environment variables at startup
if (!API_BASE_URL) {
  throw new Error(
    'Missing API base URL. Please check your .env file.'
  );
}

/**
 * Axios instance configured with base URL and default settings
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});
