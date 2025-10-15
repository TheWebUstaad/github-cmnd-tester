# Git Sandbox - Setup Guide

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
git-sandbox/
├── src/
│   ├── components/
│   │   ├── Terminal/
│   │   │   ├── Terminal.tsx       # Main terminal component
│   │   │   └── parser.ts          # Command parser logic
│   │   ├── RepoViewer/
│   │   │   ├── FileTree.tsx       # File browser
│   │   │   ├── FileEditor.tsx     # Code editor with Monaco
│   │   │   ├── CommitGraph.tsx    # Commit history viewer
│   │   │   └── RepoViewer.tsx     # Main repo viewer
│   │   ├── Lessons/
│   │   │   └── LessonPanel.tsx    # Practice exercises
│   │   └── UI/
│   │       ├── Header.tsx         # Top navigation
│   │       └── ProfileModal.tsx   # User profile settings
│   ├── stores/
│   │   ├── repoStore.ts           # Repository state
│   │   ├── userStore.ts           # User profile state
│   │   └── terminalStore.ts       # Terminal history state
│   ├── utils/
│   │   ├── gitSimulator.ts        # Core Git simulation logic
│   │   └── persistence.ts         # LocalForage wrapper
│   ├── lessons/
│   │   └── exercises.ts           # Practice exercises data
│   ├── types/
│   │   └── index.ts               # TypeScript types
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## Features

### ✅ Implemented Features

1. **Git Command Simulation**
   - `git init` - Initialize repository
   - `git status` - Check repository status
   - `git add` - Stage files
   - `git commit` - Commit changes
   - `git log` - View commit history
   - `git branch` - Create/list branches
   - `git checkout` - Switch branches
   - `git merge` - Merge branches
   - `git remote` - Manage remotes
   - `git push/pull` - Simulate remote operations
   - `git clone` - Clone repositories

2. **Interactive Terminal**
   - Command history (arrow keys)
   - Auto-complete suggestions
   - Realistic Git output
   - Command parsing

3. **File Management**
   - Visual file tree
   - Monaco code editor
   - File status tracking
   - Syntax highlighting

4. **Commit Visualization**
   - Commit graph
   - Branch visualization
   - Commit details
   - Author information

5. **Practice Exercises**
   - 7 guided exercises
   - Auto-validation
   - Progress tracking
   - Hints and tips

6. **Data Persistence**
   - LocalForage/IndexedDB storage
   - Export/Import functionality
   - Browser-based persistence

7. **User Profile**
   - Custom name/email
   - Avatar selection
   - Profile management

## Usage Guide

### Getting Started

1. **Set Your Profile:**
   - Click on your profile icon in the header
   - Enter your name and email
   - Choose an avatar

2. **Initialize a Repository:**
   ```bash
   git init my-first-repo
   ```

3. **Create Files:**
   ```bash
   touch README.md
   ```

4. **Make Your First Commit:**
   ```bash
   git add README.md
   git commit -m "Initial commit"
   ```

### Practice Lessons

1. Click on "Practice Lessons" tab
2. Select an exercise
3. Follow step-by-step instructions
4. Complete all steps to earn progress

### File Editing

1. Create files using `touch` command
2. Click on files in the file tree
3. Edit in Monaco editor
4. Save changes
5. Stage and commit

### Data Management

- **Export:** Click "Data" → "Export Data" to download your repositories
- **Import:** Click "Data" → "Import Data" to restore from a file

## Tips

- Use `help` command to see all available commands
- Press ↑/↓ arrow keys to navigate command history
- Use `clear` to clear the terminal
- Switch between Repository Viewer and Practice Lessons tabs
- All data is stored locally in your browser

## Troubleshooting

### Terminal not responding
- Refresh the page
- Check browser console for errors

### Lost data
- Import from previously exported JSON file
- Note: Clearing browser cache will delete all data

### Monaco editor not loading
- Check internet connection (CDN dependency)
- Try refreshing the page

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with IndexedDB support

## License

MIT - Free to use for educational purposes

