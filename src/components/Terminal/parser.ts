import { gitSimulator } from '../../utils/gitSimulator';
import { GitRepository, GitUser, GitFile } from '../../types';

export interface CommandResult {
  output: string;
  type: 'output' | 'error' | 'success';
  updatedRepo?: GitRepository;
  newRepo?: GitRepository;
}

export class CommandParser {
  parse(command: string, repo: GitRepository | null, user: GitUser): CommandResult {
    const trimmed = command.trim();
    if (!trimmed) {
      return { output: '', type: 'output' };
    }

    const parts = this.tokenize(trimmed);
    const cmd = parts[0];

    // Handle non-git commands
    if (cmd !== 'git') {
      return this.handleSystemCommand(cmd, parts.slice(1));
    }

    const subcommand = parts[1];
    const args = parts.slice(2);

    return this.handleGitCommand(subcommand, args, repo, user);
  }

  private tokenize(command: string): string[] {
    const tokens: string[] = [];
    let current = '';
    let inQuotes = false;
    let quoteChar = '';

    for (let i = 0; i < command.length; i++) {
      const char = command[i];

      if ((char === '"' || char === "'") && !inQuotes) {
        inQuotes = true;
        quoteChar = char;
      } else if (char === quoteChar && inQuotes) {
        inQuotes = false;
        quoteChar = '';
      } else if (char === ' ' && !inQuotes) {
        if (current) {
          tokens.push(current);
          current = '';
        }
      } else {
        current += char;
      }
    }

    if (current) {
      tokens.push(current);
    }

    return tokens;
  }

  private handleSystemCommand(cmd: string, args: string[]): CommandResult {
    switch (cmd) {
      case 'clear':
        return { output: '__CLEAR__', type: 'success' };
      
      case 'help':
        return {
          output: `Available commands:
  git init [repo-name]       - Initialize a new repository
  git status                 - Show working tree status
  git add <file>            - Add file to staging area
  git add .                 - Add all files to staging area
  git commit -m "message"   - Commit staged changes
  git log                   - Show commit history
  git branch [name]         - List or create branches
  git branch -d <name>      - Delete a branch
  git checkout <branch>     - Switch to a branch
  git checkout -b <branch>  - Create and switch to a branch
  git merge <branch>        - Merge a branch
  git remote                - List remotes
  git remote add <name> <url> - Add a remote
  git clone <repo>          - Clone a repository
  git push [remote] [branch] - Push to remote
  git pull [remote] [branch] - Pull from remote
  
  clear                     - Clear terminal
  help                      - Show this help message
  touch <file>              - Create a new file
  ls                        - List files in working tree`,
          type: 'output'
        };
      
      case 'ls':
        if (!repo) {
          return { output: 'Not in a git repository', type: 'error' };
        }
        const files = repo.workingTree.map(f => f.path).join('\n');
        return { output: files || 'No files in working tree', type: 'output' };
      
      case 'touch':
        if (!repo) {
          return { output: 'Not in a git repository', type: 'error' };
        }
        if (!args[0]) {
          return { output: 'touch: missing file operand', type: 'error' };
        }
        const newFile: GitFile = {
          path: args[0],
          content: '',
          status: 'untracked'
        };
        repo.workingTree.push(newFile);
        return { 
          output: '', 
          type: 'success',
          updatedRepo: repo
        };
      
      default:
        return { 
          output: `${cmd}: command not found. Type 'help' for available commands.`, 
          type: 'error' 
        };
    }
  }

