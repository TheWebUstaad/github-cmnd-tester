import { create } from 'zustand';
import { GitRepository, GitFile } from '../types';
import { persistence } from '../utils/persistence';

interface RepoState {
  repositories: GitRepository[];
  activeRepoId: string | null;
  activeRepo: GitRepository | null;
  
  // Actions
  addRepository: (repo: GitRepository) => void;
  updateRepository: (repo: GitRepository) => void;
  deleteRepository: (repoId: string) => void;
  setActiveRepo: (repoId: string | null) => void;
  loadRepositories: () => Promise<void>;
  saveRepositories: () => Promise<void>;
  
  // File operations
  addFileToWorkingTree: (file: GitFile) => void;
  updateFileContent: (path: string, content: string) => void;
  deleteFileFromWorkingTree: (path: string) => void;
}

export const useRepoStore = create<RepoState>((set, get) => ({
  repositories: [],
  activeRepoId: null,
  activeRepo: null,

  addRepository: (repo: GitRepository) => {
    const { repositories } = get();
    const updated = [...repositories, repo];
    set({ repositories: updated });
    get().saveRepositories();
  },

  updateRepository: (repo: GitRepository) => {
    const { repositories } = get();
    const updated = repositories.map(r => r.id === repo.id ? repo : r);
    set({ 
      repositories: updated,
      activeRepo: get().activeRepoId === repo.id ? repo : get().activeRepo
    });
    get().saveRepositories();
  },

  deleteRepository: (repoId: string) => {
    const { repositories, activeRepoId } = get();
    const updated = repositories.filter(r => r.id !== repoId);
    set({ 
      repositories: updated,
      activeRepoId: activeRepoId === repoId ? null : activeRepoId,
      activeRepo: activeRepoId === repoId ? null : get().activeRepo
    });
    get().saveRepositories();
  },

  setActiveRepo: async (repoId: string | null) => {
    const { repositories } = get();
    const repo = repoId ? repositories.find(r => r.id === repoId) || null : null;
    set({ activeRepoId: repoId, activeRepo: repo });
    if (repoId) {
      await persistence.saveActiveRepoId(repoId);
    }
  },

  loadRepositories: async () => {
    const repos = await persistence.loadRepositories();
    const activeRepoId = await persistence.loadActiveRepoId();
    const activeRepo = activeRepoId ? repos.find(r => r.id === activeRepoId) || null : null;
    
    set({ 
      repositories: repos,
      activeRepoId,
      activeRepo
    });
  },

  saveRepositories: async () => {
    const { repositories } = get();
    await persistence.saveRepositories(repositories);
  },

  addFileToWorkingTree: (file: GitFile) => {
    const { activeRepo } = get();
    if (!activeRepo) return;

    const existingFileIndex = activeRepo.workingTree.findIndex(f => f.path === file.path);
    
    if (existingFileIndex >= 0) {
      activeRepo.workingTree[existingFileIndex] = file;
    } else {
      activeRepo.workingTree.push(file);
    }

    get().updateRepository(activeRepo);
  },

  updateFileContent: (path: string, content: string) => {
    const { activeRepo } = get();
    if (!activeRepo) return;

    const file = activeRepo.workingTree.find(f => f.path === path);
    
    if (file) {
      file.content = content;
      // Mark as modified if it was committed before
      if (file.status === 'committed') {
        file.status = 'modified';
      }
    } else {
      // Create new untracked file
      activeRepo.workingTree.push({
        path,
        content,
        status: 'untracked'
      });
    }

    get().updateRepository(activeRepo);
  },

  deleteFileFromWorkingTree: (path: string) => {
    const { activeRepo } = get();
    if (!activeRepo) return;

    const fileIndex = activeRepo.workingTree.findIndex(f => f.path === path);
    
    if (fileIndex >= 0) {
      const file = activeRepo.workingTree[fileIndex];
      
      // If file was committed, mark as deleted instead of removing
      if (file.status === 'committed') {
        file.status = 'deleted';
      } else {
        // Remove untracked files completely
        activeRepo.workingTree.splice(fileIndex, 1);
      }
    }

    get().updateRepository(activeRepo);
  }
}));

