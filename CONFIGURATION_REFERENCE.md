# 🔧 Configuration Reference - Backend Ignore

## File 1: netlify.toml (Main Deployment Config)

```toml
[build]
command = "npm run build:client"
publish = "dist"
ignore = "git diff --quiet HEAD^ HEAD -- server/ drizzle/ *.sql db.ts storage.ts"
```

### What Each Line Does:

#### `command = "npm run build:client"`
- **What it does**: Tells Netlify what command to run
- **Why**: Only builds frontend (from package.json script)
- **Alternative**: `vite build` (same thing)
- **Important**: Does NOT run backend build

#### `publish = "dist"`
- **What it does**: Tells Netlify what folder to upload
- **Why**: `dist/` contains built React app from Vite
- **Result**: Only `dist/` contents published to web
- **Alternative**: Could use `dist/` path if nested

#### `ignore = "git diff --quiet HEAD^ HEAD -- server/ drizzle/ *.sql db.ts storage.ts"`
- **What it does**: Checks if only backend files changed
- **Why**: Skip rebuild if no frontend changes
- **Result**: Saves time and resources
- **How**: 
  - `git diff` = Compare last 2 commits
  - `HEAD^ HEAD` = Previous commit to current
  - `-- server/ drizzle/` = Check these folders
  - If ONLY these folders changed → Don't redeploy

---

## File 2: .netlifyignore (File Exclusion)

```
# Ignore backend completely
server/
drizzle/
*.sql
db.ts
storage.ts
routers.ts

# Ignore development files
.qodo/
patches/
*.bak
todo.md

# Ignore database files
*.db
*.sqlite
*.sqlite3

# Ignore environment files
.env.local
.env.*.local

# Ignore test files
vitest.config.ts
*.test.ts
*.test.tsx
*.spec.ts
*.spec.tsx

# Ignore build artifacts for backend
dist/

# Keep only frontend in deployment
```

### What Each Line Does:

#### `server/`
- Excludes entire backend folder
- Netlify won't copy it to build environment
- Saves time and storage

#### `drizzle/`
- Excludes database migrations
- Not needed for frontend deployment
- Not copied to Netlify

#### `*.sql`
- Excludes all SQL files
- Example: `schema.sql`, `migrations.sql`
- Not needed on Netlify

#### `db.ts`
- Excludes database connection file
- Frontend doesn't use it
- Excluded from bundle

#### `storage.ts`
- Excludes storage/file handling code
- Backend-only file
- Not used in frontend

#### `.qodo/`, `patches/`, `*.bak`
- Excludes workflow and backup files
- Cleanup/organization
- Reduces deployment size

#### `*.test.ts`, `*.spec.ts`
- Excludes test files
- Not needed in production
- Reduces deployed app size

#### `vitest.config.ts`
- Excludes test configuration
- Not needed on Netlify
- Only used locally

---

## File 3: package.json (Build Script)

```json
{
  "scripts": {
    "build:client": "vite build"
  }
}
```

### What It Does:

#### `"build:client": "vite build"`
- **Command**: `npm run build:client`
- **Action**: Vite builds frontend (client folder only)
- **Output**: Creates `dist/` folder
- **Netlify runs this**: Yes, via netlify.toml

---

## How They Work Together

### Scenario 1: You Update Frontend
```
1. You modify client/src/App.tsx
2. Push to GitHub
3. Netlify detects changes in client/
4. Runs: npm run build:client
5. Builds frontend → dist/
6. Deploys dist/ to web ✅
```

### Scenario 2: You Update Backend
```
1. You modify server/db.ts
2. Push to GitHub
3. Netlify checks: "Did client/ change?"
4. No → Ignore rule triggers
5. Skips build and deploy ⏭️
6. No unnecessary redeploy ✅
```

### Scenario 3: You Update Both
```
1. You modify client/App.tsx AND server/db.ts
2. Push to GitHub
3. Netlify detects changes in client/
4. Runs: npm run build:client
5. Builds frontend → dist/
6. Ignores server code
7. Deploys dist/ only ✅
```

---

## File Hierarchy During Deployment

