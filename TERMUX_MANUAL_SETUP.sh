#!/bin/bash

################################################################################
# KIFZLDEV - TERMUX MANUAL SETUP (Tested & Simple)
# No fancy auto-detection, just straightforward steps
################################################################################

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║     KIFZLDEV Aurora Panel - Simple Manual Setup for Termux     ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

################################################################################
# STEP 1: Install Packages
################################################################################
echo -e "${BLUE}STEP 1: Install Required Packages${NC}"
echo "Running: pkg install -y nodejs git curl"
pkg update -y
pkg install -y nodejs git curl
echo -e "${GREEN}✓ Packages installed${NC}"
echo ""

################################################################################
# STEP 2: Manual Clone Repository
################################################################################
echo -e "${BLUE}STEP 2: Clone Repository${NC}"
echo ""
echo "Options:"
echo "1) Clone with HTTPS (recommended)"
echo "2) Already have repository downloaded"
echo ""
read -p "Choose (1 or 2): " CHOICE

if [ "$CHOICE" = "1" ]; then
  read -p "Paste GitHub repository URL (e.g., https://github.com/user/repo.git): " REPO_URL
  
  if [ -z "$REPO_URL" ]; then
    echo -e "${RED}✗ No URL provided${NC}"
    exit 1
  fi
  
  # Setup directory
  WORK_DIR="$HOME/kifzldev-backup"
  rm -rf "$WORK_DIR"
  mkdir -p "$WORK_DIR"
  cd "$WORK_DIR" || exit 1
  
  echo "Cloning $REPO_URL..."
  if git clone "$REPO_URL" . ; then
    echo -e "${GREEN}✓ Repository cloned${NC}"
  else
    echo -e "${RED}✗ Clone failed${NC}"
    exit 1
  fi
fi

# Verify we have package.json
if [ ! -f "package.json" ]; then
  echo -e "${RED}✗ package.json not found!${NC}"
  echo "Current directory: $(pwd)"
  echo "Contents:"
  ls -la
  exit 1
fi

echo -e "${GREEN}✓ Found package.json${NC}"
echo ""

################################################################################
# STEP 3: Setup .env
################################################################################
echo -e "${BLUE}STEP 3: Create .env Configuration${NC}"

if [ ! -f ".env" ]; then
  cat > .env << 'EOF'
NODE_ENV=production
PORT=5000
DATABASE_URL="postgresql://user:password@host:5432/database"
ADMIN_PASSWORD="your_admin_password"
SESSION_SECRET="your_session_secret"
TELEGRAM_BOT_TOKEN="8504978808:AAF5zslLD68a4IQTF5Mfbcy8pc_IOU7Wulw"
TELEGRAM_BOT_OWNER_ID="8317563450"
REPLIT_AUTH_ENABLED="false"
EOF

  echo -e "${GREEN}✓ .env created${NC}"
  echo ""
  read -p "Edit .env now? (y/n): " -n 1 -r
  echo
  if [[ $REPLY =~ ^[Yy]$ ]]; then
    nano .env
  fi
else
  echo -e "${GREEN}✓ .env already exists${NC}"
fi
echo ""

################################################################################
# STEP 4: Install Dependencies
################################################################################
echo -e "${BLUE}STEP 4: Install npm Dependencies${NC}"
echo "This may take 2-3 minutes..."
echo ""

# Double check package.json
if [ ! -f "package.json" ]; then
  echo -e "${RED}✗ FATAL: package.json not found!${NC}"
  exit 1
fi

# Clean npm cache
npm cache clean --force

# Install
if npm install --omit=dev ; then
  echo -e "${GREEN}✓ Dependencies installed${NC}"
else
  echo -e "${RED}✗ npm install failed${NC}"
  echo "Try: npm cache clean --force && npm install"
  exit 1
fi
echo ""

################################################################################
# STEP 5: Create Scripts
################################################################################
echo -e "${BLUE}STEP 5: Create Startup Scripts${NC}"

cat > start-server.sh << 'EOF'
#!/bin/bash
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${GREEN}🚀 KIFZLDEV Aurora Panel - Starting${NC}"
echo "Port: 5000"
echo ""

cd "$(dirname "$0")" || exit 1
CRASH_COUNT=0

while true; do
  echo -e "${GREEN}▶$(NC) Starting at $(date)"
  npm run dev
  
  CRASH_COUNT=$((CRASH_COUNT + 1))
  echo -e "${YELLOW}⚠ Crashed (attempt $CRASH_COUNT) - restarting in 5s...${NC}"
  sleep 5
done
EOF

cat > health-check.sh << 'EOF'
#!/bin/bash
PORT=${1:-5000}
URL="http://localhost:$PORT/api/auth/user"

for i in 1 2 3; do
  HTTP=$(curl -s -o /dev/null -w "%{http_code}" "$URL" 2>/dev/null)
  if [ "$HTTP" = "200" ] || [ "$HTTP" = "401" ] || [ "$HTTP" = "400" ]; then
    echo "✓ ONLINE (HTTP $HTTP)"
    exit 0
  fi
  sleep 1
done

echo "✗ OFFLINE"
exit 1
EOF

chmod +x start-server.sh
chmod +x health-check.sh

echo -e "${GREEN}✓ Scripts created${NC}"
echo ""

################################################################################
# FINAL SUMMARY
################################################################################
echo -e "${BLUE}════════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}✓ SETUP COMPLETE!${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════════${NC}"
echo ""
echo "Working directory: $(pwd)"
echo ""
echo -e "${YELLOW}NEXT STEPS:${NC}"
echo ""
echo "1️⃣  Start the server:"
echo "   ./start-server.sh"
echo ""
echo "2️⃣  In another Termux session, expose to internet:"
echo "   pkg install -y ngrok"
echo "   ngrok config add-authtoken YOUR_TOKEN"
echo "   ngrok http 5000"
echo ""
echo "3️⃣  Go to https://uptimerobot.com and add monitor with ngrok URL"
echo ""
echo "4️⃣  Check health:"
echo "   ./health-check.sh"
echo ""
