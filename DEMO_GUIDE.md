# Git Sandbox - Demo Guide

## 🎬 Quick Demo Scenarios

### Scenario 1: First-Time User Experience (5 minutes)

**Step 1: Set Up Profile**
1. Open the app
2. Click on profile icon (top right)
3. Select an avatar
4. Enter name: "John Doe"
5. Enter email: "john@example.com"
6. Click "Save Profile"

**Step 2: Initialize First Repository**
```bash
git init my-first-repo
```
Output: "Initialized empty Git repository in my-first-repo/.git/"

**Step 3: Create a File**
```bash
touch README.md
```

**Step 4: Check Status**
```bash
git status
```
Notice: README.md shown as untracked

**Step 5: Add File**
```bash
git add README.md
```

**Step 6: Check Status Again**
```bash
git status
```
Notice: README.md now in "Changes to be committed"

**Step 7: Make First Commit**
```bash
git commit -m "Initial commit"
```
Output: Shows commit hash and files changed

**Step 8: View History**
```bash
git log
```
See your first commit!

---

### Scenario 2: Working with Branches (10 minutes)

**Setup:**
```bash
git init branch-demo
touch app.js
git add app.js
git commit -m "Add app.js"
```

**Create Branch:**
```bash
git branch feature-login
```

**Switch to Branch:**
```bash
git checkout feature-login
```

**Add Feature:**
```bash
touch login.js
git add login.js
git commit -m "Add login feature"
```

**Switch Back:**
```bash
git checkout main
```
Notice: login.js not visible in file tree

**Merge Feature:**
```bash
git merge feature-login
```
Notice: login.js now appears in main branch

**View Branches:**
```bash
git branch
```

---

### Scenario 3: Complete Workflow (15 minutes)

**Initialize Project:**
```bash
git init my-website
```

**Create Project Files:**
```bash
touch index.html
touch style.css
touch script.js
```

**Check What's New:**
```bash
git status
```

**Stage All Files:**
```bash
git add .
```

**Commit:**
```bash
git commit -m "Initial project structure"
```

**Create Development Branch:**
```bash
git checkout -b develop
```

**Add More Files:**
```bash
touch about.html
touch contact.html
```

**Stage and Commit:**
```bash
git add .
git commit -m "Add about and contact pages"
```

**View Log:**
```bash
git log
```

**Switch to Main:**
```bash
git checkout main
```

**Merge Develop:**
```bash
git merge develop
```

**View Final Status:**
```bash
git status
```

---

### Scenario 4: File Editing Demo (8 minutes)

**Setup:**
```bash
git init editor-demo
touch app.js
git add app.js
git commit -m "Add app.js"
```

**Edit File:**
1. Click on "Files" tab (right pane)
2. Click on "app.js" in file tree
3. Click "Editor" tab
4. Type some code:
   ```javascript
   console.log("Hello Git Sandbox!");
   ```
5. Click "Save"

**Check Status:**
```bash
git status
```
Notice: app.js shown as modified

**View Changes:**
```bash
git add app.js
git commit -m "Add console log"
```

**Edit Again:**
1. Go back to editor
2. Add more code:
   ```javascript
   function greet() {
     console.log("Welcome!");
   }
   ```
3. Save
4. Stage and commit changes

---

### Scenario 5: Remote Operations Demo (7 minutes)

**Setup Repository:**
```bash
git init remote-demo
touch README.md
git add README.md
git commit -m "Initial commit"
```

**Add Remote:**
```bash
git remote add origin https://github.com/user/repo.git
```

**List Remotes:**
```bash
git remote -v
```

**Push to Remote:**
```bash
git push origin main
```

**View Remote Status:**
```bash
git remote
```

---

### Scenario 6: Practice Lessons (Variable Time)

**Start Exercise 1:**
1. Click "Practice Lessons" tab
2. Select "Getting Started with Git"
3. Follow step-by-step instructions
4. Complete all steps
5. See progress bar fill up
6. Get completion badge

**Continue with More Exercises:**
- Complete Exercise 2: "Your First Commit"
- Complete Exercise 3: "Working with Branches"
- Track overall progress

---

## 🎯 Demo Tips

### For Live Presentations

1. **Start Clean:**
   - Clear browser data or use incognito mode
   - Fresh start shows better UX

2. **Show Features Progressively:**
   - Terminal first
   - Then file tree
   - Then editor
   - Finally lessons

