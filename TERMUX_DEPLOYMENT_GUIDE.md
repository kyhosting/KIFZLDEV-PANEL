# 📱 TERMUX BACKUP DEPLOYMENT GUIDE - KIFZLDEV AURORA PANEL

**Tujuan**: Deploy aplikasi di Termux untuk backup 24/7 uptime saat Replit server offline

---

## 🚀 SETUP TERMUX (Android)

### 1. Install Termux
- Download dari F-Droid atau Play Store
- Buka Termux app

### 2. Update & Install Requirements
```bash
# Update packages
pkg update -y && pkg upgrade -y

# Install Node.js, Git, PostgreSQL client
pkg install -y nodejs git postgresql
```

### 3. Clone Repository
```bash
# Create workspace directory
mkdir -p ~/kifzldev
cd ~/kifzldev

# Clone repository (replace dengan repo URL kamu)
git clone https://github.com/kyhosting/KIFZLDEV-AURORA-PANEL.git
cd KIFZLDEV-AURORA-PANEL
```

### 4. Setup Environment Variables

Create `.env` file:
```bash
cat > .env << 'EOF'
# Node Environment
NODE_ENV=production
PORT=5000

# Database (gunakan Replit's PostgreSQL atau external)
DATABASE_URL="postgresql://user:password@host:5432/database"

# Admin
ADMIN_PASSWORD="your_admin_password_here"

# Session Secret
SESSION_SECRET="your_session_secret_here"

# Telegram Bot
TELEGRAM_BOT_TOKEN="8504978808:AAF5zslLD68a4IQTF5Mfbcy8pc_IOU7Wulw"
TELEGRAM_BOT_OWNER_ID="8317563450"

# OAuth (optional untuk backup, bisa disable)
REPLIT_AUTH_ENABLED="false"
EOF
```

### 5. Install Dependencies
```bash
npm install
npm run build
```

### 6. Create Startup Script

Save as `start-termux.sh`:
```bash
#!/bin/bash

echo "🚀 KIFZLDEV Aurora Panel - Termux Backup Server"
echo "Starting on port 5000..."
echo ""

# Keep server alive with auto-restart on crash
while true; do
  npm run dev
  echo "⚠️ Server crashed! Restarting in 5 seconds..."
  sleep 5
done
```

Make executable:
```bash
chmod +x start-termux.sh
```

### 7. Run Server
```bash
./start-termux.sh
```

Server akan online di `http://localhost:5000`

---

## 🌐 EXPOSE TO INTERNET (ngrok / Cloudflare Tunnel)

### Option A: ngrok (Easiest)
```bash
# Install ngrok
pkg install -y ngrok

# Create account di https://ngrok.com

# Connect your auth token
ngrok config add-authtoken YOUR_TOKEN

# Expose port 5000
ngrok http 5000
```
Kamu akan dapat URL seperti: `https://abc123.ngrok.io`

### Option B: Cloudflare Tunnel (Free & Permanent)
```bash
# Install Cloudflare Tunnel
pkg install -y cloudflared

# Login
cloudflared tunnel login

# Create tunnel
cloudflared tunnel create kifzldev-backup

# Route traffic
cloudflared tunnel route dns kifzldev-backup backup.yourdomain.com

# Run tunnel
cloudflared tunnel run kifzldev-backup
```

---

## 🤖 UPTIMEROBOT MONITORING SETUP

### 1. Create UptimeRobot Account
- Go to https://uptimerobot.com
- Sign up (free plan bisa monitor 50 URLs)

### 2. Add Monitor
- Click "Add New Monitor"
- **Monitor Type**: HTTP(s)
- **Friendly Name**: KIFZLDEV Backup Server
- **URL**: `https://your-ngrok-url.ngrok.io/api/auth/user` atau `https://backup.yourdomain.com/api/auth/user`
- **Monitoring Interval**: 5 minutes (free plan)
- **Alert Contacts**: Setup email alerts

### 3. Get API Key (untuk automation)
- Settings → API
- Copy API Key
- Bisa integrate ke dashboard monitoring

### 4. Webhook (Optional - Auto Restart)
Jika server down, UptimeRobot bisa trigger script restart:
- Add "Alert Contact" → "Webhook"
- URL: `http://localhost:5000/api/admin/restart` (dengan auth)

---

## 📊 KEEPING TERMUX RUNNING 24/7

### Option 1: Keep Termux App Awake (Recommended)
1. Settings → Battery Optimization → Termux → Don't Optimize
2. Use "Wake Lock" app untuk prevent sleep
3. Keep phone plugged in

### Option 2: Use Task Scheduler (Alternative)
```bash
# Install Tasker (paid) atau MacroDroid (free)
# Create task: Run shell script every 1 hour
# Script: check if process running, restart if needed
```

---

## 🔧 TROUBLESHOOTING

### Port Already in Use
```bash
# Kill process on port 5000
lsof -i :5000
kill -9 <PID>
```

### Database Connection Failed
- Pastikan DATABASE_URL benar
- Test connection: `psql $DATABASE_URL -c "SELECT 1"`

### ngrok Connection Lost
- Restart ngrok: `ngrok http 5000`
- Save URL baru di UptimeRobot

### Memory/Storage Issues
```bash
# Check storage
df -h

# Clear npm cache
npm cache clean --force

# Remove node_modules jika perlu space
rm -rf node_modules
npm ci --only=production
```

---

## 📱 BACKUP SERVER CHECKLIST

- [ ] Termux installed & updated
- [ ] Node.js, Git, PostgreSQL client installed
- [ ] Repository cloned
- [ ] `.env` file configured
- [ ] Dependencies installed (`npm install`)
- [ ] Server running (`npm run dev`)
- [ ] Exposed to internet (ngrok/Cloudflare)
- [ ] UptimeRobot monitoring active
- [ ] Phone settings optimized for 24/7 running
- [ ] Test: Access from browser/curl

---

## 🎯 RECOMMENDED SETUP FLOW

```
Termux Server (Backup, always monitoring)
         ↓
    ngrok/Cloudflare Tunnel (Public URL)
         ↓
    UptimeRobot (Ping every 5 min)
         ↓
    Dashboard + Email Alerts (When down)
```

**Hasil**: Even jika Replit offline, UptimeRobot akan notify dan user bisa akses via Termux backup!

---

## 📞 SUPPORT

- Issue database? Check `.env` DATABASE_URL
- Issue ngrok? Renew token di https://ngrok.com
- UptimeRobot alerts? Configure email preferences

**Last Updated**: November 29, 2025
