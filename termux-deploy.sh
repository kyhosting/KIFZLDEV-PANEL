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

# Check curl
if ! command -v curl &> /dev/null; then
    print_warning "curl not found. Installing..."
    pkg install -y curl
else
    print_status "curl installed"
fi

################################################################################
# STEP 2: Setup Directory & Clone Repo
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 2: Setup Directory & Clone Repository"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

WORK_DIR="$HOME/kifzldev-backup"

# Check if .env or package.json exists (signs of existing repo)
if [ -f "$WORK_DIR/package.json" ] || [ -f "$WORK_DIR/.env" ]; then
    print_info "Found existing repository at $WORK_DIR"
    read -p "Update repository? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        cd "$WORK_DIR" || exit 1
        print_info "Pulling latest changes..."
        git pull origin main 2>/dev/null || git pull origin master 2>/dev/null || print_warning "Could not pull - try manual git pull"
        print_status "Repository updated"
    else
        print_info "Using existing directory at $WORK_DIR"
    fi
else
    # No existing repo
    print_info "Repository not found. Need to clone..."
    echo ""
    read -p "Enter GitHub repository URL (e.g., https://github.com/user/repo.git): " REPO_URL
    
    if [ -z "$REPO_URL" ]; then
        print_error "No repository URL provided"
        exit 1
    fi
    
    # Remove existing directory if empty
    if [ -d "$WORK_DIR" ]; then
        rm -rf "$WORK_DIR"
    fi
    
    # Create and clone
    mkdir -p "$WORK_DIR" || { print_error "Failed to create $WORK_DIR"; exit 1; }
    cd "$WORK_DIR" || exit 1
    
    print_info "Cloning repository... (this may take a moment)"
    if git clone "$REPO_URL" . ; then
        print_status "Repository cloned successfully"
    else
        print_error "Failed to clone repository"
        print_info "Check your URL and internet connection"
        exit 1
    fi
fi

# Verify we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found in $WORK_DIR"
    print_info "Make sure repository URL is correct"
    ls -la "$WORK_DIR" | head -20
    exit 1
fi

print_status "Working directory: $WORK_DIR"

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
    print_warning "IMPORTANT: Edit .env with your actual credentials:"
    print_warning "  nano .env"
    echo ""
    read -p "Edit .env now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        nano .env
    fi
else
    print_status ".env file already exists"
    read -p "Edit .env? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        nano .env
    fi
fi

################################################################################
# STEP 4: Install Dependencies
################################################################################
echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "STEP 4: Install Dependencies"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

# Verify package.json again
if [ ! -f "package.json" ]; then
    print_error "package.json not found!"
    print_info "Current directory: $(pwd)"
    print_info "Directory contents:"
    ls -la
    exit 1
fi

print_info "Installing npm dependencies... (this may take a few minutes)"
print_info "Current working directory: $(pwd)"

# Install with omit=dev for production
if npm install --omit=dev ; then
    print_status "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    print_info "Trying alternative npm install method..."
    if npm ci --omit=dev ; then
        print_status "Dependencies installed with npm ci"
    else
        print_error "Both npm install and npm ci failed"
        echo ""
        echo "Troubleshooting:"
        echo "1. Check internet connection"
        echo "2. Verify package.json exists:"
        ls -la package.json
        echo "3. Check npm cache:"
        npm cache clean --force
        echo "4. Try again: npm install"
        exit 1
    fi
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
cd "$WORK_DIR" || exit 1

print_time() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')]"
}

# Counter untuk crash tracking
CRASH_COUNT=0
MAX_CRASHES=5

# Keep server alive with auto-restart
while true; do
  echo -e "${GREEN}▶ Starting server...${NC} $(print_time)"
  npm run dev
  
  CRASH_COUNT=$((CRASH_COUNT + 1))
  
  if [ $CRASH_COUNT -gt $MAX_CRASHES ]; then
    echo -e "${RED}✗ Server crashed $MAX_CRASHES times! Check logs.${NC}"
    echo "Waiting 30 seconds before retry..."
    sleep 30
    CRASH_COUNT=0
  else
    echo -e "${YELLOW}⚠ Server crashed! (Attempt $CRASH_COUNT/$MAX_CRASHES) $(print_time)${NC}"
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
# Usage: ./health-check.sh [port] [retries]

PORT=${1:-5000}
RETRIES=${2:-3}
ENDPOINT="http://localhost:$PORT/api/auth/user"

echo "🏥 Health Check - KIFZLDEV Aurora Panel"
echo "URL: $ENDPOINT"
echo "Retries: $RETRIES"
echo ""

ATTEMPT=0
while [ $ATTEMPT -lt $RETRIES ]; do
  ATTEMPT=$((ATTEMPT + 1))
  echo -n "Attempt $ATTEMPT/$RETRIES: "
  
  RESPONSE=$(curl -s -w "\n%{http_code}" "$ENDPOINT" 2>/dev/null)
  HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
  BODY=$(echo "$RESPONSE" | sed '$d')
  
  if [ "$HTTP_CODE" = "200" ] || [ "$HTTP_CODE" = "401" ] || [ "$HTTP_CODE" = "400" ]; then
    echo "✓ ONLINE"
    echo "HTTP Status: $HTTP_CODE"
    echo "Response: $BODY"
    exit 0
  else
    echo "✗ OFFLINE (HTTP $HTTP_CODE)"
    if [ $ATTEMPT -lt $RETRIES ]; then
      sleep 2
    fi
  fi
done

echo ""
echo "✗ Server appears to be DOWN"
exit 1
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
echo "1️⃣  Start the server:"
echo "   cd $WORK_DIR"
echo "   ./start-server.sh"
echo ""
echo "2️⃣  In another Termux session, expose to internet:"
echo "   Install ngrok: pkg install -y ngrok"
echo "   ngrok http 5000"
echo "   (Save the URL it gives you)"
echo ""
echo "3️⃣  Setup UptimeRobot monitoring:"
echo "   Go to https://uptimerobot.com"
echo "   Add new monitor with URL from ngrok"
echo "   Monitor interval: 5 minutes"
echo ""
echo "4️⃣  Check server health:"
echo "   ./health-check.sh"
echo ""
echo "5️⃣  Keep phone running 24/7:"
echo "   - Enable \"Never sleep while plugged in\""
echo "   - Install WakeLock app for extra protection"
echo ""
echo -e "${GREEN}Server location: $WORK_DIR${NC}"
echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "📚 For detailed guide, see: $WORK_DIR/TERMUX_DEPLOYMENT_GUIDE.md"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
