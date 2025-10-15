import { v4 as uuidv4 } from 'uuid';
import { GitRepository, GitFile, GitCommit, GitBranch, GitUser, GitRemote } from '../types';

export class GitSimulator {
  private generateCommitHash(): string {
    return uuidv4().replace(/-/g, '').substring(0, 40);
  }

  init(repoName: string): { repo: GitRepository; output: string } {
    const repo: GitRepository = {
      id: uuidv4(),
      name: repoName,
      currentBranch: 'main',
      branches: [{ name: 'main', commitHash: '' }],
      commits: [],
      workingTree: [],
      stagedFiles: [],
      remotes: [],
      initialized: true
    };

    return {
      repo,
      output: `Initialized empty Git repository in ${repoName}/.git/`
    };
  }

  status(repo: GitRepository): string {
    if (!repo.initialized) {
      return 'fatal: not a git repository (or any of the parent directories): .git';
    }

    const untracked = repo.workingTree.filter(f => f.status === 'untracked');
    const modified = repo.workingTree.filter(f => f.status === 'modified');
    const staged = repo.stagedFiles;

    let output = `On branch ${repo.currentBranch}\n`;

    if (repo.commits.length === 0) {
      output += '\nNo commits yet\n';
    }

    if (staged.length > 0) {
      output += '\nChanges to be committed:\n';
      output += '  (use "git restore --staged <file>..." to unstage)\n';
      staged.forEach(file => {
        const changeType = file.status === 'deleted' ? 'deleted' : 
                          repo.commits.length === 0 ? 'new file' : 'modified';
        output += `\t${changeType}:   ${file.path}\n`;
      });
    }

    if (modified.length > 0) {
      output += '\nChanges not staged for commit:\n';
      output += '  (use "git add <file>..." to update what will be committed)\n';
      output += '  (use "git restore <file>..." to discard changes in working directory)\n';
      modified.forEach(file => {
        output += `\t${file.status}:   ${file.path}\n`;
      });
    }

    if (untracked.length > 0) {
      output += '\nUntracked files:\n';
      output += '  (use "git add <file>..." to include in what will be committed)\n';
      untracked.forEach(file => {
        output += `\t${file.path}\n`;
      });
    }

    if (staged.length === 0 && modified.length === 0 && untracked.length === 0) {
      output += '\nnothing to commit, working tree clean';
    }

    return output;
  }

  add(repo: GitRepository, filePath: string): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    const isWildcard = filePath === '.' || filePath === '*' || filePath === '-A';
    
    if (isWildcard) {
      // Add all files
      const filesToAdd = repo.workingTree.filter(
        f => f.status === 'untracked' || f.status === 'modified'
      );
      
      repo.stagedFiles = [
        ...repo.stagedFiles.filter(
          sf => !filesToAdd.some(f => f.path === sf.path)
        ),
        ...filesToAdd.map(f => ({ ...f, status: 'staged' as const }))
      ];
      
      repo.workingTree = repo.workingTree.map(f => 
        filesToAdd.some(fa => fa.path === f.path) 
          ? { ...f, status: 'staged' as const } 
          : f
      );
      
      return { repo, output: '' };
    }

    const file = repo.workingTree.find(f => f.path === filePath);
    
    if (!file) {
      return { repo, output: `fatal: pathspec '${filePath}' did not match any files` };
    }

    // Remove from staged if already there
    repo.stagedFiles = repo.stagedFiles.filter(f => f.path !== filePath);
    
    // Add to staged
    repo.stagedFiles.push({ ...file, status: 'staged' });
    
    // Update working tree status
    repo.workingTree = repo.workingTree.map(f => 
      f.path === filePath ? { ...f, status: 'staged' as const } : f
    );

