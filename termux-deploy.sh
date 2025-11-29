#!/bin/bash

################################################################################
# KIFZLDEV Aurora Panel - Termux Backup Deployment Script
# Auto-setup untuk deployment di Android Termux
################################################################################

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║     KIFZLDEV Aurora Panel - Termux Backup Server Setup         ║"
echo "║          🚀 Deployment untuk 24/7 Uptime Backup 🚀            ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

################################################################################
# STEP 1: Check System & Requirements
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 1: Checking System Requirements"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

# Check if Termux
if [ ! -d "$PREFIX" ]; then
    print_error "This script must run in Termux"
    exit 1
fi
print_status "Running in Termux"

# Check Node.js
if ! command -v node &> /dev/null; then
    print_warning "Node.js not found. Installing..."
    pkg install -y nodejs
else
    NODE_VERSION=$(node -v)
    print_status "Node.js installed: $NODE_VERSION"
fi

# Check Git
if ! command -v git &> /dev/null; then
    print_warning "Git not found. Installing..."
    pkg install -y git
else
    print_status "Git installed"
fi

################################################################################
# STEP 2: Setup Directory & Clone Repo
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 2: Setup Directory & Clone Repository"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

WORK_DIR="$HOME/kifzldev-backup"

if [ -d "$WORK_DIR" ]; then
    print_warning "Directory $WORK_DIR already exists"
    read -p "Update existing repo? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        cd "$WORK_DIR"
        git pull origin main
        print_status "Repository updated"
    else
        print_info "Using existing directory"
    fi
else
    mkdir -p "$WORK_DIR"
    cd "$WORK_DIR"
    print_info "Clone repository ke $WORK_DIR"
    print_info "Command: git clone <your-repo-url> ."
    read -p "Masukkan Repository URL: " REPO_URL
    git clone "$REPO_URL" .
    print_status "Repository cloned"
fi

################################################################################
# STEP 3: Setup Environment Variables
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 3: Configure Environment Variables"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

if [ ! -f ".env" ]; then
    print_info "Creating .env file..."
    
    cat > .env << 'EOF'
# Node Environment
NODE_ENV=production
PORT=5000

# Database URL (from Replit or external)
DATABASE_URL="postgresql://user:password@host:5432/database"

# Admin Password
ADMIN_PASSWORD="your_admin_password_here"

# Session Secret
SESSION_SECRET="your_session_secret_here"

# Telegram Bot
TELEGRAM_BOT_TOKEN="8504978808:AAF5zslLD68a4IQTF5Mfbcy8pc_IOU7Wulw"
TELEGRAM_BOT_OWNER_ID="8317563450"

# Optional: OAuth (disable for backup)
REPLIT_AUTH_ENABLED="false"
EOF

    print_status ".env file created"
    print_warning "Edit .env with your actual credentials:"
    print_warning "  nano .env"
else
    print_status ".env file already exists"
fi

################################################################################
# STEP 4: Install Dependencies
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 4: Install Dependencies"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

print_info "Installing npm dependencies... (this may take a few minutes)"
npm install --production

if [ $? -eq 0 ]; then
    print_status "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    exit 1
fi

################################################################################
# STEP 5: Create Startup Script
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 5: Create Startup Script"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

cat > start-server.sh << 'EOF'
#!/bin/bash

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${GREEN}🚀 KIFZLDEV Aurora Panel - Termux Backup Server${NC}"
echo "Starting on port 5000..."
echo ""

# Get current directory
WORK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$WORK_DIR"

# Counter untuk crash tracking
CRASH_COUNT=0
MAX_CRASHES=5

# Keep server alive with auto-restart
while true; do
  echo -e "${GREEN}▶ Starting server...${NC}"
  npm run dev
  
  CRASH_COUNT=$((CRASH_COUNT + 1))
  
  if [ $CRASH_COUNT -gt $MAX_CRASHES ]; then
    echo -e "${RED}✗ Server crashed $MAX_CRASHES times! Check logs.${NC}"
    echo "Waiting 30 seconds before retry..."
    sleep 30
    CRASH_COUNT=0
  else
    echo -e "${YELLOW}⚠ Server crashed! (Attempt $CRASH_COUNT/$MAX_CRASHES)${NC}"
    echo "Restarting in 5 seconds..."
    sleep 5
  fi
done
EOF

chmod +x start-server.sh
print_status "Startup script created: start-server.sh"

################################################################################
# STEP 6: Setup Monitoring Script
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 6: Setup Monitoring & Health Check"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

cat > health-check.sh << 'EOF'
#!/bin/bash

# Health check script - run this to verify server is alive
# Usage: ./health-check.sh

PORT=${1:-5000}
ENDPOINT="http://localhost:$PORT/api/auth/user"

echo "🏥 Health Check - KIFZLDEV Aurora Panel"
echo "URL: $ENDPOINT"
echo ""

RESPONSE=$(curl -s -w "\n%{http_code}" "$ENDPOINT" 2>/dev/null)
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ] || [ "$HTTP_CODE" = "401" ]; then
    echo "✓ Server is ONLINE"
    echo "HTTP Status: $HTTP_CODE"
    echo "Response: $BODY"
    exit 0
else
    echo "✗ Server is OFFLINE"
    echo "HTTP Status: $HTTP_CODE"
    exit 1
fi
EOF

chmod +x health-check.sh
print_status "Health check script created: health-check.sh"

################################################################################
# STEP 7: Display Instructions
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✓ SETUP COMPLETE!${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

echo ""
echo -e "${YELLOW}📋 NEXT STEPS:${NC}"
echo ""
echo "1️⃣  Edit configuration:"
echo "   nano .env"
echo ""
echo "2️⃣  Start the server:"
echo "   ./start-server.sh"
echo ""
echo "3️⃣  In another Termux session, expose to internet:"
echo "   Install ngrok: pkg install -y ngrok"
echo "   ngrok http 5000"
echo ""
echo "4️⃣  Setup UptimeRobot monitoring:"
echo "   Go to https://uptimerobot.com"
echo "   Add new monitor with URL from ngrok"
echo ""
echo "5️⃣  Check server health:"
echo "   ./health-check.sh"
echo ""
echo -e "${GREEN}Server location: $WORK_DIR${NC}"
echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "📚 For detailed guide, see: TERMUX_DEPLOYMENT_GUIDE.md"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
