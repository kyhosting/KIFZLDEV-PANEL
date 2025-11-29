// Bot Engine Manager - handles V1 (NodeJS) and V2 (Python) bot lifecycle
import { execSync, spawn } from "child_process";
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { join } from "path";
import { storage } from "./storage";
import { sendTelegramNotification } from "./telegram";

const BOTS_DIR = "/tmp/kifzldev-bots";
const CALLBACK_INTERVAL = 5000; // 5 seconds

interface BotProcessInfo {
  botId: string;
  processId: number | null;
  version: "v1" | "v2";
  status: "running" | "stopped" | "error";
}

const runningBots: Map<string, BotProcessInfo> = new Map();

export async function initializeBotEngine(): Promise<void> {
  try {
    if (!existsSync(BOTS_DIR)) {
      mkdirSync(BOTS_DIR, { recursive: true });
    }
    console.log("Bot Engine initialized at", BOTS_DIR);
  } catch (error) {
    console.error("Failed to initialize bot engine:", error);
  }
}

async function cloneRepo(botId: string, version: "v1" | "v2"): Promise<string> {
  const repoUrl = 
    version === "v1" 
      ? "https://github.com/kyhosting/BotCv-V1.git"
      : "https://github.com/kyhosting/BotCv-V2.git";
  
  const botDir = join(BOTS_DIR, botId);
  
  try {
    if (existsSync(botDir)) {
      // Already cloned, update it
      execSync(`cd ${botDir} && git pull`, { stdio: "pipe" });
    } else {
      mkdirSync(botDir, { recursive: true });
      execSync(`git clone ${repoUrl} ${botDir}`, { stdio: "pipe" });
    }
    return botDir;
  } catch (error) {
    console.error(`Failed to clone repo for bot ${botId}:`, error);
    throw new Error(`Repository clone failed: ${error}`);
  }
}

function injectConfigV1(botDir: string, botId: string, token: string, userId: string, isPremium: boolean): void {
  const configPath = join(botDir, ".env");
  const config = `
# Bot Configuration - Auto-generated
BOT_TOKEN=${token}
BOT_ID=${botId}
OWNER_ID=${userId}
BOT_VERSION=v1
PREMIUM_USER=${isPremium ? "true" : "false"}
LOG_PATH=${join(botDir, "logs")}
CALLBACK_URL=http://localhost:5000/api/bots/callback
CALLBACK_INTERVAL=5000
BOT_LIMIT=${isPremium ? "unlimited" : "5"}
`;
  
  writeFileSync(configPath, config.trim());
  console.log(`Config injected for V1 bot ${botId}`);
}

function injectConfigV2(botDir: string, botId: string, token: string, userId: string, isPremium: boolean): void {
  const configPath = join(botDir, "config.json");
  const config = {
    bot_token: token,
    bot_id: botId,
    owner_id: userId,
    bot_version: "v2",
    is_premium: isPremium,
    log_path: join(botDir, "logs"),
    callback_url: "http://localhost:5000/api/bots/callback",
    callback_interval: 5000,
    bot_limit: isPremium ? "unlimited" : "5",
    cpu_priority: isPremium ? 2 : 1,
  };
  
  writeFileSync(configPath, JSON.stringify(config, null, 2));
  console.log(`Config injected for V2 bot ${botId}`);
}

async function setupV1Bot(botDir: string): Promise<void> {
  try {
    // Check if node_modules exists, if not install
    const nodeModulesPath = join(botDir, "node_modules");
    if (!existsSync(nodeModulesPath)) {
      console.log("Installing dependencies for V1 bot...");
      execSync(`cd ${botDir} && npm install`, { stdio: "pipe" });
    }
  } catch (error) {
    console.error("Failed to setup V1 bot:", error);
    throw error;
  }
}

async function setupV2Bot(botDir: string): Promise<void> {
  try {
    // Create virtual environment
    const venvPath = join(botDir, "venv");
    if (!existsSync(venvPath)) {
      console.log("Creating Python virtual environment for V2 bot...");
      execSync(`cd ${botDir} && python3 -m venv venv`, { stdio: "pipe" });
    }

    // Install requirements
    const requirementsPath = join(botDir, "requirements.txt");
    if (existsSync(requirementsPath)) {
      console.log("Installing Python requirements for V2 bot...");
      execSync(`cd ${botDir} && . venv/bin/activate && pip install -r requirements.txt`, { stdio: "pipe" });
    }
  } catch (error) {
    console.error("Failed to setup V2 bot:", error);
    throw error;
  }
}

