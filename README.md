# Git Sandbox — Frontend-Only Project

**Zubaan:** urdu english both

**Maqsad:** Ek interactive, *fake-but-real* Git learning environment jahan students browser mein hi Git commands practice kar saken. Isme koi backend nahi — sab kuch frontend (React) aur browser storage (localStorage / IndexedDB) se chal raha hoga. AI agent is README ko follow karke components generate kar sakta hai.

---

## Features

- **Dual-pane UI:** left pane _Git Terminal_ (command input, history), right pane _System / Repo Viewer_ (file tree, file editor, commit history, profile view).
- **Command simulator:** `git init`, `git add`, `git commit`, `git status`, `git log`, `git branch`, `git checkout`, `git merge`, `git clone` (simulated), `git push` (simulated), `git pull` (simulated), `git remote add` (simulated). Har command ka realistic output aur side-effects (file status, commits, branches) browser mein reflect hota hai.
- **Fake remote repos:** Local "remotes" ko simulate karna — students ek dummy remote create kar ke `git clone` aur `git push` practise kar sakte hain (sari data browser-only).
- **Repo & profile creation:** Student apna Git profile bana sakta hai (name, email, avatar) aur ek fake repo create kar sakta hai jo UI mein dikhega.
- **File editor:** Simple code editor (Monaco ya CodeMirror) for editing files in repo; save kare to working tree update ho.
- **Commit graph & log:** Commit history, author, message, diff summary — sab local data se generate.
- **Practice tasks / lessons:** Pre-built step-by-step exercises with expected commands and auto-checking (optional) — progress saved in localStorage.
- **Sandboxed terminal:** Commands are parsed by frontend logic (no real shell execution). Output strings mimic real Git.
- **Persistence:** localStorage / IndexedDB use kar ke user state save hota hai (profiles, repos, commits, editor content). Is tarah same browser pe wapis aaye to sab saved rahega.
- **No external fetching:** Project koi external repo ya API nahi fetch karega — sab dummy data aur user-generated content hi use hogi.

---

## Tech Stack (Recommended)

- React (V18+)
- Vite (fast dev server)
- TypeScript (recommended, optional)
- Zustand / Redux Toolkit (state)
- Monaco Editor or CodeMirror (file editor)
- uuid (unique ids)
- localForage (IndexedDB wrapper) ya direct localStorage
- TailwindCSS for UI (optional)

---

## Project Structure (suggested)

```
src/
  components/
    Terminal/
      Terminal.tsx
      parser.ts       # command parser + handlers
    RepoViewer/
      FileTree.tsx
      FileEditor.tsx
      CommitGraph.tsx
    UI/
      Header.tsx
      ProfileModal.tsx
  stores/
    repoStore.ts      # repos, commits, branches, working tree
    userStore.ts
  lessons/
    exercises.ts      # predefined practice tasks
  utils/
    gitSimulator.ts   # core logic for commands and outputs
    persistence.ts    # localStorage / indexedDB helpers
  App.tsx
  main.tsx
```

---

## How It Works (overview)

1. **Command flow:** Terminal component sends raw input to `parser.ts`. Parser tokenizes command and calls corresponding handler in `gitSimulator.ts`.
2. **Simulator:** Handlers update `repoStore` — e.g., `git add` marks files staged, `git commit` creates a commit object with diff summary, author from `userStore`.
3. **UI updates:** RepoViewer reads `repoStore` and rerenders file tree, commit log, branch list.
4. **Persistence:** After each change we save minimal state snapshot to localForage/localStorage so student data persists.
5. **Fake remote:** `git remote add` will create an entry in `repoStore.remotes` with a separate repo snapshot. `git push` copies commits to remote snapshot (all in browser).

---

## Example Commands & Expected Behavior

- `git init` → naya repo object create, master/main branch ban jae.
- `git status` → working tree vs staged vs committed files show.
- `git add src/app.js` → file marked staged.
- `git commit -m "msg"` → new commit created with author and message.
- `git branch feature-x` → new branch created, checkout with `git checkout feature-x`.
- `git merge feature-x` → simulator tries three-way merge; if conflict arises, show conflict markers in files and `CONFLICT` status.
- `git clone fake-remote/myrepo` → create local copy of remote snapshot in user's repos.

Note: All outputs are textual strings created by the simulator to match real Git messaging (e.g., "On branch main", "nothing to commit, working tree clean").

---

## Setup (developer)

1. `npm create vite@latest git-sandbox --template react` (ya TypeScript template)
2. `cd git-sandbox` and `npm install` plus packages: `npm i monaco-editor localforage uuid Zustand` (ya jo store library chahae).
3. Copy suggested structure and implement `gitSimulator.ts` handlers first (this is core). Write unit tests for parser/handlers if chaho.
4. Run: `npm run dev` and open at `http://localhost:5173` (Vite default).

---

## Persistence & Privacy

- Data saved only in browser storage (`localStorage`/IndexedDB). Koi backend, server, ya external API use nahi hota.
- Agar user apna browser cache clear kare to sab data delete ho jaega — isliye export/import feature build karna accha idea hai (export JSON snapshot of repos/profile).

---

## How an AI Agent Can Help Build This

- Generate React components (Terminal, FileTree, CommitGraph) from prompts.
- Create `parser.ts` rules for commands and example outputs.
- Produce mock data for initial lessons and example repos.
- Create unit tests and sample exercises to validate student progress.

Example prompt for AI agent: "Generate a `gitSimulator.ts` function that handles `git add`, `git commit`, and `git status`. Use TypeScript interfaces for Repo, Commit, File. Return realistic textual outputs similar to Git. Do not call any external APIs."

---

## UX Suggestions (quick)

- Show command suggestions / autocomplete in terminal.
- Provide a "Run This Exercise" button that preloads a repo snapshot and expected command list.
- Offer "Show Hint" for each step and a visual diff viewer for commits.
- Allow exporting/importing repo snapshot as `.json` file for portability.

---

## Security & Limitations

- This is purely educational and sandboxed — not for running shell commands.
- Do not include any real credentials or connect to real Git providers.
- Conflicts and merges are simulated; advanced merge algorithms can be simplified.

---

## Extending (ideas)

- Add audio narration for each lesson.
- Add multi-user shareable snapshots via optional server later.
- Add badges and completed-lesson tracking.

---

## License

MIT — feel free to modify and use for teaching.

---

---

## ✅ Project Status: COMPLETE

**Ready:** Is project ka complete implementation ab available hai! Sab features implement ho chuke hain:

✅ Full Git command simulator  
✅ Dual-pane UI (Terminal + Repo Viewer)  
✅ File editor with Monaco  
✅ Commit graph visualization  
✅ 7 practice exercises with auto-validation  
✅ Browser persistence (localStorage/IndexedDB)  
✅ Export/Import functionality  
✅ User profile management  

### Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser at http://localhost:5173
```

### Documentation

- **SETUP.md** - Complete setup and installation guide
- **USAGE.md** - Full command reference and workflows
- All code is TypeScript + React + Vite + TailwindCSS

### File Structure

Complete implementation with:
- 📁 `src/components/` - All UI components
- 📁 `src/stores/` - Zustand state management
- 📁 `src/utils/` - Git simulator + persistence
- 📁 `src/lessons/` - Practice exercises
- 📁 `src/types/` - TypeScript definitions

**Ab aap is project ko run kar sakte ho aur Git commands browser mein practice kar sakte ho!** 🚀
# github-cmnd-tester
