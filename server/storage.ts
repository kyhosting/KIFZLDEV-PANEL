import { 
  users, bots, payments, securityLogs, adminMessages, contactSubmissions, affiliates, botMetrics, backups,
  type User, type UpsertUser, type Bot, type InsertBot, 
  type Payment, type InsertPayment, type SecurityLog, type InsertSecurityLog,
  type AdminMessage, type InsertAdminMessage, type ContactSubmission, type InsertContactSubmission,
  type Affiliate, type InsertAffiliate, type BotMetric, type InsertBotMetric, type Backup, type InsertBackup
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, data: Partial<UpsertUser>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  
  // Bot operations
  getBot(id: string): Promise<Bot | undefined>;
  getBotsByUserId(userId: string): Promise<Bot[]>;
  createBot(bot: InsertBot): Promise<Bot>;
  updateBot(id: string, data: Partial<InsertBot>): Promise<Bot | undefined>;
  deleteBot(id: string): Promise<void>;
  getAllBots(): Promise<Bot[]>;
  
  // Payment operations
  getPayment(id: string): Promise<Payment | undefined>;
  getPaymentsByUserId(userId: string): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, data: Partial<Payment>): Promise<Payment | undefined>;
  getPendingPayments(): Promise<Payment[]>;
  
  // Security log operations
  createSecurityLog(log: InsertSecurityLog): Promise<SecurityLog>;
  getSecurityLogs(limit?: number): Promise<SecurityLog[]>;
  
  // Admin message operations
  createAdminMessage(message: InsertAdminMessage): Promise<AdminMessage>;
  getMessagesByUserId(userId: string): Promise<AdminMessage[]>;
  updateMessage(id: string, data: Partial<AdminMessage>): Promise<AdminMessage | undefined>;
  
  // Contact submission operations
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;

  // Affiliate operations
  getAffiliateByUserId(userId: string): Promise<Affiliate | undefined>;
  createAffiliate(affiliate: InsertAffiliate): Promise<Affiliate>;
  updateAffiliate(id: string, data: Partial<Affiliate>): Promise<Affiliate | undefined>;
  getAffiliateByReferralCode(code: string): Promise<Affiliate | undefined>;

  // Bot metrics operations
  createBotMetric(metric: InsertBotMetric): Promise<BotMetric>;
  getBotMetrics(botId: string, limit?: number): Promise<BotMetric[]>;
  getLatestBotMetric(botId: string): Promise<BotMetric | undefined>;

  // Backup operations
  createBackup(backup: InsertBackup): Promise<Backup>;
  getBackupsByUserId(userId: string): Promise<Backup[]>;
  getBackupsByBotId(botId: string): Promise<Backup[]>;
  updateBackup(id: string, data: Partial<Backup>): Promise<Backup | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUser(id: string, data: Partial<UpsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  // Bot operations
  async getBot(id: string): Promise<Bot | undefined> {
    const [bot] = await db.select().from(bots).where(eq(bots.id, id));
    return bot;
  }

  async getBotsByUserId(userId: string): Promise<Bot[]> {
    return await db.select().from(bots).where(eq(bots.userId, userId)).orderBy(desc(bots.createdAt));
  }

  async createBot(bot: InsertBot): Promise<Bot> {
    const [newBot] = await db.insert(bots).values(bot).returning();
    return newBot;
  }

  async updateBot(id: string, data: Partial<InsertBot>): Promise<Bot | undefined> {
    const [bot] = await db
      .update(bots)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(bots.id, id))
      .returning();
    return bot;
  }

  async deleteBot(id: string): Promise<void> {
    await db.delete(bots).where(eq(bots.id, id));
  }

  async getAllBots(): Promise<Bot[]> {
    return await db.select().from(bots).orderBy(desc(bots.createdAt));
  }

  // Payment operations
  async getPayment(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment;
  }

  async getPaymentsByUserId(userId: string): Promise<Payment[]> {
    return await db.select().from(payments).where(eq(payments.userId, userId)).orderBy(desc(payments.createdAt));
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [newPayment] = await db.insert(payments).values(payment).returning();
    return newPayment;
  }

  async updatePayment(id: string, data: Partial<Payment>): Promise<Payment | undefined> {
    const [payment] = await db
      .update(payments)
      .set(data)
      .where(eq(payments.id, id))
      .returning();
    return payment;
  }

  async getPendingPayments(): Promise<Payment[]> {
    return await db.select().from(payments).where(eq(payments.status, "pending")).orderBy(desc(payments.createdAt));
  }

  // Security log operations
  async createSecurityLog(log: InsertSecurityLog): Promise<SecurityLog> {
    const [newLog] = await db.insert(securityLogs).values(log).returning();
    return newLog;
  }

  async getSecurityLogs(limit: number = 100): Promise<SecurityLog[]> {
    return await db.select().from(securityLogs).orderBy(desc(securityLogs.createdAt)).limit(limit);
  }

  // Admin message operations
  async createAdminMessage(message: InsertAdminMessage): Promise<AdminMessage> {
    const [newMessage] = await db.insert(adminMessages).values(message).returning();
    return newMessage;
  }

  async getMessagesByUserId(userId: string): Promise<AdminMessage[]> {
    return await db.select().from(adminMessages).where(eq(adminMessages.userId, userId)).orderBy(desc(adminMessages.createdAt));
  }

  async updateMessage(id: string, data: Partial<AdminMessage>): Promise<AdminMessage | undefined> {
    const [message] = await db
      .update(adminMessages)
      .set(data)
      .where(eq(adminMessages.id, id))
      .returning();
    return message;
  }

  // Contact submission operations
  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [newSubmission] = await db.insert(contactSubmissions).values(submission).returning();
    return newSubmission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
  }

  // Affiliate operations
  async getAffiliateByUserId(userId: string): Promise<Affiliate | undefined> {
    const [affiliate] = await db.select().from(affiliates).where(eq(affiliates.userId, userId));
    return affiliate;
  }

  async createAffiliate(affiliate: InsertAffiliate): Promise<Affiliate> {
    const [newAffiliate] = await db.insert(affiliates).values(affiliate).returning();
    return newAffiliate;
  }

  async updateAffiliate(id: string, data: Partial<Affiliate>): Promise<Affiliate | undefined> {
    const [affiliate] = await db
      .update(affiliates)
      .set(data)
      .where(eq(affiliates.id, id))
      .returning();
    return affiliate;
  }

  async getAffiliateByReferralCode(code: string): Promise<Affiliate | undefined> {
    const [affiliate] = await db.select().from(affiliates).where(eq(affiliates.referralCode, code));
    return affiliate;
  }

  // Bot metrics operations
  async createBotMetric(metric: InsertBotMetric): Promise<BotMetric> {
    const [newMetric] = await db.insert(botMetrics).values(metric).returning();
    return newMetric;
  }

  async getBotMetrics(botId: string, limit: number = 100): Promise<BotMetric[]> {
    return await db.select().from(botMetrics).where(eq(botMetrics.botId, botId)).orderBy(desc(botMetrics.timestamp)).limit(limit);
  }

  async getLatestBotMetric(botId: string): Promise<BotMetric | undefined> {
    const [metric] = await db.select().from(botMetrics).where(eq(botMetrics.botId, botId)).orderBy(desc(botMetrics.timestamp)).limit(1);
    return metric;
  }

  // Backup operations
  async createBackup(backup: InsertBackup): Promise<Backup> {
    const [newBackup] = await db.insert(backups).values(backup).returning();
    return newBackup;
  }

  async getBackupsByUserId(userId: string): Promise<Backup[]> {
    return await db.select().from(backups).where(eq(backups.userId, userId)).orderBy(desc(backups.createdAt));
  }

  async getBackupsByBotId(botId: string): Promise<Backup[]> {
    return await db.select().from(backups).where(eq(backups.botId, botId)).orderBy(desc(backups.createdAt));
  }

  async updateBackup(id: string, data: Partial<Backup>): Promise<Backup | undefined> {
    const [backup] = await db
      .update(backups)
      .set(data)
      .where(eq(backups.id, id))
      .returning();
    return backup;
  }
}

export const storage = new DatabaseStorage();