export async function startBot(botId: string): Promise<boolean> {
  try {
    const bot = await storage.getBot(botId);
    if (!bot) throw new Error("Bot not found");

    const user = await storage.getUser(bot.userId);
    if (!user) throw new Error("User not found");

    // Clone and setup repository
    const botDir = await cloneRepo(botId, bot.version as "v1" | "v2");

    // Inject configuration
    if (bot.version === "v1") {
      injectConfigV1(botDir, botId, bot.token, bot.userId, user.isPremium);
      await setupV1Bot(botDir);
    } else {
      injectConfigV2(botDir, botId, bot.token, bot.userId, user.isPremium);
      await setupV2Bot(botDir);
    }

    // Start bot process
    const proc = await startBotProcess(botId, botDir, bot.version as "v1" | "v2");
    
    if (proc) {
      // Update bot status
      await storage.updateBot(botId, {
        status: "online",
        configPath: botDir,
        logPath: join(botDir, "logs"),
        processId: proc.pid,
      });

      // Send notification
      if (user.telegramUserId) {
        await sendTelegramNotification({
          userId: user.id,
          chatId: user.telegramUserId,
          type: "bot_online",
          data: { botName: bot.name, botId, version: bot.version },
        });
      }

      // Start callback poller
      pollBotCallback(botId);
      
      return true;
    }
    
    throw new Error("Failed to start process");
  } catch (error) {
    console.error(`Error starting bot ${botId}:`, error);
    
    // Update bot with error
    await storage.updateBot(botId, {
      status: "error",
      errorMessage: String(error),
    });

    return false;
  }
}

async function startBotProcess(botId: string, botDir: string, version: "v1" | "v2"): Promise<any | null> {
  try {
    let proc: any;

    if (version === "v1") {
      // Start NodeJS bot
      proc = spawn("npm", ["start"], {
        cwd: botDir,
        detached: true,
        stdio: "pipe",
      });
    } else {
      // Start Python bot
      proc = spawn("python3", ["main.py"], {
        cwd: botDir,
        detached: true,
        stdio: "pipe",
        env: { ...process.env, PYTHONUNBUFFERED: "1" },
      });
    }

    if (proc && proc.pid) {
      runningBots.set(botId, {
        botId,
        processId: proc.pid,
        version,
        status: "running",
      });
      
      console.log(`Bot ${botId} started with PID ${proc.pid}`);
      return proc;
    }

    return null;
  } catch (error) {
    console.error(`Failed to start bot process for ${botId}:`, error);
    return null;
  }
}

export async function stopBot(botId: string): Promise<boolean> {
  try {
    const botInfo = runningBots.get(botId);
    const bot = await storage.getBot(botId);
    const user = await storage.getUser(bot?.userId || "");

    if (botInfo?.processId) {
      try {
        process.kill(-botInfo.processId); // Kill process group
      } catch (e) {
        console.error(`Could not kill process ${botInfo.processId}:`, e);
      }
    }

    runningBots.delete(botId);

    // Update bot status
    await storage.updateBot(botId, {
      status: "offline",
      processId: null,
    });

    // Send notification
    if (bot && user?.telegramUserId) {
      await sendTelegramNotification({
        userId: user.id,
        chatId: user.telegramUserId,
        type: "bot_offline",
        data: { botName: bot.name, botId, reason: "User stopped" },
      });
    }

    return true;
  } catch (error) {
    console.error(`Error stopping bot ${botId}:`, error);
    return false;
  }
}

function pollBotCallback(botId: string): void {
  const interval = setInterval(async () => {
    try {
      const botInfo = runningBots.get(botId);
      if (!botInfo || botInfo.status !== "running") {
        clearInterval(interval);
        return;
      }

      const bot = await storage.getBot(botId);
      if (!bot) {
        clearInterval(interval);
        return;
      }

      // Update last callback
      await storage.updateBot(botId, {
        lastCallback: new Date(),
      });

      // Check if process is still alive
      if (botInfo.processId) {
        try {
          process.kill(botInfo.processId, 0); // Signal 0 checks if process exists
        } catch (e) {
          // Process dead
          botInfo.status = "stopped";
          await storage.updateBot(botId, {
            status: "error",
            errorMessage: "Process died unexpectedly",
          });
          clearInterval(interval);
        }
      }
    } catch (error) {
      console.error(`Callback poll error for bot ${botId}:`, error);
    }
  }, CALLBACK_INTERVAL);
}

export function getBotStatus(botId: string): BotProcessInfo | undefined {
  return runningBots.get(botId);
}

export function getAllRunningBots(): BotProcessInfo[] {
  return Array.from(runningBots.values());
}

export async function restartBot(botId: string): Promise<boolean> {
  await stopBot(botId);
  // Small delay before restart
  await new Promise(resolve => setTimeout(resolve, 1000));
  return startBot(botId);
}