    return { repo, output: '' };
  }

  commit(repo: GitRepository, message: string, user: GitUser): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    if (repo.stagedFiles.length === 0) {
      return { 
        repo, 
        output: 'On branch ' + repo.currentBranch + '\nnothing to commit, working tree clean' 
      };
    }

    if (!message || message.trim() === '') {
      return { repo, output: 'Aborting commit due to empty commit message.' };
    }

    const currentBranch = repo.branches.find(b => b.name === repo.currentBranch);
    const parentHash = currentBranch?.commitHash || undefined;

    const commit: GitCommit = {
      hash: this.generateCommitHash(),
      message,
      author: user,
      timestamp: Date.now(),
      parent: parentHash,
      changes: repo.stagedFiles.map(file => ({
        path: file.path,
        type: file.status === 'deleted' ? 'deleted' : 
              parentHash ? 'modified' : 'added',
        diff: file.content
      }))
    };

    repo.commits.push(commit);
    
    // Update branch pointer
    if (currentBranch) {
      currentBranch.commitHash = commit.hash;
    }

    // Move staged files to committed
    repo.workingTree = repo.workingTree.map(f => 
      repo.stagedFiles.some(sf => sf.path === f.path) 
        ? { ...f, status: 'committed' as const }
        : f
    );

    const filesChanged = repo.stagedFiles.length;
    repo.stagedFiles = [];

    return {
      repo,
      output: `[${repo.currentBranch} ${commit.hash.substring(0, 7)}] ${message}\n ${filesChanged} file(s) changed`
    };
  }

  log(repo: GitRepository, limit?: number): string {
    if (!repo.initialized) {
      return 'fatal: not a git repository';
    }

    if (repo.commits.length === 0) {
      return 'fatal: your current branch \'main\' does not have any commits yet';
    }

    const currentBranch = repo.branches.find(b => b.name === repo.currentBranch);
    if (!currentBranch || !currentBranch.commitHash) {
      return 'fatal: your current branch does not have any commits yet';
    }

    // Build commit chain
    const commitChain: GitCommit[] = [];
    let currentHash: string | undefined = currentBranch.commitHash;
    
    while (currentHash && commitChain.length < (limit || 1000)) {
      const commit = repo.commits.find(c => c.hash === currentHash);
      if (!commit) break;
      commitChain.push(commit);
      currentHash = commit.parent;
    }

    let output = '';
    commitChain.forEach(commit => {
      output += `commit ${commit.hash}\n`;
      output += `Author: ${commit.author.name} <${commit.author.email}>\n`;
      output += `Date:   ${new Date(commit.timestamp).toUTCString()}\n\n`;
      output += `    ${commit.message}\n\n`;
    });

    return output.trim();
  }

  branch(repo: GitRepository, branchName?: string, options?: { delete?: boolean }): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    // List branches
    if (!branchName) {
      let output = '';
      repo.branches.forEach(branch => {
        const prefix = branch.name === repo.currentBranch ? '* ' : '  ';
        output += `${prefix}${branch.name}\n`;
      });
      return { repo, output };
    }

    // Delete branch
    if (options?.delete) {
      if (branchName === repo.currentBranch) {
        return { repo, output: `error: Cannot delete branch '${branchName}' checked out at '${repo.name}'` };
      }
      
      const branchIndex = repo.branches.findIndex(b => b.name === branchName);
      if (branchIndex === -1) {
        return { repo, output: `error: branch '${branchName}' not found.` };
      }
      
      repo.branches.splice(branchIndex, 1);
      return { repo, output: `Deleted branch ${branchName}` };
    }

    // Create branch
    if (repo.branches.find(b => b.name === branchName)) {
      return { repo, output: `fatal: A branch named '${branchName}' already exists.` };
    }

    const currentBranch = repo.branches.find(b => b.name === repo.currentBranch);
    const newBranch: GitBranch = {
      name: branchName,
      commitHash: currentBranch?.commitHash || ''
    };

    repo.branches.push(newBranch);

    return { repo, output: '' };
  }

  checkout(repo: GitRepository, branchName: string, options?: { createBranch?: boolean }): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    if (repo.stagedFiles.length > 0) {
      return { 
        repo, 
        output: 'error: Your local changes to the following files would be overwritten by checkout:\n' +
                'Please commit your changes or stash them before you switch branches.' 
      };
    }

    let branch = repo.branches.find(b => b.name === branchName);

    if (!branch) {
      if (options?.createBranch) {
        // Create and checkout new branch
        const currentBranch = repo.branches.find(b => b.name === repo.currentBranch);
        branch = {
          name: branchName,
          commitHash: currentBranch?.commitHash || ''
        };
        repo.branches.push(branch);
      } else {
        return { 
          repo, 
          output: `error: pathspec '${branchName}' did not match any file(s) known to git` 
        };
      }
    }

    repo.currentBranch = branchName;

    return { 
      repo, 
      output: `Switched to ${options?.createBranch ? 'a new ' : ''}branch '${branchName}'` 
    };
  }

  merge(repo: GitRepository, branchName: string): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    const targetBranch = repo.branches.find(b => b.name === branchName);
    
    if (!targetBranch) {
      return { repo, output: `fatal: '${branchName}' does not refer to a commit` };
    }

    if (branchName === repo.currentBranch) {
      return { repo, output: `Already on '${branchName}'` };
    }

    const currentBranch = repo.branches.find(b => b.name === repo.currentBranch);
    
    if (!currentBranch) {
      return { repo, output: 'fatal: no current branch' };
    }

    // Simple fast-forward merge
    if (!currentBranch.commitHash && targetBranch.commitHash) {
      currentBranch.commitHash = targetBranch.commitHash;
      return { repo, output: `Updating ${currentBranch.commitHash?.substring(0, 7) || 'root'}..${targetBranch.commitHash.substring(0, 7)}\nFast-forward` };
    }

    // Check if already up to date
    if (currentBranch.commitHash === targetBranch.commitHash) {
      return { repo, output: 'Already up to date.' };
    }

    // Create merge commit (simplified)
    const mergeCommit = repo.commits.find(c => c.hash === targetBranch.commitHash);
    
    if (mergeCommit) {
      currentBranch.commitHash = targetBranch.commitHash;
      return { 
        repo, 
        output: `Merge made by the 'recursive' strategy.\n ${mergeCommit.changes.length} file(s) changed` 
      };
    }

    return { repo, output: 'Merge completed' };
  }

  clone(sourceName: string, user: GitUser): { repo: GitRepository; output: string } {
    const clonedRepo: GitRepository = {
      id: uuidv4(),
      name: sourceName,
      currentBranch: 'main',
      branches: [{ name: 'main', commitHash: '' }],
      commits: [],
      workingTree: [],
      stagedFiles: [],
      remotes: [{
        name: 'origin',
        url: `fake-remote/${sourceName}`,
        commits: [],
        branches: [{ name: 'main', commitHash: '' }]
      }],
      initialized: true
    };

    return {
      repo: clonedRepo,
      output: `Cloning into '${sourceName}'...\nremote: Counting objects: 0, done.\nReceiving objects: 100% (0/0), done.`
    };
  }

  remote(repo: GitRepository, subcommand?: string, name?: string, url?: string): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    // List remotes
    if (!subcommand) {
      if (repo.remotes.length === 0) {
        return { repo, output: '' };
      }
      return { repo, output: repo.remotes.map(r => r.name).join('\n') };
    }

    // Add remote
    if (subcommand === 'add' && name && url) {
      if (repo.remotes.find(r => r.name === name)) {
        return { repo, output: `fatal: remote ${name} already exists.` };
      }

      const remote: GitRemote = {
        name,
        url,
        commits: [],
        branches: [{ name: 'main', commitHash: '' }]
      };

      repo.remotes.push(remote);
      return { repo, output: '' };
    }

    // Show remote details
    if (subcommand === '-v') {
      let output = '';
      repo.remotes.forEach(r => {
        output += `${r.name}\t${r.url} (fetch)\n`;
        output += `${r.name}\t${r.url} (push)\n`;
      });
      return { repo, output };
    }

    return { repo, output: 'usage: git remote [-v] | add <name> <url>' };
  }

  push(repo: GitRepository, remoteName: string = 'origin', branchName?: string): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    const remote = repo.remotes.find(r => r.name === remoteName);
    
    if (!remote) {
      return { repo, output: `fatal: '${remoteName}' does not appear to be a git repository` };
    }

    const targetBranch = branchName || repo.currentBranch;
    const localBranch = repo.branches.find(b => b.name === targetBranch);

    if (!localBranch) {
      return { repo, output: `error: src refspec ${targetBranch} does not match any` };
    }

    // Simulate push
    const remoteBranch = remote.branches.find(b => b.name === targetBranch);
    
    if (remoteBranch) {
      remoteBranch.commitHash = localBranch.commitHash;
    } else {
      remote.branches.push({ ...localBranch });
    }

    // Copy commits to remote
    if (localBranch.commitHash) {
      const commitsToPush = this.getCommitChain(repo, localBranch.commitHash);
      commitsToPush.forEach(commit => {
        if (!remote.commits.find(c => c.hash === commit.hash)) {
          remote.commits.push(commit);
        }
      });
    }

    return {
      repo,
      output: `To ${remote.url}\n   ${localBranch.commitHash?.substring(0, 7) || '0000000'}..${localBranch.commitHash?.substring(0, 7) || '0000000'}  ${targetBranch} -> ${targetBranch}`
    };
  }

  pull(repo: GitRepository, remoteName: string = 'origin', branchName?: string): { repo: GitRepository; output: string } {
    if (!repo.initialized) {
      return { repo, output: 'fatal: not a git repository' };
    }

    const remote = repo.remotes.find(r => r.name === remoteName);
    
    if (!remote) {
      return { repo, output: `fatal: '${remoteName}' does not appear to be a git repository` };
    }

    const targetBranch = branchName || repo.currentBranch;
    const remoteBranch = remote.branches.find(b => b.name === targetBranch);

    if (!remoteBranch) {
      return { repo, output: `There is no tracking information for the current branch.` };
    }

    const localBranch = repo.branches.find(b => b.name === targetBranch);

    if (localBranch && remoteBranch.commitHash) {
      localBranch.commitHash = remoteBranch.commitHash;
      
      // Copy commits from remote
      remote.commits.forEach(commit => {
        if (!repo.commits.find(c => c.hash === commit.hash)) {
          repo.commits.push(commit);
        }
      });
    }

    return {
      repo,
      output: `From ${remote.url}\n * branch            ${targetBranch}     -> FETCH_HEAD\nAlready up to date.`
    };
  }

  private getCommitChain(repo: GitRepository, startHash: string): GitCommit[] {
    const chain: GitCommit[] = [];
    let currentHash: string | undefined = startHash;

    while (currentHash) {
      const commit = repo.commits.find(c => c.hash === currentHash);
      if (!commit) break;
      chain.push(commit);
      currentHash = commit.parent;
    }

    return chain;
  }
}

export const gitSimulator = new GitSimulator();

