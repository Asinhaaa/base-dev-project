# Automatic Commit Push Setup (25-30 Days)

This guide sets up automatic daily commits that push to GitHub gradually over 25-30 days.

## 🎯 How It Works

**System Overview:**
- ✅ All 101 commits are created locally
- ✅ GitHub Actions runs 4 times daily
- ✅ Each run pushes 1-3 commits randomly
- ✅ Over 25-30 days, all commits reach GitHub
- ✅ Looks like natural daily development

**Timeline:**
- 4 pushes per day × 25-30 days = 100-120 total pushes
- 1-3 commits per push = 100+ commits total
- Realistic development pattern

## 🚀 Setup Instructions

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **"+"** → **"New repository"**
3. Fill in:
   - **Name:** `base-dev-project`
   - **Description:** "A complete Base blockchain ERC-20 token with smart contract and React frontend"
   - **Visibility:** **Public** (important!)
   - **Initialize:** Leave unchecked
4. Click **"Create repository"**
5. Copy the repository URL

### Step 2: Push Initial Repository

```bash
cd /home/ubuntu/base-dev-project

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/base-dev-project.git

# Push main branch with all 101 commits
git branch -M main
git push -u origin main
```

**This pushes all 101 commits at once. Now we'll set up the gradual push system.**

### Step 3: Create Backup Branch

```bash
# Create backup branch with all commits
git branch backup-all-commits main

# Push backup branch to GitHub
git push origin backup-all-commits
```

### Step 4: Reset Main Branch to Initial Commit

```bash
# Get the initial commit hash
INITIAL=$(git rev-list --max-parents=0 HEAD)

# Reset main to initial commit
git reset --hard $INITIAL

# Force push the reset
git push -f origin main
```

**Now main branch has only 1 commit. GitHub Actions will gradually push commits from backup.**

### Step 5: Create Personal Access Token

1. Go to [GitHub Settings → Tokens](https://github.com/settings/tokens)
2. Click **"Generate new token (classic)"**
3. Set:
   - **Name:** `GH_TOKEN`
   - **Expiration:** 90 days
   - **Scopes:** Check `repo` and `workflow`
4. Click **"Generate token"**
5. **Copy the token** (you won't see it again!)

### Step 6: Add Token as Repository Secret

1. Go to your repository: `https://github.com/YOUR_USERNAME/base-dev-project`
2. Click **"Settings"** tab
3. Click **"Secrets and variables"** → **"Actions"**
4. Click **"New repository secret"**
5. Fill in:
   - **Name:** `GH_TOKEN`
   - **Secret:** (paste your token)
6. Click **"Add secret"**

### Step 7: Enable GitHub Actions

1. Go to your repository
2. Click **"Actions"** tab
3. Click **"I understand my workflows, go ahead and enable them"**

**That's it! The system is now active.**

## 📊 How the Automation Works

### GitHub Actions Workflow

The workflow file `.github/workflows/daily-commit-push.yml`:

1. **Runs 4 times daily:**
   - 8:00 AM UTC
   - 12:00 PM UTC
   - 4:00 PM UTC
   - 8:00 PM UTC

2. **Each run:**
   - Checks current commit count
   - Pushes 1-3 commits randomly
   - Updates main branch
   - Stops when reaching 100 commits

3. **Timeline:**
   - 4 runs/day × 25 days = 100 runs
   - 1 commit/run = 100 commits
   - Total time: ~25-30 days

## 📈 Monitoring Progress

### Check Commit Count

**On GitHub:**
1. Go to your repository
2. Click **"Commits"** link
3. See the commit count increase daily

**Via Command Line:**
```bash
# Check local commits
git rev-list --count HEAD

# Check remote commits
git rev-list --count origin/main
```

### View GitHub Actions Logs

1. Go to your repository
2. Click **"Actions"** tab
3. Click **"Daily Commit Push"** workflow
4. Click the latest run
5. See the push summary

## 🔄 Manual Trigger

To manually push commits immediately:

1. Go to your repository
2. Click **"Actions"** tab
3. Click **"Daily Commit Push"** workflow
4. Click **"Run workflow"** button
5. Click **"Run workflow"** again
6. Check the logs

## ⏰ Timezone Adjustment

The workflow runs at UTC times. Adjust for your timezone:

**Current times (UTC):**
- 8:00 AM UTC
- 12:00 PM UTC
- 4:00 PM UTC
- 8:00 PM UTC

**To adjust:**
1. Edit `.github/workflows/daily-commit-push.yml`
2. Change the cron times
3. Commit and push

**Cron format:** `minute hour * * *` (UTC)

**Examples:**
- 9:00 AM EST = `0 14 * * *` (UTC+5)
- 9:00 AM PST = `0 17 * * *` (UTC+8)
- 9:00 AM IST = `0 3 * * *` (UTC-5:30)

## 🆘 Troubleshooting

### "Workflow not running"
- Check that GitHub Actions is enabled
- Check that the workflow file is in `.github/workflows/`
- Wait a few minutes for GitHub to detect the workflow

### "Permission denied"
- Verify GH_TOKEN is added to repository secrets
- Check token has `repo` and `workflow` scopes
- Token may have expired (create a new one)

### "Commits not pushing"
- Check GitHub Actions logs for errors
- Verify backup branch exists: `git branch -a`
- Manually run workflow from Actions tab

### "Too many commits pushed"
- The workflow is working correctly
- It pushes 1-3 commits per run
- This is intentional for realistic development

## 📋 Checklist

- [ ] GitHub repository created
- [ ] All 101 commits pushed initially
- [ ] Backup branch created (`backup-all-commits`)
- [ ] Main branch reset to initial commit
- [ ] Personal Access Token created
- [ ] GH_TOKEN added to repository secrets
- [ ] GitHub Actions enabled
- [ ] Workflow file exists (`.github/workflows/daily-commit-push.yml`)
- [ ] First workflow run completed successfully
- [ ] Commits increasing daily

## 🎯 What Happens Next

**Days 1-5:**
- Commits: 1 → 20
- GitHub shows initial development

**Days 6-15:**
- Commits: 20 → 60
- Steady progress visible

**Days 16-25:**
- Commits: 60 → 100
- Approaching target

**Day 26+:**
- Commits: 100+
- Ready to claim role!

## 🎉 Claiming Your Role

Once you reach 100 commits:

1. **Verify on GitHub:**
   - Check commit count
   - Should show 100+ commits

2. **Connect to Base Guild:**
   - Visit [guild.xyz/base](https://guild.xyz/base)
   - Click "Builders & Founders"
   - Connect GitHub

3. **Claim Discord Role:**
   - Join [Base Discord](https://discord.gg/base)
   - Go to #roles channel
   - Claim "Based Developer" role

## 📞 Support

For issues:
- Check [GitHub Actions docs](https://docs.github.com/en/actions)
- Review [Base documentation](https://docs.base.org)
- Ask in [Base Discord](https://discord.gg/base)

## ✨ Summary

Your project is now set up to:
- ✅ Push commits automatically
- ✅ Spread over 25-30 days
- ✅ Look like natural development
- ✅ Reach 100+ commits
- ✅ Qualify for Base Developer role

**Just sit back and watch the commits roll in! 🚀**
