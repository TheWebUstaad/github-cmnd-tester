import localforage from 'localforage';
import { GitRepository, GitUser, ExerciseProgress } from '../types';

// Configure localForage
localforage.config({
  name: 'GitSandbox',
  storeName: 'git_sandbox_store',
  description: 'Storage for Git Sandbox app data'
});

const KEYS = {
  REPOS: 'repositories',
  USER: 'user',
  ACTIVE_REPO: 'activeRepoId',
  EXERCISES: 'exerciseProgress',
  TERMINAL_HISTORY: 'terminalHistory'
};

export const persistence = {
  // Repository operations
  async saveRepositories(repos: GitRepository[]): Promise<void> {
    await localforage.setItem(KEYS.REPOS, repos);
  },

  async loadRepositories(): Promise<GitRepository[]> {
    const repos = await localforage.getItem<GitRepository[]>(KEYS.REPOS);
    return repos || [];
  },

  async saveActiveRepoId(repoId: string): Promise<void> {
    await localforage.setItem(KEYS.ACTIVE_REPO, repoId);
  },

  async loadActiveRepoId(): Promise<string | null> {
    return await localforage.getItem<string>(KEYS.ACTIVE_REPO);
  },

  // User operations
  async saveUser(user: GitUser): Promise<void> {
    await localforage.setItem(KEYS.USER, user);
  },

  async loadUser(): Promise<GitUser | null> {
    return await localforage.getItem<GitUser>(KEYS.USER);
  },

  // Exercise progress
  async saveExerciseProgress(progress: ExerciseProgress[]): Promise<void> {
    await localforage.setItem(KEYS.EXERCISES, progress);
  },

  async loadExerciseProgress(): Promise<ExerciseProgress[]> {
    const progress = await localforage.getItem<ExerciseProgress[]>(KEYS.EXERCISES);
    return progress || [];
  },

  // Terminal history
  async saveTerminalHistory(history: string[]): Promise<void> {
    await localforage.setItem(KEYS.TERMINAL_HISTORY, history);
  },

  async loadTerminalHistory(): Promise<string[]> {
    const history = await localforage.getItem<string[]>(KEYS.TERMINAL_HISTORY);
    return history || [];
  },

  // Export/Import functionality
  async exportData(): Promise<string> {
    const data = {
      repositories: await this.loadRepositories(),
      user: await this.loadUser(),
      exerciseProgress: await this.loadExerciseProgress(),
      terminalHistory: await this.loadTerminalHistory(),
      exportDate: new Date().toISOString()
    };
    return JSON.stringify(data, null, 2);
  },

  async importData(jsonString: string): Promise<void> {
    try {
      const data = JSON.parse(jsonString);
      if (data.repositories) await this.saveRepositories(data.repositories);
      if (data.user) await this.saveUser(data.user);
      if (data.exerciseProgress) await this.saveExerciseProgress(data.exerciseProgress);
      if (data.terminalHistory) await this.saveTerminalHistory(data.terminalHistory);
    } catch (error) {
      throw new Error('Invalid import data format');
    }
  },

  // Clear all data
  async clearAll(): Promise<void> {
    await localforage.clear();
  }
};

