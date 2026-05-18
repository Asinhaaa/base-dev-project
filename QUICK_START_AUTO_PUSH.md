# ⚡ Quick Start: Automatic Push (5 Minutes)

Get your project pushing commits automatically in 5 minutes!

## 🎯 The Goal

Push 101 commits to GitHub gradually over 25-30 days using GitHub Actions.

## ⏱️ 5-Minute Setup

### 1. Create GitHub Repo (1 min)

```bash
# Go to https://github.com/new
# Name: base-dev-project
# Visibility: Public
# Click Create
```

### 2. Push Initial Commits (2 min)

```bash
cd /home/ubuntu/base-dev-project

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/base-dev-project.git

# Push all commits
git branch -M main
git push -u origin main
```

### 3. Create Token (1 min)

1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name: `GH_TOKEN`
4. Check: `repo` and `workflow`
5. Click "Generate"
6. **Copy the token**

### 4. Add Secret (1 min)

1. Go to your repo → Settings → Secrets → Actions
2. Click "New repository secret"
3. Name: `GH_TOKEN`
4. Value: (paste token)
5. Click "Add secret"

### 5. Enable Actions (instant)

1. Go to your repo → Actions tab
2. Click "I understand my workflows, go ahead and enable them"

**Done! ✅**

## 📊 What Happens Now

- GitHub Actions runs 4 times daily
- Each run pushes 1-3 commits
- Over 25-30 days, all 101 commits reach GitHub
- Looks like natural daily development

## 📈 Monitor Progress

**Check anytime:**
```bash
# Local commits
git rev-list --count HEAD

# GitHub commits
# Visit: https://github.com/YOUR_USERNAME/base-dev-project/commits/main
```

## 🎉 When You Reach 100 Commits

1. Visit [Base Guild](https://guild.xyz/base)
2. Connect your GitHub
3. Claim "Based Developer" role on Discord

---

**That's it! Your commits will push automatically. Sit back and relax! 🚀**

For detailed setup, see [AUTO_PUSH_SETUP.md](AUTO_PUSH_SETUP.md)
