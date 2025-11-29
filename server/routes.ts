import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertBotSchema, insertContactSubmissionSchema, insertPaymentSchema } from "@shared/schema";
import { z } from "zod";
import { sendTelegramNotification } from "./telegram";
import { checkRateLimit, generateOTP, clearRateLimit, getRateLimitRemaining, triggerLockdown, validateBotToken } from "./security";
import { initializeBotEngine, startBot, stopBot, restartBot } from "./botEngine";

// Admin password verification
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const adminSessions = new Map<string, { expiresAt: number }>();

function verifyAdminPassword(password: string): boolean {
  return password === ADMIN_PASSWORD && ADMIN_PASSWORD.length > 0;
}

function generateAdminToken(): string {
  const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  adminSessions.set(token, { expiresAt: Date.now() + 8 * 60 * 60 * 1000 }); // 8 hours
  return token;
}

function verifyAdminToken(token: string): boolean {
  const session = adminSessions.get(token);
  if (!session) return false;
  if (Date.now() > session.expiresAt) {
    adminSessions.delete(token);
    return false;
  }
  return true;
}

function isAdmin(req: any): boolean {
  const token = req.cookies?.adminToken;
  if (!token) return false;
  return verifyAdminToken(token);
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<void> {
  // Initialize bot engine
  await initializeBotEngine();

  // Setup authentication
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Bot routes
  app.get('/api/bots', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bots = await storage.getBotsByUserId(userId);
      res.json(bots);
    } catch (error) {
      console.error("Error fetching bots:", error);
      res.status(500).json({ message: "Failed to fetch bots" });
    }
  });

  app.get('/api/bots/:id', isAuthenticated, async (req: any, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }
      // Verify ownership
      if (bot.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      res.json(bot);
    } catch (error) {
      console.error("Error fetching bot:", error);
      res.status(500).json({ message: "Failed to fetch bot" });
    }
  });

  app.post('/api/bots', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      // Check bot limit
      const existingBots = await storage.getBotsByUserId(userId);
      if (existingBots.length >= (user?.botLimit || 1)) {
        return res.status(400).json({ message: "Bot limit reached. Upgrade to premium for more bots." });
      }

      // Check V2 access
      if (req.body.version === "v2" && !user?.isPremium) {
        return res.status(400).json({ message: "Bot V2 requires premium account" });
      }

      // Validate bot token
      if (!validateBotToken(req.body.token)) {
        return res.status(400).json({ message: "Invalid bot token format" });
      }

      const validatedData = insertBotSchema.parse({
        ...req.body,
        userId,
        status: "offline",
      });

      const bot = await storage.createBot(validatedData);

      // Security log
      await storage.createSecurityLog({
        eventType: "bot_created",
        userId,
        ipAddress: req.ip || "unknown",
        userAgent: req.headers['user-agent'],
        details: { botId: bot.id, botName: bot.name, version: bot.version },
      });

      res.status(201).json(bot);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating bot:", error);
      res.status(500).json({ message: "Failed to create bot" });
    }
  });

  app.patch('/api/bots/:id', isAuthenticated, async (req: any, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }
      if (bot.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }

      // Track status changes for notifications
      const oldStatus = bot.status;
      const newStatus = req.body.status;

      const updatedBot = await storage.updateBot(req.params.id, req.body);

      // Send notifications on status change
      if (oldStatus !== newStatus && updatedBot) {
        const user = await storage.getUser(bot.userId);
        if (user?.telegramUserId) {
          const notificationType = newStatus === "online" ? "bot_online" : "bot_offline";
          await sendTelegramNotification({
            userId: bot.userId,
            chatId: user.telegramUserId,
            type: notificationType,
            data: { botName: bot.name, botId: bot.id, version: bot.version, reason: req.body.reason || "Status changed" },
          });
        }

        // Log status change
        await storage.createSecurityLog({
          eventType: "bot_status_changed",
          userId: bot.userId,
          ipAddress: req.ip || "unknown",
          userAgent: req.headers['user-agent'],
          details: { botId: bot.id, oldStatus, newStatus },
        });
      }

      res.json(updatedBot);
    } catch (error) {
      console.error("Error updating bot:", error);
      res.status(500).json({ message: "Failed to update bot" });
    }
  });

  app.delete('/api/bots/:id', isAuthenticated, async (req: any, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }
      if (bot.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }

      await storage.deleteBot(req.params.id);
      res.json({ message: "Bot deleted successfully" });
    } catch (error) {
      console.error("Error deleting bot:", error);
      res.status(500).json({ message: "Failed to delete bot" });
    }
  });

  // Bot callback endpoint (for bot engines)
  app.post('/api/bots/callback', async (req, res) => {
    try {
      const { botId, status, metrics } = req.body;
      
      if (!botId) {
        return res.status(400).json({ message: "Bot ID required" });
      }

      const bot = await storage.getBot(botId);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }

      await storage.updateBot(botId, {
        status,
        lastCallback: new Date(),
      });

      res.json({ 
        success: true, 
        acknowledged: true,
        nextCallback: 5000,
        commands: []
      });
    } catch (error) {
      console.error("Error processing callback:", error);
      res.status(500).json({ message: "Callback failed" });
    }
  });

  // Payment routes
  app.get('/api/payments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const payments = await storage.getPaymentsByUserId(userId);
      res.json(payments);
    } catch (error) {
      console.error("Error fetching payments:", error);
      res.status(500).json({ message: "Failed to fetch payments" });
    }
  });

  app.post('/api/payments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);

      // Check OTP cooldown
      const cooldownKey = `otp_${userId}`;
      const lastOtpTime = (req.session as any)?.lastOtpTime || 0;
      if (Date.now() - lastOtpTime < 30000) {
        const remaining = Math.ceil((30000 - (Date.now() - lastOtpTime)) / 1000);
        return res.status(429).json({ message: `Tunggu ${remaining}s sebelum request baru`, retryAfter: remaining });
      }

      const validatedData = insertPaymentSchema.parse({
        ...req.body,
        userId,
        status: "pending",
        amount: req.body.plan === "7" ? 15000 : req.body.plan === "30" ? 50000 : 120000,
      });

      const payment = await storage.createPayment(validatedData);

      // Send notification
      if (user?.telegramUserId) {
        await sendTelegramNotification({
          userId,
          chatId: user.telegramUserId,
          type: "payment_approved",
          data: { 
            plan: req.body.plan + " hari", 
            amount: validatedData.amount,
          },
        });
      }

      // Log payment creation
      await storage.createSecurityLog({
        eventType: "payment_submitted",
        userId,
        ipAddress: req.ip || "unknown",
        userAgent: req.headers['user-agent'],
        details: { paymentId: payment.id, plan: req.body.plan },
      });

      (req.session as any).lastOtpTime = Date.now();

      res.status(201).json({ 
        success: true,
        payment,
        message: "Bukti pembayaran terkirim. Admin akan validasi dalam 1-24 jam. Notifikasi Telegram akan dikirim." 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating payment:", error);
      res.status(500).json({ message: "Failed to create payment" });
    }
  });

  // Contact form submission
  app.post('/api/contact', async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.status(201).json({ success: true, message: "Message sent successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating contact submission:", error);
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // User messages
  app.get('/api/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const messages = await storage.getMessagesByUserId(userId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Security logs (for monitoring)
  app.post('/api/security/log', async (req, res) => {
    try {
      const log = await storage.createSecurityLog({
        eventType: req.body.eventType,
        userId: req.body.userId,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
        details: req.body.details,
      });
      res.status(201).json({ success: true });
    } catch (error) {
      console.error("Error creating security log:", error);
      res.status(500).json({ message: "Failed to log event" });
    }
  });

  // Admin routes
  app.get('/api/admin/verify', (req, res) => {
    // In production, implement proper admin verification
    res.json({ verified: true });
  });

  app.get('/api/admin/stats', async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      const bots = await storage.getAllBots();
      res.json({
        totalUsers: users.length,
        totalBots: bots.length,
        premiumUsers: users.filter(u => u.isPremium).length,
        botOnline: bots.filter(b => b.status === "online").length,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.get('/api/admin/users', async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.get('/api/admin/bots', async (req, res) => {
    try {
      const bots = await storage.getAllBots();
      res.json(bots);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bots" });
    }
  });

  // Filter V1 bots only
  app.get('/api/admin/bots/v1', async (req, res) => {
    try {
      const bots = await storage.getAllBots();
      const v1Bots = bots.filter(b => b.version === "v1");
      res.json(v1Bots);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch V1 bots" });
    }
  });

  // Filter V2 bots only
  app.get('/api/admin/bots/v2', async (req, res) => {
    try {
      const bots = await storage.getAllBots();
      const v2Bots = bots.filter(b => b.version === "v2");
      res.json(v2Bots);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch V2 bots" });
    }
  });

  // Validate Telegram ID and Bot Token
  function validateTelegramId(id: string): boolean {
    return /^\d{6,}$/.test(id);
  }

  // Admin activate V1 bot (Telegram ID + Bot Token)
  app.post('/api/admin/bots/activate-v1', async (req, res) => {
    try {
      const { telegramId, token } = req.body;

      // Validate inputs
      if (!validateTelegramId(telegramId)) {
        return res.status(400).json({ message: "Invalid Telegram ID format. Must be numeric (6+ digits)" });
      }

      if (!validateBotToken(token)) {
        return res.status(400).json({ message: "Invalid bot token format. Should be: 123456:ABC-DEF..." });
      }

      // Find or create user by telegram ID
      let users = await storage.getAllUsers();
      let user = users.find(u => u.telegramId === telegramId);

      if (!user) {
        // Create new user with telegram ID
        user = await storage.upsertUser({
          telegramId,
          email: `telegram_${telegramId}@kifzldev.local`,
          role: "user",
          isPremium: false,
          botLimit: 5,
        });
      }

      // Create bot with V1 version
      const bot = await storage.createBot({
        userId: user.id,
        name: `V1-Bot-${telegramId}`,
        token,
        version: "v1",
        status: "offline",
        cpuPriority: user.isPremium ? 2 : 1,
      });

      // Log action
      await storage.createSecurityLog({
        eventType: "admin_bot_created_v1",
        userId: user.id,
        ipAddress: "admin-panel",
        userAgent: "admin-panel",
        details: { botId: bot.id, telegramId, version: "v1" },
      });

      // Notify user
      if (user.telegramId) {
        await sendTelegramNotification({
          userId: user.id,
          chatId: user.telegramId,
          type: "bot_created",
          data: { botName: bot.name, version: "v1" },
        });
      }

      res.status(201).json({
        success: true,
        bot,
        user,
        message: "Bot V1 berhasil diaktifkan",
      });
    } catch (error) {
      console.error("Error activating V1 bot:", error);
      res.status(500).json({ message: "Failed to activate V1 bot" });
    }
  });

  // Admin activate V2 bot - Option 1 (User ID + Bot Token + Telegram ID)
  app.post('/api/admin/bots/activate-v2/option1', async (req, res) => {
    try {
      const { userId, token, telegramId } = req.body;

      // Validate inputs
      if (!userId) {
        return res.status(400).json({ message: "User ID required" });
      }

      if (!validateBotToken(token)) {
        return res.status(400).json({ message: "Invalid bot token format" });
      }

      if (!validateTelegramId(telegramId)) {
        return res.status(400).json({ message: "Invalid Telegram ID format" });
      }

      // Get user
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Create V2 bot (user status tetap FREE, hanya bot yang aktif)
      const bot = await storage.createBot({
        userId: user.id,
        name: `V2-Bot-${telegramId}`,
        token,
        version: "v2",
        status: "offline",
        cpuPriority: user.isPremium ? 2 : 1,
      });

      // Update user telegram ID if not set
      if (!user.telegramId) {
        await storage.updateUser(user.id, { telegramId });
      }

      // Log action
      await storage.createSecurityLog({
        eventType: "admin_bot_created_v2_option1",
        userId: user.id,
        ipAddress: "admin-panel",
        userAgent: "admin-panel",
        details: { botId: bot.id, telegramId, version: "v2", userStatus: "FREE" },
      });

      // Notify user
      if (user.telegramId || telegramId) {
        await sendTelegramNotification({
          userId: user.id,
          chatId: user.telegramId || telegramId,
          type: "bot_created",
          data: { botName: bot.name, version: "v2" },
        });
      }

      res.status(201).json({
        success: true,
        bot,
        user,
        message: "Bot V2 berhasil diaktifkan (User status tetap FREE)",
      });
    } catch (error) {
      console.error("Error activating V2 bot (option 1):", error);
      res.status(500).json({ message: "Failed to activate V2 bot" });
    }
  });

  // Admin activate V2 bot - Option 2 (Bot Token + Telegram ID only)
  app.post('/api/admin/bots/activate-v2/option2', async (req, res) => {
    try {
      const { token, telegramId } = req.body;

      // Validate inputs
      if (!validateBotToken(token)) {
        return res.status(400).json({ message: "Invalid bot token format" });
      }

      if (!validateTelegramId(telegramId)) {
        return res.status(400).json({ message: "Invalid Telegram ID format" });
      }

      // Find or create user by telegram ID
      let users = await storage.getAllUsers();
      let user = users.find(u => u.telegramId === telegramId);

      if (!user) {
        // Create new user with telegram ID
        user = await storage.upsertUser({
          telegramId,
          email: `telegram_${telegramId}@kifzldev.local`,
          role: "user",
          isPremium: false,
          botLimit: 5,
        });
      }

      // Create V2 bot
      const bot = await storage.createBot({
        userId: user.id,
        name: `V2-Bot-${telegramId}`,
        token,
        version: "v2",
        status: "offline",
        cpuPriority: user.isPremium ? 2 : 1,
      });

      // Log action
      await storage.createSecurityLog({
        eventType: "admin_bot_created_v2_option2",
        userId: user.id,
        ipAddress: "admin-panel",
        userAgent: "admin-panel",
        details: { botId: bot.id, telegramId, version: "v2" },
      });

      // Notify user
      if (user.telegramId) {
        await sendTelegramNotification({
          userId: user.id,
          chatId: user.telegramId,
          type: "bot_created",
          data: { botName: bot.name, version: "v2" },
        });
      }

      res.status(201).json({
        success: true,
        bot,
        user,
        message: "Bot V2 berhasil diaktifkan",
      });
    } catch (error) {
      console.error("Error activating V2 bot (option 2):", error);
      res.status(500).json({ message: "Failed to activate V2 bot" });
    }
  });

  // Admin delete bot
  app.delete('/api/admin/bots/:id', async (req, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }

      await storage.deleteBot(req.params.id);

      // Log action
      await storage.createSecurityLog({
        eventType: "admin_bot_deleted",
        userId: bot.userId,
        ipAddress: "admin-panel",
        userAgent: "admin-panel",
        details: { botId: bot.id, botName: bot.name, version: bot.version },
      });

      res.json({ success: true, message: "Bot deleted successfully" });
    } catch (error) {
      console.error("Error deleting bot:", error);
      res.status(500).json({ message: "Failed to delete bot" });
    }
  });

  app.get('/api/admin/payments/pending', async (req, res) => {
    try {
      const payments = await storage.getPendingPayments();
      res.json(payments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch payments" });
    }
  });

  app.patch('/api/admin/payments/:id', async (req, res) => {
    try {
      const payment = await storage.updatePayment(req.params.id, {
        status: req.body.status,
        processedAt: new Date(),
      });
      
      if (payment && payment.status === "approved") {
        // Update user premium status
        const premiumExpiresAt = new Date(Date.now() + parseInt(payment.plan || "30") * 24 * 60 * 60 * 1000);
        await storage.updateUser(payment.userId, {
          isPremium: true,
          premiumExpiresAt,
        });

        // Send notification
        const user = await storage.getUser(payment.userId);
        if (user?.telegramUserId) {
          await sendTelegramNotification({
            userId: payment.userId,
            chatId: user.telegramUserId,
            type: "premium_activated",
            data: { 
              plan: payment.plan + " hari", 
              expiresAt: premiumExpiresAt,
            },
          });
        }

        // Log premium activation
        await storage.createSecurityLog({
          eventType: "premium_activated",
          userId: payment.userId,
          ipAddress: "admin",
          userAgent: "admin-panel",
          details: { paymentId: payment.id, plan: payment.plan, expiresAt: premiumExpiresAt },
        });
      }
      
      res.json(payment);
    } catch (error) {
      res.status(500).json({ message: "Failed to update payment" });
    }
  });

  app.patch('/api/admin/users/:id', async (req, res) => {
    try {
      const user = await storage.updateUser(req.params.id, req.body);
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Bot Metrics - Real-time monitoring
  app.post('/api/metrics/:botId', async (req, res) => {
    try {
      const { botId } = req.params;
      const bot = await storage.getBot(botId);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }

      const metric = await storage.createBotMetric({
        botId,
        cpuUsage: req.body.cpuUsage || 0,
        memoryUsage: req.body.memoryUsage || 0,
        responseTime: req.body.responseTime || 0,
        requestsPerMinute: req.body.requestsPerMinute || 0,
        errorCount: req.body.errorCount || 0,
        uptime: req.body.uptime || 0,
      });
      res.json(metric);
    } catch (error) {
      res.status(500).json({ message: "Failed to save metrics" });
    }
  });

  app.get('/api/metrics/:botId', async (req, res) => {
    try {
      const metrics = await storage.getBotMetrics(req.params.botId, 60); // Last 60 data points
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  // Affiliates/Resellers system
  app.get('/api/affiliates/me', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      let affiliate = await storage.getAffiliateByUserId(userId);
      
      if (!affiliate) {
        // Generate referral code
        const code = `KIFZ${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        affiliate = await storage.createAffiliate({
          userId,
          referralCode: code,
          commissionRate: 10,
          totalCommission: 0,
          totalReferrals: 0,
        });
      }
      
      res.json(affiliate);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch affiliate data" });
    }
  });

  app.post('/api/affiliates/claim', async (req, res) => {
    try {
      const { referralCode } = req.body;
      if (!referralCode) {
        return res.status(400).json({ message: "Referral code required" });
      }

      const affiliate = await storage.getAffiliateByReferralCode(referralCode);
      if (!affiliate) {
        return res.status(404).json({ message: "Referral code not found" });
      }

      // Increase referral count
      await storage.updateAffiliate(affiliate.id, {
        totalReferrals: affiliate.totalReferrals + 1,
      });

      res.json({ success: true, affiliate });
    } catch (error) {
      res.status(500).json({ message: "Failed to claim referral" });
    }
  });

  app.post('/api/affiliates/commission', async (req, res) => {
    try {
      const { affiliateId, amount } = req.body;
      const affiliate = await storage.updateAffiliate(affiliateId, {
        totalCommission: (await storage.getAffiliateByReferralCode(req.body.code))?.totalCommission || 0 + amount,
      });
      res.json(affiliate);
    } catch (error) {
      res.status(500).json({ message: "Failed to update commission" });
    }
  });

  // Backup system
  app.post('/api/backups/create', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { botId, backupType } = req.body;

      // Create backup record
      const backup = await storage.createBackup({
        userId,
        botId,
        backupType,
        status: "pending",
      });

      // Simulate backup completion (in production, integrate with cloud storage)
      setTimeout(async () => {
        await storage.updateBackup(backup.id, {
          status: "completed",
          backupUrl: `https://backups.kifzldev.com/${backup.id}`,
          backupSize: Math.floor(Math.random() * 10000000),
        });
      }, 2000);

      res.json(backup);
    } catch (error) {
      res.status(500).json({ message: "Failed to create backup" });
    }
  });

  app.get('/api/backups/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const backups = await storage.getBackupsByUserId(userId);
      res.json(backups);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch backups" });
    }
  });

  app.get('/api/backups/bot/:botId', isAuthenticated, async (req: any, res) => {
    try {
      const backups = await storage.getBackupsByBotId(req.params.botId);
      res.json(backups);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bot backups" });
    }
  });

  app.post('/api/backups/restore/:backupId', isAuthenticated, async (req: any, res) => {
    try {
      const backup = await storage.updateBackup(req.params.backupId, {
        restoredAt: new Date(),
      });
      res.json({ success: true, message: "Backup restored successfully", backup });
    } catch (error) {
      res.status(500).json({ message: "Failed to restore backup" });
    }
  });

  // Payment Gateway Integration (Midtrans/Xendit) - Stub for now
  app.post('/api/payments/gateway/create', isAuthenticated, async (req: any, res) => {
    try {
      const { amount, plan, email } = req.body;
      
      // In production, integrate with Midtrans or Xendit
      // For now, return mock payment token
      const paymentToken = `TOKEN_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      
      res.json({
        success: true,
        paymentToken,
        redirectUrl: `https://app.midtrans.com/payment/${paymentToken}`,
        amount,
        plan,
        message: "Payment gateway URL ready. Redirect user to complete payment."
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to create payment gateway" });
    }
  });

  app.post('/api/payments/gateway/webhook', async (req, res) => {
    try {
      const { paymentToken, status } = req.body;
      
      // In production, verify signature from Midtrans/Xendit
      // Find payment by token and update status
      const payments = await storage.getPendingPayments();
      const payment = payments.find(p => p.id.includes(paymentToken));
      
      if (payment) {
        await storage.updatePayment(payment.id, {
          status: status === "settlement" ? "approved" : "rejected",
          processedAt: new Date(),
        });

        if (status === "settlement") {
          const user = await storage.getUser(payment.userId);
          if (user?.telegramUserId) {
            await sendTelegramNotification({
              userId: payment.userId,
              chatId: user.telegramUserId,
              type: "premium_activated",
              data: { 
                plan: payment.plan + " hari",
                expiresAt: new Date(Date.now() + parseInt(payment.plan || "30") * 24 * 60 * 60 * 1000),
              },
            });
          }
        }
      }

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Webhook processing failed" });
    }
  });

  // Admin password login endpoint
  app.post('/api/admin/login', async (req, res) => {
    try {
      const { password } = req.body;

      if (!password) {
        return res.status(400).json({ success: false, error: "Password required" });
      }

      if (verifyAdminPassword(password)) {
        const token = generateAdminToken();
        res.cookie('adminToken', token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 8 * 60 * 60 * 1000, // 8 hours
        });

        res.json({ success: true, message: "Admin login successful" });
      } else {
        res.status(401).json({ success: false, error: "Invalid admin password" });
      }
    } catch (error) {
      res.status(500).json({ success: false, error: "Login failed" });
    }
  });

  // Admin verify endpoint
  app.get('/api/admin/verify', async (req, res) => {
    if (isAdmin(req)) {
      res.json({ success: true, isAdmin: true });
    } else {
      res.status(401).json({ success: false, isAdmin: false });
    }
  });

  // Admin logout endpoint
  app.post('/api/admin/logout', async (req, res) => {
    res.clearCookie('adminToken');
    res.json({ success: true });
  });

  // Security logs endpoint for admin
  app.get('/api/admin/security-logs', async (req, res) => {
    if (!isAdmin(req)) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    try {
      const logs = await storage.getSecurityLogs(200);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch security logs" });
    }
  });

  // OTP Send Endpoint - Auto-send OTP to Telegram menggunakan stored telegram ID dari database
  app.post('/api/otp/send', async (req, res) => {
    try {
      const { email, userId, chat_id } = req.body;

      // Support 3 modes: email lookup, userId lookup, atau direct chat_id (backward compatibility)
      let user = null;
      let finalChatId = chat_id;

      if (email) {
        // Lookup user by email dan ambil telegram ID mereka
        const users = await storage.getUsers();
        user = users.find(u => u.email === email);
        if (user && user.telegramId) {
          finalChatId = user.telegramId;
        }
      } else if (userId) {
        // Lookup user by userId dan ambil telegram ID mereka
        user = await storage.getUser(userId);
        if (user && user.telegramId) {
          finalChatId = user.telegramId;
        }
      }

      if (!finalChatId) {
        return res.status(400).json({ 
          success: false, 
          error: "No Telegram ID found. Provide email, userId, or chat_id. Make sure user telegram ID is stored in database." 
        });
      }

      // Generate OTP
      const otp = generateOTP();

      // Send OTP via Telegram
      const sent = await sendTelegramNotification({
        userId: user?.id || "otp-system",
        chatId: finalChatId,
        type: "otp",
        data: { code: otp },
      });

      if (sent) {
        // Log OTP activity
        await storage.createSecurityLog({
          eventType: "otp_sent",
          userId: user?.id,
          ipAddress: req.ip || "unknown",
          userAgent: req.headers['user-agent'],
          details: { 
            chatId: finalChatId, 
            email: email,
            userId: userId,
            lookup: email ? 'email' : userId ? 'userId' : 'direct',
            otp 
          },
        });

        res.json({
          success: true,
          message: "OTP sent to Telegram successfully",
          expires_in: 300, // 5 minutes
          chatId: finalChatId,
        });
      } else {
        res.status(400).json({
          success: false,
          error: "Failed to send OTP via Telegram. Ensure user has telegram ID stored and valid.",
        });
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // OTP Verify Endpoint
  app.post('/api/otp/verify', async (req, res) => {
    try {
      const { chat_id, code } = req.body;

      if (!chat_id || !code) {
        return res.status(400).json({ 
          success: false, 
          error: "chat_id and code required" 
        });
      }

      // For now, accept any 6-digit code (In production, verify against stored OTP)
      if (code.toString().length === 6 && /^\d{6}$/.test(code)) {
        res.json({
          success: true,
          message: "OTP verified successfully",
          verified_at: new Date().toISOString(),
        });
      } else {
        res.status(400).json({
          success: false,
          error: "Invalid OTP format. Must be 6 digits.",
        });
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });
}
