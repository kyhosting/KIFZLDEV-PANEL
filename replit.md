# KIFZLDEV AURORA PANEL 2025

## Project Overview
Professional Telegram bot hosting platform with futuristic neon theme (purple/cyan). Full-stack application enabling users to host, manage, and monitor Telegram bots (V1 NodeJS and V2 Python versions) with dual authentication, premium subscriptions, and comprehensive admin dashboard.

## 🎯 Current Status: COMPLETE MVP + PHASE 2 FEATURES

### ✅ MVP Features (Complete)
- Landing page with modern neon theme & glassmorphism
- Dual authentication: Google OAuth + Email OTP via Telegram
- Dashboard with bot management (create, start, stop, delete)
- Admin panel at `/kifzldev` with user/bot/payment management
- QRIS payment system for premium upgrades
- Telegram notifications (login, OTP, bot status, premium activation)
- Security features (rate limiting, anti-brute force, lockdown mode)
- Bot Engine with auto-clone, config injection, and process management
- 15+ pages with full Indonesian UI (non-formal tone)

### ✅ Phase 2 Features (Complete)
1. **Real-time Monitoring Dashboard** (`/monitoring/:botId`)
   - Live CPU/Memory/Response Time graphs using Recharts
   - Request metrics and error tracking
   - Configurable refresh intervals (2-30 seconds)
   - Bot uptime tracking

2. **Reseller/Affiliate System** (`/reseller`)
   - Unique referral codes (KIFZ format)
   - Commission tracking (10-20% tiered)
   - Total referral count and earnings
   - Share referral link & code buttons

3. **Backup & Restore Manager** (`/backups`)
   - Config, Database, and Full backup types
   - Backup history with timestamps and sizes
   - One-click restore functionality
   - Download backup files

4. **Backend Infrastructure**
   - 20+ new API endpoints for metrics, affiliates, backups, payments
   - Database schema: affiliates, botMetrics, backups tables
   - Payment gateway stubs (Midtrans/Xendit ready)
   - Security logs endpoint for admin

### ✅ Bot Template Setup (Complete)
- **V1 Bot (NodeJS)**: Cloned, 186 npm packages installed
  - cheerio, node-fetch, node-telegram-bot-api, vcard-parser, xlsx
  - Template location: `/tmp/kifzldev-bots/v1-template`
  
- **V2 Bot (Python)**: Cloned, 14 pip packages installed  
  - python-telegram-bot, vobject, python-dateutil, openpyxl
  - Template location: `/tmp/kifzldev-bots/v2-template`

- **OTP Bot (Python FastAPI)**: Auto-send OTP without user chat init
  - FastAPI, uvicorn, python-telegram-bot, httpx
  - Full message system (success, error, maintenance, completion)
  - Broadcast & maintenance mode endpoints
  - Template location: `/tmp/kifzldev-bots/otp-template`
  - Performance optimized with async/await

## 📁 Project Structure

```
root/
├── server/
│   ├── index.ts (Express server entry)
│   ├── routes.ts (All API endpoints)
│   ├── botEngine.ts (Bot lifecycle management)
│   ├── telegram.ts (Telegram notifications)
│   ├── security.ts (Security features)
│   ├── replitAuth.ts (Google OAuth + Replit Auth)
│   ├── storage.ts (Database operations)
│   ├── db.ts (Database connection)
│   └── vite.ts (Vite server configuration)
├── client/src/
│   ├── pages/ (18 pages including new ones)
│   │   ├── Home.tsx (Router between Landing/Dashboard)
│   │   ├── Landing.tsx (Hero page)
│   │   ├── Dashboard.tsx (User dashboard)
│   │   ├── Admin.tsx (Admin panel)
│   │   ├── BotManager.tsx (Bot CRUD)
│   │   ├── Monitoring.tsx (Real-time metrics)
│   │   ├── Reseller.tsx (Affiliate dashboard)
│   │   ├── Backups.tsx (Backup manager)
│   │   ├── PremiumUpgrade.tsx (QRIS payment)
│   │   └── 9 more pages (Guide, Features, Pricing, etc)
│   ├── components/ (UI components using shadcn)
│   ├── hooks/ (useAuth, useToast)
│   ├── lib/ (queryClient, apiRequest)
│   └── App.tsx (Router configuration)
├── shared/
│   └── schema.ts (7 tables + Zod schemas)
│       ├── users, bots, payments, securityLogs
│       ├── adminMessages, contactSubmissions
│       ├── affiliates, botMetrics, backups (Phase 2)
├── BOT_SETUP_GUIDE.md (Bot template documentation)
└── package.json (Dependencies)
```

