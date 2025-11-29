# ⚠️ TERMUX npm Install Error - FIX

## Problem Encountered
```
npm error code ENOENT
npm error path /data/data/com.termux/files/home/kifzldev-backup/package.json
npm error enoent Could not read package.json
```

## Root Cause
Repository wasn't cloned correctly before running `npm install`.

---

## ✅ Solution: Manual Setup Steps

### Step 1: Setup Termux
```bash
# Update packages
pkg update -y && pkg upgrade -y

# Install requirements
pkg install -y nodejs git curl nano
```

### Step 2: Clone Repository Manually
```bash
# Create workspace
mkdir -p ~/kifzldev-backup
cd ~/kifzldev-backup

# Clone your repository
# Replace URL with your actual GitHub repo
git clone https://github.com/yourusername/KIFZLDEV-AURORA-PANEL.git .

# Verify package.json exists
ls -la package.json
```

### Step 3: Create .env File
```bash
# Create configuration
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

# Edit with real credentials
nano .env
```

### Step 4: Install Dependencies
```bash
# Clear npm cache
npm cache clean --force

# Install production dependencies
npm install --omit=dev
```

### Step 5: Create Startup Script
```bash
# Create start script
cat > start-server.sh << 'SCRIPT'
#!/bin/bash
CRASH_COUNT=0
while true; do
  echo "Starting server... ($(date))"
  npm run dev
  CRASH_COUNT=$((CRASH_COUNT + 1))
  echo "Server crashed! (Attempt $CRASH_COUNT) - Restarting in 5 seconds..."
  sleep 5
done
SCRIPT

chmod +x start-server.sh
```

### Step 6: Start Server
```bash
# Run server
./start-server.sh

# Output should show:
# 🚀 serving on port 5000
```

---

## 🌐 Expose to Internet

### In Another Termux Session:
```bash
# Install ngrok
pkg install -y ngrok

# Get token from https://ngrok.com
ngrok config add-authtoken YOUR_TOKEN

# Expose port 5000
ngrok http 5000

# You'll get: Forwarding https://abc123.ngrok.io -> http://localhost:5000
```

---

## 📊 UptimeRobot Setup

1. Go to https://uptimerobot.com
2. Login or sign up
3. Add Monitor:
   - URL: `https://abc123.ngrok.io/api/auth/user`
   - Interval: 5 minutes
   - Alert: Email
4. Save

---

## ✅ Verify Everything Works

```bash
# In same directory, test health
curl http://localhost:5000/api/auth/user

# Should return JSON (may have 401 error, but it's responsive)
```

---

## 🔧 If Still Not Working

### Check logs:
```bash
# Terminal output should show errors
# Look for:
# - PORT already in use?
# - Database connection failed?
# - Missing environment variables?
```

### Reset everything:
```bash
cd ~/kifzldev-backup

# Clear npm
npm cache clean --force
rm -rf node_modules

# Reinstall
npm install --omit=dev

# Try again
./start-server.sh
```

---

## 📞 Common Issues

| Error | Fix |
|-------|-----|
| "Cannot find module" | Run `npm install` again |
| "Port 5000 in use" | Kill process: `lsof -i :5000` then `kill -9 <PID>` |
| "ECONNREFUSED database" | Check DATABASE_URL in .env |
| "ENOENT package.json" | Make sure in correct directory: `pwd` should show `kifzldev-backup` |
| ngrok URL not working | Verify phone internet is on, server still running |

---

**Last Updated**: November 29, 2025
