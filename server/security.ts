// Security utilities
import { storage } from "./storage";

interface RateLimitStore {
  [key: string]: { count: number; resetTime: number };
}

const rateLimits: RateLimitStore = {};

export interface SecurityConfig {
  maxAttempts: number;
  lockoutDuration: number; // ms
  otpCooldown: number; // ms
  sessionTimeout: number; // ms
}

const defaultConfig: SecurityConfig = {
  maxAttempts: 3,
  lockoutDuration: 5 * 60 * 1000, // 5 minutes
  otpCooldown: 30 * 1000, // 30 seconds
  sessionTimeout: 24 * 60 * 60 * 1000, // 24 hours
};

export function checkRateLimit(key: string, limit: SecurityConfig = defaultConfig): boolean {
  const now = Date.now();
  const entry = rateLimits[key];

  if (!entry || entry.resetTime < now) {
    rateLimits[key] = { count: 1, resetTime: now + limit.lockoutDuration };
    return true;
  }

  if (entry.count >= limit.maxAttempts) {
    // User is locked out
    return false;
  }

  entry.count++;
  return true;
}

export async function triggerLockdown(userId: string, reason: string, ip: string): Promise<void> {
  try {
    // Lock user account
    await storage.updateUser(userId, { isLocked: true });

    // Log security event
    await storage.createSecurityLog({
      eventType: "lockdown_triggered",
      userId,
      ipAddress: ip,
      userAgent: "security-system",
      details: { reason },
    });

    // Notify via Telegram would be called from routes
    console.log(`Lockdown triggered for user ${userId}: ${reason}`);
  } catch (error) {
    console.error("Lockdown error:", error);
  }
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function validateBotToken(token: string): boolean {
  // Simple validation - should be 10:XXXXX format for Telegram bots
  return /^\d+:[a-zA-Z0-9_-]+$/.test(token);
}

export function clearRateLimit(key: string): void {
  delete rateLimits[key];
}

export function getRateLimitRemaining(key: string, limit: SecurityConfig = defaultConfig): number {
  const entry = rateLimits[key];
  if (!entry) return limit.maxAttempts;
  if (entry.resetTime < Date.now()) {
    delete rateLimits[key];
    return limit.maxAttempts;
  }
  return Math.max(0, limit.maxAttempts - entry.count);
}
