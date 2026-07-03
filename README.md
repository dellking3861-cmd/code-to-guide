# From Code to Live — Visual Guide

A complete, beginner-friendly tutorial that takes you from a brand-new GitHub
account to a fully deployed portfolio website on Vercel — using VS Code,
Cline AI, Git, and Vercel.

## 📂 Project structure

```
.
├── index.html        ← The tutorial page (open this in a browser)
├── style.css         ← All styling
├── script.js         ← Interactivity (progress bar, copy buttons, etc.)
├── images/           ← All screenshots (20 SVGs, one per step)
└── README.md         ← This file
```

## 🚀 How to use

### Option 1 — Just read it

Double-click `index.html` and it opens in your default browser. No build step,
no dependencies, works fully offline.

### Option 2 — Open it in VS Code (recommended)

1. Open VS Code.
2. **File → Open Folder…** and select this `project/` folder.
3. Right-click `index.html` → **Open with Live Server** (install the
   *Live Server* extension first if you don't have it).

### Option 3 — Deploy the guide itself to Vercel

This guide is itself a static site, so you can host it on Vercel for free
and share a link with others.

## 🌐 How to deploy the guide to Vercel

```bash
# 1. Create a new GitHub repo for the guide
#    Go to https://github.com/new → name it "code-to-live-guide" → Create

# 2. Push this folder
git init
git add .
git commit -m "Initial commit of the guide"
git branch -M main
git remote add origin https://github.com/<your-username>/code-to-live-guide.git
git push -u origin main

# 3. Deploy on Vercel
#    - Go to https://vercel.com/new
#    - Click "Import" next to your new repo
#    - Framework Preset: "Other"
#    - Click "Deploy"
#    - Done — your guide is live!
```

## 📖 Tutorial content

The guide has **13 steps**, each with screenshots and numbered sub-steps:

| # | Step | What you do |
|---|---|---|
| 1 | Create a GitHub account | Sign up at github.com |
| 2 | Download & install VS Code | Get the editor |
| 3 | Install the Cline extension | Add AI to VS Code |
| 4 | Generate your portfolio with Cline | Tell Cline what to build |
| 5 | Save the files and review | Confirm what was created |
| 6 | Initialize a Git repository | `git init`, `add`, `commit` |
| 7 | Create a GitHub repo & push | Upload to the cloud |
| 8 | Stage, commit & push from VS Code | 3-click workflow |
| 9 | Create a Vercel account | Sign up with GitHub |
| 10 | Import your GitHub repository | Find your repo in Vercel |
| 11 | Configure (Framework = Other) & deploy | One click to launch |
| 12 | Get your live URL & verify | Open the site! |
| 13 | Bonus: auto-deploy on every push | The continuous-deployment loop |

## 🛠 Tech

- Pure HTML + CSS + vanilla JavaScript. No build step, no npm install.
- All screenshots are inline SVGs (in `images/`) — they scale perfectly and
  work offline.
- No external CDN dependencies. The page is fully self-contained.
- Mobile-friendly responsive design.

## 📄 License

Free to use, modify, and share. Made for beginners.
