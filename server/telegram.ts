// Telegram notification service
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "mock-token";
const TELEGRAM_API = "https://api.telegram.org";

export interface TelegramNotification {
  userId: string;
  chatId?: string;
  type: "login" | "otp" | "bot_online" | "bot_offline" | "premium_activated" | "payment_approved" | "security_alert";
  data: Record<string, any>;
}

export async function sendTelegramNotification(notification: TelegramNotification): Promise<boolean> {
  try {
    if (!notification.chatId) return false;

    let message = "";
    switch (notification.type) {
      case "login":
        message = `✅ Login Sukses\n\nAkun Anda berhasil login di KIFZLDEV Aurora Panel.\n⏰ Waktu: ${new Date().toLocaleString("id-ID")}`;
        break;
      case "otp":
        message = `🔐 Kode OTP Kamu\n\nKode: <code>${notification.data.code}</code>\n⏰ Berlaku 5 menit`;
        break;
      case "bot_online":
        message = `🟢 Bot Online\n\nBot "${notification.data.botName}" (${notification.data.version}) sekarang online!\n🆔 ID: <code>${notification.data.botId}</code>`;
        break;
      case "bot_offline":
        message = `🔴 Bot Offline\n\nBot "${notification.data.botName}" offline. Status: ${notification.data.reason}\n⏰ Waktu: ${new Date().toLocaleString("id-ID")}`;
        break;
      case "premium_activated":
        message = `👑 Premium Aktif\n\nSelamat! Akun premium Anda diaktifkan.\n📦 Paket: ${notification.data.plan}\n⏰ Expires: ${new Date(notification.data.expiresAt).toLocaleDateString("id-ID")}`;
        break;
      case "payment_approved":
        message = `✅ Pembayaran Tervalidasi\n\nPembayaran Anda sebesar Rp ${notification.data.amount?.toLocaleString()} telah divalidasi oleh admin.\n👑 Premium: ${notification.data.plan}`;
        break;
      case "security_alert":
        message = `⚠️ Alert Keamanan\n\n${notification.data.message}\n📍 IP: ${notification.data.ip}\n⏰ Waktu: ${new Date().toLocaleString("id-ID")}`;
        break;
    }

    const response = await fetch(`${TELEGRAM_API}/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: notification.chatId,
        text: message,
        parse_mode: "HTML",
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("Telegram notification error:", error);
    return false;
  }
}

export async function getTelegramChatId(telegramUserId: string): Promise<string | null> {
  // In production, implement proper Telegram user linking
  // For now, return mock chat ID
  if (telegramUserId && telegramUserId !== "0") {
    return telegramUserId;
  }
  return null;
}
