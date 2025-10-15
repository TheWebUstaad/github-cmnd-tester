# Installation Verification Guide

## Pre-Installation Checklist

### System Requirements
- [ ] Node.js v18 or higher installed
- [ ] npm v8 or higher installed
- [ ] Modern web browser (Chrome, Firefox, Edge, Safari)
- [ ] 500MB free disk space

### Verify Node & npm
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show v8.x.x or higher
```

---

## Installation Steps

### Step 1: Install Dependencies
```bash
npm install
```

**Expected Output:**
```
added 200+ packages in 30s
```

**Verify Installation:**
```bash
npm list --depth=0
```

Should show:
- ✅ react@^18.2.0
- ✅ react-dom@^18.2.0
- ✅ zustand@^4.4.7
- ✅ localforage@^1.10.0
- ✅ uuid@^9.0.1
- ✅ @monaco-editor/react@^4.6.0
- ✅ vite@^5.0.8
- ✅ typescript@^5.2.2
- ✅ tailwindcss@^3.3.6

---

## Development Server Test

### Step 2: Start Dev Server
```bash
npm run dev
```

**Expected Output:**
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 3: Verify in Browser

1. Open `http://localhost:5173`
2. Page should load within 2-3 seconds
3. No console errors (press F12)

---

## Feature Verification Checklist

### Visual Elements
- [ ] Header with "Git Sandbox" title visible
- [ ] Profile icon in top-right corner
- [ ] Terminal on left side (dark background)
- [ ] Repository Viewer on right side
- [ ] Two tabs: "Repository Viewer" and "Practice Lessons"

### Terminal Tests
```bash
# Test 1: Help command
help
# Expected: Show list of commands

# Test 2: Initialize repo
git init test-repo
# Expected: "Initialized empty Git repository"

# Test 3: Check status
git status
# Expected: "No commits yet"

# Test 4: Create file
touch test.txt
# Expected: No output (success)

# Test 5: List files
ls
# Expected: Shows "test.txt"

# Test 6: Stage file
git add test.txt
# Expected: No output (success)

# Test 7: Commit
git commit -m "Test commit"
# Expected: Shows commit hash and files changed

# Test 8: View log
git log
# Expected: Shows commit with message "Test commit"

# Test 9: Clear terminal
clear
# Expected: Terminal clears
```

### Repository Viewer Tests
- [ ] Click "Files" tab
- [ ] See test.txt in file tree
- [ ] Click on test.txt
- [ ] Editor tab appears
- [ ] Monaco editor loads
- [ ] Can type in editor
- [ ] Save button works

### Commit Graph Tests
- [ ] Click "Commits" tab
- [ ] See commit "Test commit"
- [ ] See commit author info
- [ ] See timestamp
- [ ] See commit hash (7 chars)
- [ ] See branch indicator (main)

### Profile Tests
- [ ] Click profile icon
- [ ] Modal opens
- [ ] Can select avatar
- [ ] Can enter name
- [ ] Can enter email
- [ ] Save button works
- [ ] Profile updates in header

### Practice Lessons Tests
- [ ] Click "Practice Lessons" tab
- [ ] See 7 exercises listed
- [ ] Click "Getting Started with Git"
- [ ] See step-by-step instructions
- [ ] Progress bar visible
- [ ] Can click "Show hint"
- [ ] Back button works

### Data Persistence Tests
- [ ] Make some commits
- [ ] Refresh browser (F5)
- [ ] Data still there
- [ ] Terminal history preserved

### Export/Import Tests
- [ ] Click "Data" dropdown
- [ ] Click "Export Data"
- [ ] JSON file downloads
- [ ] File size > 0 bytes
- [ ] Can open and read JSON
- [ ] Click "Import Data"
- [ ] Can select file
- [ ] Data restores correctly

---

## Production Build Test

### Step 4: Build for Production
```bash
npm run build
```

**Expected Output:**
```
vite v5.x.x building for production...
✓ XXX modules transformed.
dist/index.html                  X.XX kB
dist/assets/index-XXXXX.css      XX.XX kB
dist/assets/index-XXXXX.js       XXX.XX kB
✓ built in Xs
```

