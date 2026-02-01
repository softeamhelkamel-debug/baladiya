
import { AuthResponse, User } from '../types';

const API_BASE = '/api/auth';

/**
 * Decodes a JWT token without external libraries.
 */
export const decodeToken = (token: string) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Token decoding failed", e);
    return null;
  }
};

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const isOffline = !navigator.onLine;
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    
    // Safe check for API Key
    const hasApiKey = typeof process !== 'undefined' && process.env && process.env.API_KEY && process.env.API_KEY !== 'undefined';
    
    if (isOffline || (isLocal && !hasApiKey)) {
       console.warn(isOffline ? "Offline Mode: Using local auth" : "Local Mode: Bypassing real auth");
       return {
         accessToken: "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJob2NhbC11c2VyQGJhbGFkaXlhLmdvdi5xYSIsInJvbGUiOiJBVURJVE9SIiwiaWF0IjoxNzY3NzMxODE0LCJleHAiOjE3Njc3MzI3MTR9.mock",
         refreshToken: "mock.refresh.token",
         user: {
           name: "Abdullah Al-Thani",
           email: "abdullah@baladiya.gov.qa",
           role: "AUDITOR",
           avatar: "https://i.pravatar.cc/150?u=abdullah"
         }
       };
    }

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        let errorMessage = 'Login failed';
        try {
          const error = await response.json();
          errorMessage = error.message || errorMessage;
        } catch (e) {}
        throw new Error(errorMessage);
      }

      return response.json();
    } catch (err) {
      if (!navigator.onLine) {
        throw new Error('You are currently offline. Please use the demo credentials.');
      }
      throw err;
    }
  },

  async signup(data: any): Promise<AuthResponse> {
    if (!navigator.onLine) throw new Error('Cannot register while offline.');

    const response = await fetch(`${API_BASE}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Signup failed';
      try {
        const error = await response.json();
        errorMessage = error.message || errorMessage;
      } catch (e) {}
      throw new Error(errorMessage);
    }

    return response.json();
  },

  async refreshToken(token: string): Promise<AuthResponse> {
    if (!navigator.onLine) throw new Error('Offline: Cannot refresh tokens.');
    const response = await fetch(`${API_BASE}/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: token }),
    });

    if (!response.ok) throw new Error('Refresh failed');
    return response.json();
  },

  async logout(token: string): Promise<void> {
    if (!navigator.onLine) return;
    try {
      await fetch(`${API_BASE}/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: token }),
      });
    } catch (e) {
      console.error("Logout request failed");
    }
  }
};
