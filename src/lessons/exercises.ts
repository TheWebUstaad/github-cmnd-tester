import { Exercise } from '../types';

export const exercises: Exercise[] = [
  {
    id: 'ex-1-init',
    title: 'Getting Started with Git',
    description: 'Learn to initialize a repository and check its status',
    steps: [
      {
        instruction: 'Initialize a new Git repository named "my-first-repo"',
        expectedCommand: 'git init my-first-repo',
        hint: 'Use: git init <repository-name>',
        validation: (repo) => repo.initialized === true
      },
      {
        instruction: 'Check the status of your repository',
        expectedCommand: 'git status',
        hint: 'Use: git status',
        validation: (repo) => repo.initialized === true
      }
    ]
  },
  {
    id: 'ex-2-basics',
    title: 'Your First Commit',
    description: 'Create files, stage them, and make your first commit',
    steps: [
      {
        instruction: 'Create a new file called "README.md"',
        expectedCommand: 'touch README.md',
        hint: 'Use: touch <filename>',
        validation: (repo) => repo.workingTree.some(f => f.path === 'README.md')
      },
      {
        instruction: 'Add README.md to the staging area',
        expectedCommand: 'git add README.md',
        hint: 'Use: git add <filename>',
        validation: (repo) => repo.stagedFiles.some(f => f.path === 'README.md')
      },
      {
        instruction: 'Commit your changes with message "Initial commit"',
        expectedCommand: 'git commit -m "Initial commit"',
        hint: 'Use: git commit -m "your message"',
        validation: (repo) => repo.commits.length > 0
      }
    ]
  },
  {
    id: 'ex-3-branching',
    title: 'Working with Branches',
    description: 'Create and switch between branches',
    steps: [
      {
        instruction: 'Create a new branch called "feature-branch"',
        expectedCommand: 'git branch feature-branch',
        hint: 'Use: git branch <branch-name>',
        validation: (repo) => repo.branches.some(b => b.name === 'feature-branch')
      },
      {
        instruction: 'Switch to the feature-branch',
        expectedCommand: 'git checkout feature-branch',
        hint: 'Use: git checkout <branch-name>',
        validation: (repo) => repo.currentBranch === 'feature-branch'
      },
      {
        instruction: 'Create a file named "feature.txt" on this branch',
        expectedCommand: 'touch feature.txt',
        hint: 'Use: touch <filename>',
        validation: (repo) => repo.workingTree.some(f => f.path === 'feature.txt')
      },
      {
        instruction: 'Add and commit the new file with message "Add feature"',
        hint: 'Use: git add . and then git commit -m "message"',
        validation: (repo) => repo.commits.some(c => c.message === 'Add feature')
      }
    ]
  },
  {
    id: 'ex-4-merging',
    title: 'Merging Branches',
    description: 'Learn to merge branches together',
    steps: [
      {
        instruction: 'Switch back to the main branch',
        expectedCommand: 'git checkout main',
        hint: 'Use: git checkout main',
        validation: (repo) => repo.currentBranch === 'main'
      },
      {
        instruction: 'Merge feature-branch into main',
        expectedCommand: 'git merge feature-branch',
        hint: 'Use: git merge <branch-name>',
        validation: (repo) => {
          const mainBranch = repo.branches.find(b => b.name === 'main');
          const featureBranch = repo.branches.find(b => b.name === 'feature-branch');
          return mainBranch?.commitHash === featureBranch?.commitHash;
        }
      }
    ]
  },
  {
    id: 'ex-5-remotes',
    title: 'Working with Remotes',
    description: 'Set up and use remote repositories',
    steps: [
      {
        instruction: 'Add a remote named "origin" with URL "https://github.com/user/repo.git"',
        expectedCommand: 'git remote add origin https://github.com/user/repo.git',
        hint: 'Use: git remote add <name> <url>',
        validation: (repo) => repo.remotes.some(r => r.name === 'origin')
      },
      {
        instruction: 'List all remotes',
        expectedCommand: 'git remote',
        hint: 'Use: git remote',
        validation: (repo) => repo.remotes.length > 0
      },
      {
        instruction: 'Push your main branch to origin',
        expectedCommand: 'git push origin main',
        hint: 'Use: git push <remote> <branch>',
        validation: (repo) => {
          const origin = repo.remotes.find(r => r.name === 'origin');
          return origin?.branches.some(b => b.name === 'main') || false;
        }
      }
    ]
  },
  {
    id: 'ex-6-log',
    title: 'Viewing History',
    description: 'Learn to view and understand commit history',
    steps: [
      {
        instruction: 'View the commit history',
        expectedCommand: 'git log',
        hint: 'Use: git log',
        validation: (repo) => repo.commits.length > 0
      },
      {
        instruction: 'List all branches',
        expectedCommand: 'git branch',
        hint: 'Use: git branch',
        validation: (repo) => repo.branches.length > 0
      }
    ]
  },
  {
    id: 'ex-7-advanced',
    title: 'Advanced Workflow',
    description: 'Practice a complete Git workflow',
    steps: [
      {
        instruction: 'Create and checkout a new branch "develop" in one command',
        expectedCommand: 'git checkout -b develop',
        hint: 'Use: git checkout -b <branch-name>',
        validation: (repo) => repo.currentBranch === 'develop' && repo.branches.some(b => b.name === 'develop')
      },
      {
        instruction: 'Create three files: app.js, styles.css, and index.html',
        hint: 'Use: touch <filename> for each file',
        validation: (repo) => {
          return repo.workingTree.some(f => f.path === 'app.js') &&
                 repo.workingTree.some(f => f.path === 'styles.css') &&
                 repo.workingTree.some(f => f.path === 'index.html');
        }
      },
      {
        instruction: 'Stage all files at once',
        expectedCommand: 'git add .',
        hint: 'Use: git add . to stage all files',
        validation: (repo) => repo.stagedFiles.length >= 3
      },
      {
        instruction: 'Commit with message "Add project files"',
        expectedCommand: 'git commit -m "Add project files"',
        hint: 'Use: git commit -m "message"',
        validation: (repo) => repo.commits.some(c => c.message === 'Add project files')
      },
      {
        instruction: 'Switch to main and merge develop branch',
        hint: 'First checkout main, then merge develop',
        validation: (repo) => {
          const mainBranch = repo.branches.find(b => b.name === 'main');
          const developBranch = repo.branches.find(b => b.name === 'develop');
          return repo.currentBranch === 'main' && 
                 mainBranch?.commitHash === developBranch?.commitHash;
        }
      }
    ]
  }
];

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(ex => ex.id === id);
}

export function getNextExercise(currentId: string): Exercise | undefined {
  const currentIndex = exercises.findIndex(ex => ex.id === currentId);
  if (currentIndex >= 0 && currentIndex < exercises.length - 1) {
    return exercises[currentIndex + 1];
  }
  return undefined;
}