### Step 5: Preview Production Build
```bash
npm run preview
```

**Expected Output:**
```
  ➜  Local:   http://localhost:4173/
```

### Step 6: Test Production Build
1. Open `http://localhost:4173`
2. Test all features again
3. Should work identically to dev mode

---

## Performance Benchmarks

### Initial Load
- [ ] Page loads in < 3 seconds
- [ ] No console errors
- [ ] All assets load successfully

### Terminal Performance
- [ ] Commands execute instantly (< 100ms)
- [ ] No lag when typing
- [ ] History navigation smooth

### Editor Performance
- [ ] Monaco loads in < 2 seconds
- [ ] Typing feels responsive
- [ ] Syntax highlighting works
- [ ] Save operation instant

### UI Performance
- [ ] Tab switching instant
- [ ] File tree updates fast
- [ ] Commit graph renders quickly
- [ ] No visual glitches

---

## Common Issues & Solutions

### Issue 1: Dependencies Won't Install
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue 2: Port 5173 Already in Use
**Solution:**
```bash
# Use different port
npm run dev -- --port 3000
```

### Issue 3: Monaco Editor Not Loading
**Solution:**
- Check internet connection (Monaco loads from CDN)
- Check browser console for errors
- Try different browser

### Issue 4: TypeScript Errors
**Solution:**
```bash
# Reinstall TypeScript
npm install -D typescript @types/react @types/react-dom
```

### Issue 5: Tailwind Styles Not Working
**Solution:**
```bash
# Verify Tailwind files exist
ls tailwind.config.js postcss.config.js

# Rebuild
npm run build
```

---

## Browser Compatibility Test

Test in multiple browsers:

### Chrome/Edge (Recommended)
- [ ] All features work
- [ ] Performance excellent
- [ ] No visual issues

### Firefox
- [ ] All features work
- [ ] Performance good
- [ ] No visual issues

### Safari
- [ ] All features work
- [ ] Performance good
- [ ] Check for any styling issues

---

## Final Verification Checklist

### Code Quality
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] No console errors
- [ ] All imports resolve

### Functionality
- [ ] All 12 Git commands work
- [ ] All 7 exercises accessible
- [ ] File editing works
- [ ] Data persists
- [ ] Export/import works

### UI/UX
- [ ] Responsive layout
- [ ] Professional appearance
- [ ] Smooth animations
- [ ] Intuitive navigation

### Documentation
- [ ] README.md complete
- [ ] SETUP.md helpful
- [ ] USAGE.md comprehensive
- [ ] All guides accurate

---

## Success Criteria

**Installation is successful if:**

✅ `npm install` completes without errors  
✅ `npm run dev` starts server  
✅ Page loads at http://localhost:5173  
✅ Can initialize repository  
✅ Can create and commit files  
✅ Can create and merge branches  
✅ File editor works  
✅ Commit graph displays  
✅ Practice lessons accessible  
✅ Data persists on refresh  
✅ Export/import works  
✅ No console errors  

---

## Quick Smoke Test (2 minutes)

Run this complete test sequence:

```bash
# Terminal commands
git init smoke-test
touch app.js
git add app.js
git commit -m "Smoke test"
git branch feature
git checkout feature
touch test.js
git add test.js
git commit -m "Add test"
git checkout main
git merge feature
git log
```

**Expected Results:**
- ✅ Repository created
- ✅ Files created
- ✅ Commits successful
- ✅ Branches work
- ✅ Merge successful
- ✅ Log shows 2 commits
- ✅ File tree shows both files
- ✅ Commit graph shows history

---

## Support

If verification fails:

1. Check this guide's troubleshooting section
2. Review error messages carefully
3. Check browser console (F12)
4. Verify Node.js version
5. Try in incognito/private mode
6. Clear browser cache
7. Reinstall dependencies

---

## ✅ Installation Complete!

If all checks pass, your Git Sandbox installation is complete and ready to use!

Next steps:
- Try the practice exercises
- Experiment with Git commands
- Share with others
- Enjoy learning Git! 🚀

**Happy Learning!** 🎓

