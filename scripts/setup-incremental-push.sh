#!/bin/bash

# Setup Incremental Commit Push System
# This script prepares your project to push commits gradually over 25-30 days

set -e

echo "🚀 Setting up Incremental Commit Push System"
echo "=============================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Create a backup branch with all commits
echo -e "${BLUE}Step 1: Creating backup branch with all 101 commits...${NC}"
git branch backup-all-commits main
echo -e "${GREEN}✅ Backup branch created${NC}"
echo ""

# Step 2: Reset to initial commit
echo -e "${BLUE}Step 2: Resetting to initial commit...${NC}"
INITIAL_COMMIT=$(git rev-list --max-parents=0 HEAD)
git reset --hard $INITIAL_COMMIT
echo -e "${GREEN}✅ Reset to initial commit${NC}"
echo ""

# Step 3: Create commits.txt with all commits from backup
echo -e "${BLUE}Step 3: Extracting commit messages...${NC}"
git log backup-all-commits --oneline --reverse | tail -n +2 > /tmp/commits_to_push.txt
TOTAL_COMMITS=$(wc -l < /tmp/commits_to_push.txt)
echo -e "${GREEN}✅ Extracted $TOTAL_COMMITS commits${NC}"
echo ""

# Step 4: Instructions
echo -e "${YELLOW}📋 NEXT STEPS:${NC}"
echo ""
echo "1. Push your repository to GitHub:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/base-dev-project.git"
echo "   git push -u origin main"
echo ""
echo "2. Create a Personal Access Token on GitHub:"
echo "   - Go to: https://github.com/settings/tokens"
echo "   - Click 'Generate new token (classic)'"
echo "   - Select scopes: repo, workflow"
echo "   - Copy the token"
echo ""
echo "3. Add the token as a secret:"
echo "   - Go to: https://github.com/YOUR_USERNAME/base-dev-project/settings/secrets/actions"
echo "   - Click 'New repository secret'"
echo "   - Name: GH_TOKEN"
echo "   - Value: (paste your token)"
echo ""
echo "4. The GitHub Actions workflow will:"
echo "   - Run 4 times daily (8am, 12pm, 4pm, 8pm UTC)"
echo "   - Push commits gradually"
echo "   - Stop when reaching 100 commits"
echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Your commits will be pushed automatically over 25-30 days."
echo "Monitor progress at: https://github.com/YOUR_USERNAME/base-dev-project/commits/main"
