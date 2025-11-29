import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
visibleId: varchar("visible_id").unique(), // KIFZUSR-XXXXXX format
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  telegramId: varchar("telegram_id"),
  role: varchar("role").default("user"), // user, admin
  isPremium: boolean("is_premium").default(false),
  premiumExpiresAt: timestamp("premium_expires_at"),
  premiumPlan: varchar("premium_plan"), // 7day, 30day, 90day
  botLimit: integer("bot_limit").default(1),
  isLocked: boolean("is_locked").default(false),
  lockReason: varchar("lock_reason"),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Bots table
export const bots = pgTable("bots", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  name: varchar("name").notNull(),
  token: text("token").notNull(),
  version: varchar("version").notNull(), // v1, v2
  status: varchar("status").default("offline"), // online, offline, error, starting
  lastCallback: timestamp("last_callback"),
  cpuPriority: integer("cpu_priority").default(1),
  configPath: varchar("config_path"),
  logPath: varchar("log_path"),
  processId: integer("process_id"),
  errorMessage: text("error_message"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Payments/QRIS table
export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  plan: varchar("plan").notNull(), // 7day, 30day, 90day
  amount: integer("amount").notNull(),
  proofImageUrl: text("proof_image_url"),
  status: varchar("status").default("pending"), // pending, approved, rejected
  adminNote: text("admin_note"),
  processedBy: varchar("processed_by"),
  processedAt: timestamp("processed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Security logs table
export const securityLogs = pgTable("security_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  eventType: varchar("event_type").notNull(), // login_success, login_failed, brute_force, file_tamper, lockdown
  ipAddress: varchar("ip_address"),
  userAgent: text("user_agent"),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin messages table
export const adminMessages = pgTable("admin_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  subject: varchar("subject").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  adminReply: text("admin_reply"),
  repliedAt: timestamp("replied_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Contact form submissions
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  email: varchar("email").notNull(),
  message: text("message").notNull(),
  status: varchar("status").default("new"), // new, read, replied
  createdAt: timestamp("created_at").defaultNow(),
});

// Affiliates/Resellers table
export const affiliates = pgTable("affiliates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  referralCode: varchar("referral_code").notNull().unique(),
  commissionRate: integer("commission_rate").default(10), // percentage
  totalCommission: integer("total_commission").default(0),
  totalReferrals: integer("total_referrals").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Bot metrics for real-time monitoring
export const botMetrics = pgTable("bot_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  botId: varchar("bot_id").notNull().references(() => bots.id),
  cpuUsage: integer("cpu_usage").default(0), // percentage
  memoryUsage: integer("memory_usage").default(0), // MB
  responseTime: integer("response_time").default(0), // ms
  requestsPerMinute: integer("requests_per_minute").default(0),
  errorCount: integer("error_count").default(0),
  uptime: integer("uptime").default(0), // seconds
  timestamp: timestamp("timestamp").defaultNow(),
});

// Backup configurations
export const backups = pgTable("backups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  botId: varchar("bot_id").references(() => bots.id),
  backupType: varchar("backup_type"), // config, database, full
  backupUrl: text("backup_url"),
  backupSize: integer("backup_size"), // bytes
  status: varchar("status").default("pending"), // pending, completed, failed
  restoredAt: timestamp("restored_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  bots: many(bots),
  payments: many(payments),
  messages: many(adminMessages),
  affiliates: many(affiliates),
  backups: many(backups),
}));

export const botsRelations = relations(bots, ({ one }) => ({
  user: one(users, {
    fields: [bots.userId],
    references: [users.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  user: one(users, {
    fields: [payments.userId],
    references: [users.id],
  }),
}));

export const adminMessagesRelations = relations(adminMessages, ({ one }) => ({
  user: one(users, {
    fields: [adminMessages.userId],
    references: [users.id],
  }),
}));

export const affiliatesRelations = relations(affiliates, ({ one }) => ({
  user: one(users, {
    fields: [affiliates.userId],
    references: [users.id],
  }),
}));

export const botMetricsRelations = relations(botMetrics, ({ one }) => ({
  bot: one(bots, {
    fields: [botMetrics.botId],
    references: [bots.id],
  }),
}));

export const backupsRelations = relations(backups, ({ one }) => ({
  user: one(users, {
    fields: [backups.userId],
    references: [users.id],
  }),
  bot: one(bots, {
    fields: [backups.botId],
    references: [bots.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertBotSchema = createInsertSchema(bots).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export const insertSecurityLogSchema = createInsertSchema(securityLogs).omit({
  id: true,
  createdAt: true,
});

export const insertAdminMessageSchema = createInsertSchema(adminMessages).omit({
  id: true,
  createdAt: true,
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});

export const insertAffiliateSchema = createInsertSchema(affiliates).omit({
  id: true,
  createdAt: true,
});

export const insertBotMetricsSchema = createInsertSchema(botMetrics).omit({
  id: true,
  timestamp: true,
});

export const insertBackupSchema = createInsertSchema(backups).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Bot = typeof bots.$inferSelect;
export type InsertBot = z.infer<typeof insertBotSchema>;

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;

export type SecurityLog = typeof securityLogs.$inferSelect;
export type InsertSecurityLog = z.infer<typeof insertSecurityLogSchema>;

export type AdminMessage = typeof adminMessages.$inferSelect;
export type InsertAdminMessage = z.infer<typeof insertAdminMessageSchema>;

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;

export type Affiliate = typeof affiliates.$inferSelect;
export type InsertAffiliate = z.infer<typeof insertAffiliateSchema>;

export type BotMetric = typeof botMetrics.$inferSelect;
export type InsertBotMetric = z.infer<typeof insertBotMetricsSchema>;

export type Backup = typeof backups.$inferSelect;
export type InsertBackup = z.infer<typeof insertBackupSchema>;
