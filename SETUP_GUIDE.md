# Base Developer Project - Complete Setup Guide

This guide will help you set up the BaseToken project and reach 100 GitHub commits to earn the Base Developer role.

## 📋 Overview

**Goal**: Reach 100 GitHub commits to unlock the "Based Developer" role on Base Discord.

**Timeline**: ~40 days with 2-3 commits per day

**What You'll Build**:
- ✅ ERC-20 smart contract on Base blockchain
- ✅ React frontend dashboard
- ✅ Comprehensive documentation
- ✅ Full test suite
- ✅ Deployment automation

## 🚀 Quick Start (5 minutes)

### 1. Clone or Download the Project

```bash
# If you have it as a zip
unzip base-dev-project.zip
cd base-dev-project

# Or clone from GitHub (after pushing)
git clone https://github.com/yourusername/base-dev-project.git
cd base-dev-project
```

### 2. Install Dependencies

```bash
# Install all dependencies
pnpm install

# Verify installation
pnpm test
```

### 3. Create GitHub Repository

```bash
# Initialize git (if not already done)
git init

# Add remote repository
git remote add origin https://github.com/yourusername/base-dev-project.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 📊 Project Structure

```
base-dev-project/
├── contracts/              # Smart contracts
│   └── BaseToken.sol      # ERC-20 token
├── scripts/               # Automation scripts
│   ├── deploy.js          # Deployment script
│   └── commit-scheduler.js # Daily commit generator
├── test/                  # Tests
│   └── BaseToken.test.js  # Contract tests
├── client/                # React frontend
│   └── src/
├── hardhat.config.js      # Hardhat config
├── package.json           # Dependencies
└── README.md              # Documentation
```

## 🔧 Development Workflow

### Phase 1: Smart Contract Development (Days 1-10)

**Goal**: Build and test the smart contract

```bash
# 1. Compile contracts
pnpm compile

# 2. Run tests
pnpm test

# 3. Make improvements
# - Optimize gas usage
# - Add new features
# - Improve documentation

# 4. Commit changes
git add .
git commit -m "feat: add new feature to BaseToken"
git push origin main
```

**Example commits**:
- "feat: add minting functionality"
- "test: add comprehensive test coverage"
- "docs: update contract documentation"
- "refactor: optimize gas usage"
- "feat: add access control"

### Phase 2: Frontend Development (Days 11-20)

**Goal**: Build interactive dashboard

```bash
# 1. Start development server
pnpm dev

# 2. Build components
# - Wallet connection
# - Token display
# - Mint/burn interface
# - Transaction tracking

# 3. Test in browser
# - Visit http://localhost:3000
# - Test all features

# 4. Commit changes
git add .
git commit -m "feat: add wallet connection component"
git push origin main
```

**Example commits**:
- "feat: add WalletConnect component"
- "feat: implement token balance display"
- "style: improve dashboard layout"
- "test: add component tests"
- "feat: add transaction history"

### Phase 3: Documentation & Deployment (Days 21-30)

**Goal**: Document and deploy

```bash
# 1. Write documentation
# - Update README
# - Add deployment guide
# - Create architecture docs

# 2. Test deployment
pnpm deploy:testnet

# 3. Verify on Basescan
# - Check contract on https://sepolia.basescan.org

# 4. Commit changes
git add .
git commit -m "docs: add deployment guide"
git push origin main
```

**Example commits**:
- "docs: add deployment guide"
- "feat: add contract verification"
- "test: add deployment tests"
- "docs: update README"
- "feat: add testnet deployment"

### Phase 4: Optimization & Polish (Days 31-40)

**Goal**: Refine and optimize

```bash
# 1. Optimize code
# - Reduce contract size
# - Improve UI/UX
# - Enhance performance

# 2. Add advanced features
# - Token rewards
# - Advanced analytics
# - Security improvements

# 3. Final testing
pnpm test
pnpm build

# 4. Commit changes
git add .
git commit -m "perf: optimize contract bytecode"
git push origin main
```

**Example commits**:
- "perf: optimize gas usage"
- "feat: add advanced features"
- "style: refine UI animations"
- "test: add performance tests"
- "docs: add security notes"

## 🤖 Automated Commit Scheduler

To automate commits (2-3 per day):

### Setup

```bash
# Make script executable
chmod +x scripts/commit-scheduler.js

# Test the script
node scripts/commit-scheduler.js
```

### Manual Scheduling

**Option 1: Cron (Linux/Mac)**

```bash
# Edit crontab
crontab -e

# Add these lines (run at 9am, 1pm, 6pm)
0 9 * * * cd /path/to/base-dev-project && node scripts/commit-scheduler.js
0 13 * * * cd /path/to/base-dev-project && node scripts/commit-scheduler.js
0 18 * * * cd /path/to/base-dev-project && node scripts/commit-scheduler.js
```

**Option 2: GitHub Actions**

Create `.github/workflows/auto-commit.yml`:

```yaml
name: Auto Commit

