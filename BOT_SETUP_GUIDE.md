# 🤖 KIFZLDEV Aurora Panel - Bot Setup Guide

## ✅ Bot Templates Setup Complete

Both bot templates have been cloned and are ready for deployment:

### 📍 Location
- **V1 Template (NodeJS)**: `/tmp/kifzldev-bots/v1-template`
- **V2 Template (Python)**: `/tmp/kifzldev-bots/v2-template`

---

## 📦 V1 Bot (NodeJS) Setup

### Repository
- **GitHub**: https://github.com/kyhosting/BotCv-V1.git
- **Version**: 2.1.0

### Dependencies Installed ✓
```
✓ cheerio - Web scraping & HTML parsing
✓ node-fetch - HTTP client for Node.js
✓ node-telegram-bot-api - Official Telegram Bot API wrapper
✓ vcard-parser - VCard file parsing
✓ xlsx - Excel file handling
```

### Total Packages
- **186 packages** installed in node_modules
- **Engine**: Node.js >= 16.0.0

### Files Structure
```
v1-template/
├── index.js (Main bot entry point)
├── package.json (Dependencies)
├── config.js (Bot configuration)
├── commands/ (Command handlers)
├── node_modules/ (All dependencies installed)
└── .env (Bot token & config - auto-injected)
```

---

## 🐍 V2 Bot (Python) Setup

### Repository
- **GitHub**: https://github.com/kyhosting/BotCv-V2.git
- **Type**: Python Telegram Bot

### Dependencies Installed ✓
```
✓ python-telegram-bot (v22.5) - Async Telegram Bot API
✓ vobject (v0.9.9) - VCard/iCalendar objects
✓ python-dateutil (v2.9.0) - Date utilities
✓ openpyxl (v3.1.5) - Excel file handling
```

### Total Packages
- **14 packages** in virtual environment
- **Engine**: Python 3.11

### Files Structure
```
v2-template/
├── main.py (Main bot entry point)
├── requirements.txt (Python dependencies)
├── commands/ (Command handlers)
├── config.json (Bot configuration)
├── venv/ (Python virtual environment - auto-created)
└── sessions.json (Session storage)
```

---

## 🚀 How Bots Are Created

When a user creates a bot via dashboard:

### 1. Bot Cloned from Template
```typescript
cp -r /tmp/kifzldev-bots/v1-template /tmp/kifzldev-bots/[BOT_ID]
// or
cp -r /tmp/kifzldev-bots/v2-template /tmp/kifzldev-bots/[BOT_ID]
```

### 2. Configuration Injected
**V1 Bots** → `.env` file with:
- BOT_TOKEN
- BOT_ID
- OWNER_ID
- PREMIUM_USER status
- CPU priority

**V2 Bots** → `config.json` file with:
- bot_token
- bot_id
- owner_id
- is_premium status
- cpu_priority

### 3. Dependencies Ready
- **V1**: node_modules already present
- **V2**: Python venv created with all requirements

### 4. Bot Started
- **V1**: `node index.js`
- **V2**: `python3 main.py`

---

## 📊 Bot Features

### V1 Bot (NodeJS)
- File conversion (VCF ↔ TXT ↔ XLSX)
- Contact management
- High performance
- Real-time processing
- Great for file-heavy operations

### V2 Bot (Python)
- Same file conversion capabilities
- Async processing
- Better error handling
- Ideal for premium users
- More customizable

---

## 🔧 Configuration Examples

### V1 Bot `.env`
```env
BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
BOT_ID=bot_xyz_001
OWNER_ID=123456789
BOT_VERSION=v1
PREMIUM_USER=false
LOG_PATH=/tmp/kifzldev-bots/bot_xyz_001/logs
CALLBACK_URL=http://localhost:5000/api/bots/callback
CALLBACK_INTERVAL=5000
BOT_LIMIT=5
CPU_PRIORITY=1
```

### V2 Bot `config.json`
```json
{
  "bot_token": "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11",
  "bot_id": "bot_xyz_001",
  "owner_id": "123456789",
  "bot_version": "v2",
  "is_premium": false,
  "log_path": "/tmp/kifzldev-bots/bot_xyz_001/logs",
  "callback_url": "http://localhost:5000/api/bots/callback",
  "callback_interval": 5000,
  "bot_limit": 5,
  "cpu_priority": 1
}
```

---

## 📋 Dependency Checklist

### ✅ V1 Bot (All Installed)
- [x] cheerio (1.0.0-rc.12)
- [x] node-fetch (3.3.2)
- [x] node-telegram-bot-api (0.66.0)
- [x] vcard-parser (1.0.0)
- [x] xlsx (0.18.5)

### ✅ V2 Bot (All Installed)
- [x] python-telegram-bot (22.5)
- [x] vobject (0.9.9)
- [x] python-dateutil (2.9.0.post0)
- [x] openpyxl (3.1.5)
- [x] httpx (HTTP client)
- [x] certifi (SSL certificates)

---

## 🎯 Next Steps

1. **Create a Bot**: Use `/bot-manager` page to create a new bot
2. **Start the Bot**: Click "Start" to launch the process
3. **Monitor**: Check `/monitoring/:botId` for real-time metrics
4. **Manage**: Stop, restart, or delete bots anytime

---

## 🔐 Security Notes

- All bot tokens are encrypted in database
- Configurations are auto-injected (users don't see raw tokens)
- Each bot runs in isolated process
- Callback polling every 5 seconds for status updates
- Premium users get higher CPU priority

---

## 📞 Support

For issues:
- Check bot logs in `/tmp/kifzldev-bots/[BOT_ID]/logs`
- Review metrics in monitoring dashboard
- Check security logs in admin panel at `/kifzldev`

---

**Status**: ✅ **FULLY OPERATIONAL**
- Both templates cloned and ready
- All dependencies installed
- Bot engine integrated with platform
- Auto-setup on bot creation enabled

Last Updated: 2025-11-29
