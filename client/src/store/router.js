import { create } from 'zustand';

const normalizePath = (path) => {
  if (!path) return '/';
  return path.startsWith('/admin') ? '/admin' : '/';
};

const useRouterStore = create((set) => ({
  currentPath:
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',

  navigate: (to) => {
    const target = normalizePath(to);
    if (typeof window !== 'undefined' && window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    set({ currentPath: target });
  },

  syncFromLocation: () => {
    if (typeof window !== 'undefined') {
      set({ currentPath: normalizePath(window.location.pathname) });
    }
  },
}));

export default useRouterStore;