```
Your Repository (Git)
│
├─ client/               ← SCANNED ✅
│  ├─ src/
│  │  ├─ App.tsx        ← Compiled into JS
│  │  ├─ main.tsx       ← Entry point
│  │  └─ components/    ← All compiled
│  ├─ public/           ← Copied to dist/
│  └─ index.html        ← Template for build
│
├─ shared/              ← INCLUDED ✅
│  └─ types.ts          ← Used by client
│
├─ server/              ← IGNORED ❌
│  ├─ _core/
│  └─ db.ts
│
├─ drizzle/             ← IGNORED ❌
│  ├─ migrations/
│  └─ schema.ts
│
├─ node_modules/        ← REBUILT ✅
│
├─ netlify.toml         ← PROCESSED ✅
├─ .netlifyignore       ← PROCESSED ✅
└─ package.json         ← PROCESSED ✅
         ↓
    Build Process
         ↓
Netlify Build Server
│
├─ Runs: npm install
├─ Runs: npm run build:client
├─ Creates: dist/
│  ├─ index.html
│  ├─ assets/main.js
│  ├─ assets/styles.css
│  └─ logo.png
│
└─ Uploads to: Netlify Servers
   └─ Website Live ✅
```

---

## What's NOT in Deploy

### Excluded Files:
```
❌ server/           (Backend code)
❌ drizzle/          (Database migrations)
❌ *.sql             (SQL files)
❌ db.ts             (Database config)
❌ storage.ts        (File storage)
❌ routers.ts        (API routers)
❌ .env              (Environment secrets)
❌ .git/             (Version history)
❌ patches/          (Package patches)
❌ *.test.ts         (Test files)
❌ vite.config.ts.bak (Backup files)
```

### Excluded But Necessary Locally:
```
✅ server/           (Kept for local dev)
✅ drizzle/          (Kept for local dev)
✅ .env              (Kept for local secrets)
❌ Netlify: Doesn't have these
```

---

## Configuration Options Explained

### In netlify.toml

#### `[build]` Section
```toml
[build]
# Configuration for build process
```

#### `command` Option
```toml
command = "npm run build:client"
# Alternative values:
# "vite build"              (direct vite command)
# "npm run build:client"    (via package.json script) ✅ Current
# "npm run build"           (would include backend - NO!)
```

#### `publish` Option
```toml
publish = "dist"
# Alternative values:
# "dist"                    (Vite output) ✅ Current
# "dist/client"             (if nested different way)
# "build"                   (if using different builder)
```

#### `ignore` Option
```toml
ignore = "git diff --quiet HEAD^ HEAD -- server/ drizzle/ *.sql db.ts storage.ts"

# How it works:
# 1. git diff = Compare commits
# 2. HEAD^ HEAD = Previous vs current
# 3. -- = Files to check
# 4. server/ = Check this folder
# 5. If ONLY these changed → Don't deploy

# Can add more folders:
ignore = "git diff --quiet HEAD^ HEAD -- server/ drizzle/ docs/ old_files/"
```

---

## Caching Configuration

```toml
# Cache static assets long-term
[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

# Don't cache HTML (always get latest)
[[headers]]
  for = "/index.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

**What this does**:
- Static JS/CSS cached for 1 year
- index.html always fetches latest
- Better performance + updates work

---

## SPA Routing Configuration

```toml
# Send all routes to index.html (React Router)
[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

**What this does**:
- User visits `/about` → serves `/index.html`
- React Router handles the page
- No 404 errors
- Required for React apps

---

## How to Modify

### To Add More Ignored Files:

**In netlify.toml:**
```toml
ignore = "git diff --quiet HEAD^ HEAD -- server/ drizzle/ *.sql db.ts storage.ts NEW_FOLDER/"
```

**In .netlifyignore:**
```
server/
drizzle/
*.sql
db.ts
storage.ts
NEW_FOLDER/    ← Add here
```

### To Change Build Command:

**Instead of npm script, use Vite directly:**
```toml
command = "vite build"
```

### To Change Publish Folder:

**If you configure Vite differently:**
```toml
publish = "build"  # If Vite outputs to "build" instead of "dist"
```

---

## Testing Configuration Locally

```bash
# Build exactly as Netlify will
npm run build:client

# Check what's in dist/
ls -la dist/
# Should show: index.html, assets/, logo.png

# Test that backend is NOT in dist
ls -la dist/server/
# Should error: dist/server/ doesn't exist ✅
```

---

## ✅ Summary

| File | Purpose | Key Setting |
|------|---------|------------|
| `netlify.toml` | Tells Netlify how to deploy | `command = "npm run build:client"` |
| `.netlifyignore` | Tells Netlify what to exclude | `server/` (and others) |
| `package.json` | Has build script | `"build:client": "vite build"` |

**Result**: Backend completely ignored, frontend deployed! ✅
