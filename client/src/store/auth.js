import { authApi, getStoredToken, setStoredToken } from '#services/api';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const useAuthStore = create(
  immer((set) => ({
    user: null,
    isAuthenticated: false,
    isCheckingAuth: false,
    isSubmitting: false,
    error: null,

    clearError: () =>
      set((state) => {
        state.error = null;
      }),

    checkAuth: async () => {
      set((state) => {
        state.isCheckingAuth = true;
      });
      try {
        const res = await authApi.me();
        set((state) => {
          state.user = res.data.user;
          state.isAuthenticated = true;
          state.isCheckingAuth = false;
          state.error = null;
        });
        return true;
      } catch {
        if (getStoredToken()) {
          setStoredToken(null);
        }
        set((state) => {
          state.user = null;
          state.isAuthenticated = false;
          state.isCheckingAuth = false;
        });
        return false;
      }
    },

    login: async (credentials) => {
      set((state) => {
        state.isSubmitting = true;
        state.error = null;
      });
      try {
        const res = await authApi.login(credentials);
        if (res.data?.token) {
          setStoredToken(res.data.token);
        }
        set((state) => {
          state.user = res.data.user;
          state.isAuthenticated = true;
          state.isSubmitting = false;
          state.error = null;
        });
        return res.data.user;
      } catch (error) {
        set((state) => {
          state.error = error.message || 'Login failed.';
          state.isSubmitting = false;
        });
        throw error;
      }
    },

    logout: async () => {
      try {
        await authApi.logout();
      } catch {
        // Clear local session state even if network request fails
      }
      setStoredToken(null);
      set((state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      });
    },
  }))
);

export default useAuthStore;