3. **Highlight Key Features:**
   - Command history (↑/↓ arrows)
   - Real-time file status updates
   - Commit graph visualization
   - Export/Import functionality

4. **Common Commands to Demo:**
   ```bash
   help          # Show all commands
   git init      # Start repo
   touch file    # Create file
   git status    # Check status
   git add .     # Stage all
   git commit    # Commit changes
   git log       # View history
   git branch    # Work with branches
   ```

### Interactive Demo Points

1. **Show Error Handling:**
   ```bash
   git status  # Before init - shows error
   git commit  # Without staging - shows error
   ```

2. **Demonstrate File Status Colors:**
   - Red/❓ = Untracked
   - Yellow/✏️ = Modified
   - Green/✅ = Staged
   - Blue/📝 = Committed

3. **Show Commit Graph:**
   - Create multiple commits
   - Show branch visualization
   - Point out commit details

4. **Highlight Monaco Editor:**
   - Syntax highlighting
   - Multiple languages
   - Save functionality

### Presentation Script (5-minute version)

**Minute 1:** Introduction
- "Git Sandbox is a browser-based Git learning environment"
- "No installation needed, everything runs in browser"
- "Safe to experiment, can't break anything"

**Minute 2:** Basic Commands
```bash
git init my-demo
touch app.js
git add app.js
git commit -m "First commit"
```

**Minute 3:** File Editing
- Click file in tree
- Edit in Monaco
- Show syntax highlighting
- Save and commit

**Minute 4:** Branches
```bash
git branch feature
git checkout feature
git merge feature
```

**Minute 5:** Practice Lessons
- Show exercise list
- Demo one step
- Show auto-validation
- Highlight progress tracking

---

## 📊 Feature Showcase Checklist

During demo, make sure to show:

- [ ] Terminal interface
- [ ] Command history (↑/↓)
- [ ] File tree with status icons
- [ ] Monaco code editor
- [ ] Commit graph visualization
- [ ] Branch creation and switching
- [ ] Merge operations
- [ ] Practice lessons
- [ ] Progress tracking
- [ ] Profile settings
- [ ] Export/Import data
- [ ] Real-time updates
- [ ] Error messages
- [ ] Help command
- [ ] Status bar info

---

## 🎓 Teaching Scenarios

### Classroom Use (45-minute session)

**Minutes 1-10:** Introduction
- What is Git?
- Why learn Git?
- Demo basic workflow

**Minutes 11-25:** Guided Practice
- Students follow Exercise 1-3
- Instructor shows on screen
- Students do on their machines

**Minutes 26-40:** Free Exploration
- Students complete remaining exercises
- Experiment with commands
- Ask questions

**Minutes 41-45:** Review
- What did we learn?
- Common mistakes
- Best practices

### Workshop Use (2-hour session)

**Hour 1:** Basics
- All basic commands
- Complete Exercises 1-4
- Hands-on practice

**Hour 2:** Advanced
- Branching workflows
- Remotes
- Complete Exercises 5-7
- Real-world scenarios

---

## 💡 Demo Highlights

### Unique Features to Emphasize

1. **No Installation Required**
   - Just open browser
   - No Git installation needed
   - No server setup

2. **Safe Learning Environment**
   - Can't break anything
   - Reset anytime
   - Unlimited experiments

3. **Instant Feedback**
   - Real-time status updates
   - Visual file changes
   - Commit graph

4. **Guided Learning**
   - Step-by-step exercises
   - Auto-validation
   - Hints available

5. **Persistent Progress**
   - Data saved in browser
   - Resume anytime
   - Export for backup

---

## 🚀 Quick Start for Demos

**One-Line Demo:**
```bash
git init demo && touch file.txt && git add . && git commit -m "Demo" && git log
```

**Three-Command Demo:**
```bash
git init quick-demo
touch app.js && git add app.js && git commit -m "Add app"
git log
```

**Branch Demo:**
```bash
git checkout -b feature && touch new.js && git add . && git commit -m "Feature" && git checkout main && git merge feature
```

---

## 📱 Social Media Demo (30 seconds)

```bash
# Quick Twitter/LinkedIn demo
git init awesome-project
touch README.md app.js
git add .
git commit -m "🚀 First commit!"
git log
# "And that's Git Sandbox - learn Git in your browser! 🎓"
```

---

**Ready to demo!** Pick any scenario above and showcase the power of Git Sandbox! 🎉

