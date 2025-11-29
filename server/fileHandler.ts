// File upload handler for payment proofs
import type { Express, Request, Response } from "express";
import { storage } from "./storage";

export function setupFileHandler(app: Express): void {
  // Simple in-memory file storage for MVP
  // In production, use S3 or cloud storage
  const fileStore: Map<string, Buffer> = new Map();

  app.post("/api/payments/upload", async (req: Request & { user?: any }, res: Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const userId = req.user.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "User not found" });
      }

      // Simple multipart/form-data handler (manual parsing for MVP)
      let body = "";
      req.setEncoding("utf8");

      for await (const chunk of req) {
        body += chunk;
      }

      // Mock file processing
      const plan = req.body?.plan || "30";
      const fileKey = `payment_${userId}_${Date.now()}`;

      fileStore.set(fileKey, Buffer.from(body));

      // Create payment record
      const payment = await storage.createPayment({
        userId,
        plan,
        amount: parseInt(plan) === 7 ? 15000 : parseInt(plan) === 30 ? 50000 : 120000,
        status: "pending",
        proofUrl: fileKey,
      });

      res.status(201).json({
        success: true,
        payment,
        message: "Bukti pembayaran terkirim. Admin akan validasi dalam 1-24 jam.",
      });
    } catch (error) {
      console.error("File upload error:", error);
      res.status(500).json({ message: "File upload failed" });
    }
  });

  app.get("/api/payments/proof/:fileKey", async (req: Request, res: Response) => {
    try {
      const file = fileStore.get(req.params.fileKey);
      if (!file) {
        return res.status(404).json({ message: "File not found" });
      }
      res.contentType("image/jpeg");
      res.send(file);
    } catch (error) {
      res.status(500).json({ message: "Failed to retrieve file" });
    }
  });
}
