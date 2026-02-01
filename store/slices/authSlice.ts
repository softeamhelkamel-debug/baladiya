
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, AuthResponse } from '../../types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const getSavedAuth = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { user: null, accessToken: null, refreshToken: null, isAuthenticated: false };
    }
    
    const user = localStorage.getItem('baladiya_user');
    const access = localStorage.getItem('baladiya_access');
    const refresh = localStorage.getItem('baladiya_refresh');
    
    if (user && access && refresh) {
      return {
        user: JSON.parse(user),
        accessToken: access,
        refreshToken: refresh,
        isAuthenticated: true
      };
    }
  } catch (e) {
    console.error("Failed to load auth from storage", e);
  }
  return { user: null, accessToken: null, refreshToken: null, isAuthenticated: false };
};

const savedState = getSavedAuth();

const initialState: AuthState = {
  ...savedState,
  loading: false,
  error: null,
};

const safeLocalStorageSet = (key: string, value: string) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(key, value);
    }
  } catch (e) {
    console.warn(`LocalStorage set failed for key: ${key}`, e);
  }
};

const safeLocalStorageRemove = (key: string) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(key);
    }
  } catch (e) {
    console.warn(`LocalStorage remove failed for key: ${key}`, e);
  }
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    authSuccess: (state, action: PayloadAction<AuthResponse>) => {
      state.loading = false;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      
      if (action.payload.user) {
        state.user = action.payload.user;
        state.isAuthenticated = true;
        safeLocalStorageSet('baladiya_user', JSON.stringify(action.payload.user));
        safeLocalStorageSet('baladiya_access', action.payload.accessToken);
        safeLocalStorageSet('baladiya_refresh', action.payload.refreshToken);
      } else {
        state.isAuthenticated = false;
        state.error = "Authentication succeeded but user profile construction failed.";
      }
    },
    authFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
    },
    updateAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      safeLocalStorageSet('baladiya_access', action.payload);
    },
    setUserProfile: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      safeLocalStorageSet('baladiya_user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
      safeLocalStorageRemove('baladiya_user');
      safeLocalStorageRemove('baladiya_access');
      safeLocalStorageRemove('baladiya_refresh');
    },
  },
});

export const { 
  authStart, 
  authSuccess, 
  authFailure, 
  updateAccessToken, 
  setUserProfile,
  logout 
} = authSlice.actions;

export default authSlice.reducer;
