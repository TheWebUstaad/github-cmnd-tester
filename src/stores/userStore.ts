import { create } from 'zustand';
import { GitUser } from '../types';
import { persistence } from '../utils/persistence';

interface UserState {
  user: GitUser | null;
  setUser: (user: GitUser) => void;
  loadUser: () => Promise<void>;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,

  setUser: async (user: GitUser) => {
    set({ user });
    await persistence.saveUser(user);
  },

  loadUser: async () => {
    const user = await persistence.loadUser();
    if (user) {
      set({ user });
    } else {
      // Set default user if none exists
      const defaultUser: GitUser = {
        name: 'Student',
        email: 'student@gitsandbox.local',
        avatar: '👨‍💻'
      };
      set({ user: defaultUser });
      await persistence.saveUser(defaultUser);
    }
  },

  clearUser: () => {
    set({ user: null });
  }
}));

