import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
  avatar?: string;
}

interface AuthState {
  authStatus: boolean;
  userData: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  authStatus: false,
  userData: null,
  token: null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },

    loginSuccess: (state, action: PayloadAction<{
      userData: User;
      token: string;
    }>) => {
      state.authStatus = true;
      state.userData = action.payload.userData;
      state.token = action.payload.token;
      state.isLoading = false;
      state.error = null;
    },

    loginFailure: (state, action: PayloadAction<string>) => {
      state.authStatus = false;
      state.userData = null;
      state.token = null;
      state.isLoading = false;
      state.error = action.payload;
    },

    logout: () => {
      return initialState; // Reset to initial state
    },

    updateUserData: (state, action: PayloadAction<Partial<User>>) => {
      if (state.userData) {
        state.userData = { ...state.userData, ...action.payload };
      }
    },

    clearError: (state) => {
      state.error = null;
    },
  }
});

export const { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  logout, 
  updateUserData,
  clearError 
} = authSlice.actions;

export default authSlice.reducer;

// Selectors (optional but recommended)
export const selectAuthStatus = (state: { auth: AuthState }) => state.auth.authStatus;
export const selectUserData = (state: { auth: AuthState }) => state.auth.userData;
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.isLoading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;