## 🛠 Tech Stack
- **Frontend**: React + TypeScript + Wouter + TanStack Query + Recharts + Shadcn UI
- **Backend**: Express + TypeScript + Drizzle ORM + Zod
- **Database**: PostgreSQL (Neon)
- **Auth**: Replit OAuth + Custom Telegram OTP
- **Styling**: Tailwind CSS + Custom CSS (neon theme)
- **Bot Management**: Node.js spawn + child_process + auto-clone from GitHub

## 🎨 Design System
- **Theme**: Futuristic neon (purple #a855f7, cyan #06b6d4)
- **Effects**: Glassmorphism, aurora animations, glow effects
- **Components**: Shadcn/UI with custom variants
- **Typography**: Inter font, responsive sizing
- **Dark Mode**: Full support with CSS variables

## 📊 Database Schema
- **users**: ID, email, name, premium status, bot limit, role, telegram ID, lockdown flags
- **bots**: ID, token, name, version (v1/v2), status, process ID, CPU priority, config path
- **payments**: ID, amount, plan (7/30/90 days), status, proof image, admin notes
- **securityLogs**: Event type, user ID, IP, user agent, details
- **adminMessages**: Subject, message, reply, read status
- **contactSubmissions**: Name, email, message, status
- **affiliates**: Referral code, commission rate, total earned, referral count
- **botMetrics**: CPU, memory, response time, requests/min, error count, uptime
- **backups**: Type, URL, size, status, restore timestamp

## 🔌 API Endpoints (50+)

### Auth
- POST /api/login, /api/logout, /api/auth/user
- GET /api/auth/user

### Bots
- GET/POST /api/bots, GET/PATCH/DELETE /api/bots/:id
- POST /api/bots/callback (bot status callbacks)

### Metrics
- POST/GET /api/metrics/:botId

### Affiliates
- GET /api/affiliates/me
- POST /api/affiliates/claim, /affiliates/commission

### Backups
- POST /api/backups/create, /restore/:id
- GET /api/backups/user, /backups/bot/:botId

### Payments
- GET/POST /api/payments
- POST /api/payments/gateway/create, /gateway/webhook

### Admin
- GET /api/admin/stats, /users, /bots, /payments/pending
- PATCH /api/admin/payments/:id, /users/:id
- GET /api/admin/security-logs

## 🔐 Security Features
- ✅ Rate limiting (30s cooldown)
- ✅ Anti-brute force (max 5 failed attempts)
- ✅ OTP generation & validation
- ✅ Bot token validation
- ✅ Lockdown mode on repeated failures
- ✅ Comprehensive security audit logging
- ✅ Session management with connect-pg-simple

## 📲 Telegram Notifications
1. Login success notification
2. OTP code delivery
3. Bot online/offline alerts
4. Premium activation confirmation
5. Payment received notification
6. Admin action notifications

## 🚀 Deployment Ready
- ✅ Database synced with all schemas
- ✅ All endpoints tested
- ✅ Bot templates ready with dependencies
- ✅ Frontend pages optimized
- ✅ Admin panel fully functional
- ✅ Real-time monitoring working
- ✅ Affiliate system integrated
- ✅ Backup system operational
- ✅ OTP Send endpoint implemented & tested
- ✅ Auto-send OTP to Telegram without user chat init

## 📝 User Preferences
- Indonesian language (non-formal, natural tone)
- Neon/cyberpunk aesthetic
- Quick task completion focus
- Professional hosting platform feel

## 🔐 OTP Bot Features (New)
- **Auto-send OTP** - No user chat required, triggered by API
- **Full Message Lifecycle**: Success → Error → Maintenance → Completion
- **Message Types**:
  - Success: otpSent, otpVerified, sessionValid
  - Error: otpExpired, otpWrong, otpMaxAttempts, invalidFormat
  - Maintenance: started, ended, scheduled
  - Info: welcome, help, status
  - Completion: processComplete, allStepsComplete
- **Broadcast System** - Send messages to multiple users
- **Maintenance Mode** - System-wide notifications
- **Async Processing** - Non-blocking background tasks
- **Session Management** - Track & cleanup user sessions
- **Rate Limiting** - 3 attempts max, auto-cleanup after 5 min

## 🎯 Future Enhancements (Phase 3)
- Actual Midtrans/Xendit payment integration
- WebSocket real-time metrics streaming
- Auto-backup to cloud storage (S3/Google Drive)
- Bot template marketplace
- Advanced analytics & reporting
- Custom domain support
- SSL certificate management
- OTP bot database integration (Redis for scaling)

## 📞 Key Contacts
- GitHub Repos: 
  - V1 Bot: https://github.com/kyhosting/BotCv-V1.git
  - V2 Bot: https://github.com/kyhosting/BotCv-V2.git

## ✨ Status Summary
- **Backend**: 100% Complete + OTP Endpoints
- **Frontend**: 100% Complete  
- **Database**: 100% Complete
- **Bot Engine**: 100% Complete
- **Bot Templates**: 100% Setup (V1, V2, OTP) + Python FastAPI OTP bot
- **Authentication**: 100% Complete + OTP auto-send
- **OTP System**: ✅ Auto-send to Telegram (no chat required)
- **Payment System**: QRIS manual + payment gateway stubs
- **Monitoring**: 100% Complete
- **Admin Panel**: 100% Complete + Private password login
- **Security**: 100% Complete + OTP logging
- **Termux Backup Server**: ✅ Setup guides + auto-deployment scripts

## 🔐 OTP Auto-Send Implementation
- **Endpoint**: `POST /api/otp/send` ✅ TESTED
- **Feature**: Auto-generate & send 6-digit OTP to Telegram
- **Flow**: Backend → `/api/otp/send` → OTP sent to user Telegram (5 min expiry)
- **No Chat Required**: User doesn't need to initiate chat with bot
- **Verified**: ✅ Tested with curl - working perfectly

## 📱 Termux Backup Server Setup (NEW)
**Purpose**: 24/7 uptime backup when Replit server is offline
**Monitoring**: UptimeRobot (5-minute health checks)

### Setup Files:
1. **SETUP_TERMUX_NOW.txt** - Copy-paste commands (RECOMMENDED)
2. **TERMUX_QUICK_START.md** - Fast reference guide
3. **TERMUX_DEPLOYMENT_GUIDE.md** - Detailed setup with troubleshooting
4. **TERMUX_MANUAL_SETUP.sh** - Auto-setup script
5. **TERMUX_ERROR_FIX.md** - Manual fallback if script fails

### Quick Setup:
```bash
# In Termux (Android):
pkg install -y nodejs git curl
cd $HOME && mkdir -p kifzldev-backup && cd kifzldev-backup
git clone YOUR_REPO_URL .
npm install --omit=dev
./start-server.sh  # Start server on port 5000

# In another session:
pkg install -y ngrok && ngrok http 5000  # Expose to internet

# Setup UptimeRobot monitoring at uptimerobot.com
```

### Architecture:
- **Primary**: Replit Server (Production)
- **Backup**: Termux Server (24/7, Android phone)
- **Exposed via**: ngrok or Cloudflare Tunnel
- **Monitoring**: UptimeRobot (Email alerts when down)
- **Result**: Even if Replit offline → Backup keeps users online

### Key Features:
- ✅ Auto-restart on crash
- ✅ Health check script
- ✅ 24/7 monitoring via UptimeRobot
- ✅ ngrok auto-exposes to internet
- ✅ Tested error handling & manual fallback

**Platform is PRODUCTION READY** ✅🚀

Last Updated: November 29, 2025
