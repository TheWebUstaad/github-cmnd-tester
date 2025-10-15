# Git Sandbox - Usage Guide

## Complete Command Reference

### Repository Commands

#### `git init [repo-name]`
Initialize a new Git repository.

**Example:**
```bash
git init my-project
```

#### `git status`
Show the working tree status.

**Example:**
```bash
git status
```

### File Commands

#### `touch <filename>`
Create a new file in the working directory.

**Example:**
```bash
touch README.md
touch src/app.js
```

#### `ls`
List all files in the working tree.

**Example:**
```bash
ls
```

### Staging Commands

#### `git add <file>`
Add file to staging area.

**Examples:**
```bash
git add README.md
git add src/app.js
```

#### `git add .`
Add all files to staging area.

**Example:**
```bash
git add .
```

### Commit Commands

#### `git commit -m "message"`
Create a new commit with staged changes.

**Example:**
```bash
git commit -m "Add README file"
git commit -m "Fix bug in authentication"
```

#### `git log`
Show commit history.

**Example:**
```bash
git log
```

### Branch Commands

#### `git branch`
List all branches (* indicates current branch).

**Example:**
```bash
git branch
```

#### `git branch <name>`
Create a new branch.

**Example:**
```bash
git branch feature-login
git branch develop
```

#### `git branch -d <name>`
Delete a branch.

**Example:**
```bash
git branch -d old-feature
```

#### `git checkout <branch>`
Switch to a different branch.

**Example:**
```bash
git checkout develop
git checkout main
```

#### `git checkout -b <branch>`
Create and switch to a new branch.

**Example:**
```bash
git checkout -b feature-dashboard
```

### Merge Commands

#### `git merge <branch>`
Merge specified branch into current branch.

**Example:**
```bash
git checkout main
git merge feature-login
```

### Remote Commands

#### `git remote`
List all remotes.

**Example:**
```bash
git remote
```

#### `git remote -v`
List all remotes with URLs.

**Example:**
```bash
git remote -v
```

#### `git remote add <name> <url>`
Add a new remote.

**Example:**
```bash
git remote add origin https://github.com/user/repo.git
```

#### `git push [remote] [branch]`
Push commits to remote repository.

**Examples:**
```bash
git push
git push origin main
git push origin develop
```

#### `git pull [remote] [branch]`
Pull commits from remote repository.

**Examples:**
```bash
git pull
git pull origin main
```

#### `git clone <repo-name>`
Clone a repository.

**Example:**
```bash
git clone my-project
```

### System Commands

#### `help`
Show all available commands.

**Example:**
```bash
help
```

#### `clear`
Clear the terminal screen.

**Example:**
```bash
clear
```

## Common Workflows

### Basic Workflow

```bash
# Initialize repository
git init my-project

# Create a file
touch README.md

# Check status
git status

# Stage the file
git add README.md

# Commit
git commit -m "Initial commit"

# View history
git log
```

### Working with Branches

```bash
# Create and switch to new branch
git checkout -b feature-branch

# Create some files
touch feature.js

# Stage and commit
git add feature.js
git commit -m "Add feature"

# Switch back to main
git checkout main

# Merge the feature
git merge feature-branch

# Delete the feature branch
git branch -d feature-branch
```

### Working with Remotes

```bash
# Add a remote
git remote add origin https://github.com/user/repo.git

# Push to remote
git push origin main

# View remotes
git remote -v

# Pull from remote
git pull origin main
```

### Multiple Files Workflow

```bash
# Create multiple files
touch index.html
touch style.css
touch app.js

# Stage all files
git add .

# Commit all
git commit -m "Add initial project files"

# Check status
git status
```

## File Status Reference

- **🔴 Untracked** - New file not tracked by Git
- **🟡 Modified** - File changed but not staged
- **🟢 Staged** - File ready to be committed
- **🔵 Committed** - File saved in repository
- **❌ Deleted** - File marked for deletion

## Tips & Best Practices

1. **Commit Often**
   - Make small, focused commits
   - Write clear commit messages

2. **Use Branches**
   - Create branches for new features
   - Keep main branch stable

3. **Check Status Frequently**
   - Use `git status` before committing
   - Verify what will be committed

4. **Write Good Commit Messages**
   - Be descriptive but concise
   - Use present tense ("Add feature" not "Added feature")

5. **Practice with Exercises**
   - Complete all practice lessons
   - Learn Git workflows step-by-step

## Keyboard Shortcuts

- **↑/↓ Arrow Keys** - Navigate command history
- **Enter** - Execute command
- **Tab** - Auto-complete (future feature)

## Error Messages

### "fatal: not a git repository"
You need to initialize a repository first with `git init`.

### "Nothing specified, nothing added"
You need to specify a file to add: `git add <filename>`.

### "Aborting commit due to empty commit message"
You need to provide a commit message: `git commit -m "message"`.

### "fatal: A branch named 'X' already exists"
The branch name is already taken. Choose a different name.

### "error: Cannot delete branch 'X' checked out"
You cannot delete the branch you're currently on. Switch to another branch first.

## Learning Path

### Beginner (Exercises 1-2)
- Initialize repositories
- Create and commit files
- Understand Git basics

### Intermediate (Exercises 3-5)
- Work with branches
- Merge branches
- Use remotes

### Advanced (Exercises 6-7)
- Complex workflows
- Multiple files
- Best practices

## Need Help?

- Type `help` in terminal for command list
- Check practice lessons for guided tutorials
- Experiment freely - everything is sandboxed!

