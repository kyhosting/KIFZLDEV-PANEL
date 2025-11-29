# 🚀 TERMUX QUICK START - KIFZLDEV Aurora Panel

## ⚡ Fast Setup (3 Steps)

### Step 1: Download & Setup
```bash
# Open Termux and paste:
pkg install -y git
cd $HOME
mkdir -p kifzldev-backup
cd kifzldev-backup

# Copy termux-deploy.sh here
# (From Replit: download from Files or SCP)
```

### Step 2: Run Deployment Script
```bash
bash termux-deploy.sh
```

The script will:
- ✅ Check system requirements
- ✅ Ask for GitHub repo URL
- ✅ Clone repository
- ✅ Setup .env configuration
- ✅ Install npm dependencies
- ✅ Create startup scripts

### Step 3: Start Server
```bash
# Session 1: Run server
./start-server.sh

# Server starts on http://localhost:5000
# Auto-restarts if crashed
```

---

## 🌐 Expose to Internet (ngrok)

### Session 2: Setup ngrok
```bash
# In a NEW Termux session:
pkg install -y ngrok

# Get auth token: https://ngrok.com
ngrok config add-authtoken YOUR_TOKEN

# Expose port 5000
ngrok http 5000

# Copy URL: https://abc123.ngrok.io
```

---

## 📊 Setup UptimeRobot Monitoring

1. Go to **https://uptimerobot.com**
2. Click **Add Monitor**
3. Configure:
   - **Type**: HTTP(s)
   - **URL**: `https://abc123.ngrok.io/api/auth/user`
   - **Interval**: 5 minutes
   - **Alert**: Email
4. Save & Wait for monitoring

UptimeRobot will ping every 5 min. If down → Email alert!

---

## 🏥 Health Check

```bash
# Test if server is alive
./health-check.sh

# Results:
# ✓ ONLINE (HTTP 401)   ← Server running!
# ✗ OFFLINE (HTTP 0)    ← Server down
```

---

## 📱 Keep Phone Running 24/7

**Android Settings**:
1. Settings → Battery → Don't optimize "Termux"
2. Developer options → "Never sleep while plugged in"
3. Install **WakeLock** app (Play Store)
4. Keep phone **plugged in** constantly

---

## 🔧 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "package.json not found" | Run `bash termux-deploy.sh` again, verify repo URL |
| npm install fails | `npm cache clean --force` then `npm install` |
| Server won't start | Check `.env` - is DATABASE_URL correct? |
| ngrok URL expires | Run `ngrok http 5000` again, update UptimeRobot |
| Database connection error | Verify `.env` DATABASE_URL is accessible |
| Phone keeps sleeping | Enable "Never sleep" in battery settings |

---

## ✅ Final Checklist

- [ ] Termux + Git installed
- [ ] Repository cloned to ~/kifzldev-backup
- [ ] .env configured with real credentials
- [ ] npm install successful
- [ ] start-server.sh runs without errors
- [ ] ngrok exposed & URL copied
- [ ] UptimeRobot monitoring active
- [ ] health-check.sh returns ✓ ONLINE
- [ ] Phone optimized for 24/7 running
- [ ] Can access server from browser/curl

---

## 🎉 Done!

Your backup server is now:
- ✅ Running 24/7 on Termux (Android)
- ✅ Exposed to internet via ngrok
- ✅ Monitored by UptimeRobot (5 min check)
- ✅ Auto-restarts on crash

**Result**: Even if Replit offline → Backup keeps users online! 🚀

---

**Last Updated**: November 29, 2025
