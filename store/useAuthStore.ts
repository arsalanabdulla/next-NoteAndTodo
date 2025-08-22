import { create } from "zustand";

export interface User {
  _id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  fetchUser: () => Promise<void>;
  loading: boolean;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  // Update user in state
  login: (user: User) => set({ user }),

  // Clear user and optionally call logout API
  logout: async () => {
    try {
      set({loading:true });
      await fetch("/api/logout", { method: "POST", credentials: "include" });
    } catch (err) {
      console.error("Logout failed", err);
    }
    set({ user: null,loading:false });
  },

  // Fetch current user from /api/me using the cookie

  fetchUser: async () => {
    try {
      const res = await fetch("/api/me", { credentials: "include" });
      if (!res.ok) set({ loading: false });
      const data = await res.json();
      set({ user: data.user, loading: false });
    } catch (err) {
      console.error("Failed to fetch user", err);
      set({ user: null, loading: false });
    }
  },
}));
