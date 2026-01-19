# Deploying to GitHub Pages

## Steps to Deploy:

### 1. Build the static site
```bash
npm run build
```

This creates an `out` folder with your static HTML/CSS/JS files.

### 2. Push the `out` folder to your GitHub Pages branch

**Option A: If deploying to `username.github.io` (root domain):**
```bash
# Build first
npm run build

# Go into the out folder
cd out

# Initialize git if needed
git init
git add -A
git commit -m 'Deploy to GitHub Pages'

# Push to your gh-pages branch
git push -f git@github.com:USERNAME/REPO.git main:gh-pages
```

**Option B: If deploying to `username.github.io/repo-name` (subdirectory):**

First, uncomment these lines in `next.config.js`:
```js
basePath: '/anco-contracting',
assetPrefix: '/anco-contracting',
```

Then build and deploy:
```bash
npm run build
cd out
git init
git add -A
git commit -m 'Deploy'
git push -f git@github.com:USERNAME/REPO.git main:gh-pages
```

### 3. Configure GitHub Pages

Go to your GitHub repo → Settings → Pages:
- Source: Deploy from a branch
- Branch: `gh-pages` / `root`
- Save

### 4. Wait for deployment

GitHub Pages will deploy your site automatically. It may take a few minutes.

## Quick Deploy Script (Optional)

You can also create a deploy script in `package.json`:

```json
"scripts": {
  "deploy": "next build && cd out && git init && git add -A && git commit -m 'Deploy' && git push -f YOUR_REPO_URL main:gh-pages"
}
```

Then just run: `npm run deploy`

## Important Notes:

- The `.nojekyll` file is included to prevent GitHub from ignoring files starting with `_`
- Always build before deploying
- The `out` folder contains your static site
- Don't commit the `out` folder to your main branch (it's in `.gitignore`)