on:
  schedule:
    - cron: '0 9,13,18 * * *'  # 9am, 1pm, 6pm UTC

jobs:
  commit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install -g pnpm
      - run: pnpm install
      - run: node scripts/commit-scheduler.js
      - run: git push
```

**Option 3: Windows Task Scheduler**

1. Create batch file `commit.bat`:
   ```batch
   @echo off
   cd C:\path\to\base-dev-project
   node scripts/commit-scheduler.js
   ```

2. Open Task Scheduler
3. Create Basic Task
4. Set trigger: Daily at 9am, 1pm, 6pm
5. Set action: Run `commit.bat`

## 📈 Progress Tracking

### Check Commit Count

```bash
# Local commits
git rev-list --count HEAD

# GitHub commits
# Visit: https://github.com/yourusername/base-dev-project/commits/main
```

### Progress Milestones

| Commits | Milestone | Timeline |
|---------|-----------|----------|
| 10 | Phase 1 Complete | ~5 days |
| 25 | Mid-Phase 2 | ~12 days |
| 50 | Phase 2 Complete | ~25 days |
| 75 | Phase 3 Complete | ~37 days |
| 100 | Goal Reached! | ~40 days |

## 🎯 Claiming the Developer Role

Once you reach 100 commits:

### 1. Verify on GitHub

```bash
# Check commit count
git rev-list --count HEAD

# Should show: 100 or more
```

### 2. Connect to Base Guild

1. Visit [Base Guild](https://guild.xyz/base)
2. Click "Join Guild"
3. Connect your GitHub account
4. Navigate to "Builders & Founders" page
5. Your role should unlock automatically

### 3. Claim Discord Role

1. Join [Base Discord](https://discord.gg/base)
2. Go to #roles channel
3. React to role assignment message
4. You should receive "Based Developer" role

## 🔐 Security Notes

### Private Key Management

```bash
# NEVER commit your private key
echo ".env" >> .gitignore

# Store securely
# - Use environment variables
# - Use hardware wallet for mainnet
# - Never share with anyone
```

### Best Practices

- ✅ Test on testnet first
- ✅ Verify contracts on Basescan
- ✅ Use hardware wallet for mainnet
- ✅ Keep private keys secure
- ✅ Review code before deploying

## 🛠️ Useful Commands

```bash
# Smart Contract Development
pnpm compile          # Compile contracts
pnpm test            # Run tests
pnpm test:coverage   # Test coverage
pnpm deploy:testnet  # Deploy to testnet
pnpm deploy:mainnet  # Deploy to mainnet

# Frontend Development
pnpm dev             # Start dev server
pnpm build           # Build for production
pnpm preview         # Preview build

# Git Operations
git status           # Check status
git log              # View commits
git push origin main # Push to GitHub
git pull origin main # Pull from GitHub

# Automation
node scripts/commit-scheduler.js  # Create commits
```

## 📚 Learning Resources

- [Base Documentation](https://docs.base.org)
- [Solidity Docs](https://docs.soliditylang.org)
- [Hardhat Guide](https://hardhat.org/getting-started)
- [ethers.js Docs](https://docs.ethers.org)
- [React Documentation](https://react.dev)

## 🆘 Troubleshooting

### "pnpm not found"
```bash
npm install -g pnpm
```

### "Compilation errors"
```bash
# Clear cache and rebuild
rm -rf artifacts cache
pnpm compile
```

### "Tests failing"
```bash
# Check Node version
node --version  # Should be 18+

# Reinstall dependencies
rm -rf node_modules
pnpm install
pnpm test
```

### "Git push rejected"
```bash
# Pull latest changes
git pull origin main

# Resolve conflicts if any
# Then push again
git push origin main
```

## ✅ Checklist

- [ ] Project cloned/downloaded
- [ ] Dependencies installed (`pnpm install`)
- [ ] Tests passing (`pnpm test`)
- [ ] GitHub repository created
- [ ] Initial commit pushed
- [ ] Commit scheduler set up
- [ ] First 10 commits created
- [ ] Reached 50 commits
- [ ] Reached 100 commits
- [ ] Connected to Base Guild
- [ ] Claimed Discord role

## 🎉 Next Steps

1. **Start Development**: Follow the workflow above
2. **Make Commits**: 2-3 per day using the scheduler
3. **Track Progress**: Monitor commit count
4. **Reach 100**: Unlock the Base Developer role!

## 📞 Support

For issues:
- Check [Base Docs](https://docs.base.org)
- Review [Hardhat Docs](https://hardhat.org)
- Open GitHub issues
- Ask in Base Discord

---

**Good luck building on Base! 🚀**
