export interface GitUser {
  name: string;
  email: string;
  avatar?: string;
}

export interface GitFile {
  path: string;
  content: string;
  status: 'untracked' | 'modified' | 'staged' | 'committed' | 'deleted';
}

export interface GitCommit {
  hash: string;
  message: string;
  author: GitUser;
  timestamp: number;
  parent?: string;
  changes: {
    path: string;
    type: 'added' | 'modified' | 'deleted';
    diff?: string;
  }[];
}

export interface GitBranch {
  name: string;
  commitHash: string;
}

export interface GitRemote {
  name: string;
  url: string;
  commits: GitCommit[];
  branches: GitBranch[];
}

export interface GitRepository {
  id: string;
  name: string;
  currentBranch: string;
  branches: GitBranch[];
  commits: GitCommit[];
  workingTree: GitFile[];
  stagedFiles: GitFile[];
  remotes: GitRemote[];
  initialized: boolean;
}

export interface TerminalOutput {
  id: string;
  command: string;
  output: string;
  type: 'command' | 'output' | 'error' | 'success';
  timestamp: number;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  steps: ExerciseStep[];
  initialRepo?: Partial<GitRepository>;
}

export interface ExerciseStep {
  instruction: string;
  expectedCommand?: string;
  hint?: string;
  validation?: (repo: GitRepository) => boolean;
}

export interface ExerciseProgress {
  exerciseId: string;
  currentStep: number;
  completed: boolean;
  completedSteps: number[];
}