  private handleGitCommand(
    subcommand: string | undefined, 
    args: string[], 
    repo: GitRepository | null,
    user: GitUser
  ): CommandResult {
    if (!subcommand) {
      return { 
        output: 'usage: git <command> [<args>]\nType "help" for available commands.', 
        type: 'error' 
      };
    }

    switch (subcommand) {
      case 'init': {
        const repoName = args[0] || 'my-repo';
        const result = gitSimulator.init(repoName);
        return {
          output: result.output,
          type: 'success',
          newRepo: result.repo
        };
      }

      case 'status': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        const output = gitSimulator.status(repo);
        return { output, type: 'output' };
      }

      case 'add': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        if (!args[0]) {
          return { output: 'Nothing specified, nothing added.', type: 'error' };
        }
        const result = gitSimulator.add(repo, args[0]);
        return {
          output: result.output,
          type: result.output.includes('fatal') ? 'error' : 'success',
          updatedRepo: result.repo
        };
      }

      case 'commit': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        
        const messageIndex = args.indexOf('-m');
        const message = messageIndex >= 0 ? args[messageIndex + 1] : '';
        
        if (!message) {
          return { 
            output: 'Aborting commit due to empty commit message.', 
            type: 'error' 
          };
        }
        
        const result = gitSimulator.commit(repo, message, user);
        return {
          output: result.output,
          type: result.output.includes('fatal') || result.output.includes('nothing to commit') ? 'error' : 'success',
          updatedRepo: result.repo
        };
      }

      case 'log': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        const output = gitSimulator.log(repo);
        return { 
          output, 
          type: output.includes('fatal') ? 'error' : 'output' 
        };
      }

      case 'branch': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        
        const deleteMode = args[0] === '-d';
        const branchName = deleteMode ? args[1] : args[0];
        
        const result = gitSimulator.branch(repo, branchName, { delete: deleteMode });
        return {
          output: result.output,
          type: result.output.includes('error') ? 'error' : 'output',
          updatedRepo: result.repo
        };
      }

      case 'checkout': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        
        const createMode = args[0] === '-b';
        const branchName = createMode ? args[1] : args[0];
        
        if (!branchName) {
          return { output: 'error: branch name required', type: 'error' };
        }
        
        const result = gitSimulator.checkout(repo, branchName, { createBranch: createMode });
        return {
          output: result.output,
          type: result.output.includes('error') ? 'error' : 'success',
          updatedRepo: result.repo
        };
      }

      case 'merge': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        
        if (!args[0]) {
          return { output: 'error: branch name required', type: 'error' };
        }
        
        const result = gitSimulator.merge(repo, args[0]);
        return {
          output: result.output,
          type: result.output.includes('fatal') ? 'error' : 'success',
          updatedRepo: result.repo
        };
      }

      case 'clone': {
        const repoName = args[0];
        if (!repoName) {
          return { output: 'fatal: You must specify a repository to clone.', type: 'error' };
        }
        
        const result = gitSimulator.clone(repoName, user);
        return {
          output: result.output,
          type: 'success',
          newRepo: result.repo
        };
      }

      case 'remote': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        
        const subCmd = args[0];
        const name = args[1];
        const url = args[2];
        
        const result = gitSimulator.remote(repo, subCmd, name, url);
        return {
          output: result.output,
          type: result.output.includes('fatal') ? 'error' : 'output',
          updatedRepo: result.repo
        };
      }

      case 'push': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        
        const remoteName = args[0] || 'origin';
        const branchName = args[1];
        
        const result = gitSimulator.push(repo, remoteName, branchName);
        return {
          output: result.output,
          type: result.output.includes('fatal') || result.output.includes('error') ? 'error' : 'success',
          updatedRepo: result.repo
        };
      }

      case 'pull': {
        if (!repo) {
          return { output: 'fatal: not a git repository', type: 'error' };
        }
        
        const remoteName = args[0] || 'origin';
        const branchName = args[1];
        
        const result = gitSimulator.pull(repo, remoteName, branchName);
        return {
          output: result.output,
          type: result.output.includes('fatal') ? 'error' : 'success',
          updatedRepo: result.repo
        };
      }

      default:
        return { 
          output: `git: '${subcommand}' is not a git command. See 'help'.`, 
          type: 'error' 
        };
    }
  }
}

export const commandParser = new CommandParser();

