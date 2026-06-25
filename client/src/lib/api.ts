/**
 * API Configuration
 * 
 * This file handles all API calls to the backend server.
 * The API URL is automatically configured based on environment.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export interface ApiError {
  message: string;
  status?: number;
}

export const api = {
  /**
   * GET request to the API
   * @param endpoint - API endpoint (e.g., '/heroes' or '/heroes/jakiro')
   * @returns Promise with the JSON response
   */
  async get<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}/api${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        const error: ApiError = {
          message: `API error: ${response.statusText}`,
          status: response.status,
        };
        throw error;
      }
      
      return response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw {
          message: error.message || 'Failed to fetch data',
          status: 0,
        } as ApiError
      }
      throw {
        message: 'An unknown error occurred',
        status: 0,
      } as ApiError
    }
  },

  /**
   * POST request to the API
   * @param endpoint - API endpoint
   * @param data - Data to send in the request body
   * @returns Promise with the JSON response
   */
  async post<T>(endpoint: string, data: unknown): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}/api${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error: ApiError = {
          message: `API error: ${response.statusText}`,
          status: response.status,
        };
        throw error;
      }
      
      return response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw {
          message: error.message || 'Failed to post data',
          status: 0,
        } as ApiError
      }
      throw {
        message: 'An unknown error occurred',
        status: 0,
      } as ApiError
    }
  },
};

/**
 * Helper function to check if the API is reachable
 * @returns Promise<boolean> - true if API is reachable, false otherwise
 */
export async function checkApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
    });
    return response.ok;
  } catch {
    return false;
  }
}
