import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { startBot, botStats } from "./bot";
import { insertBotLogSchema } from "@shared/schema";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Start the Discord Bot
  startBot().catch(console.error);

  // API Routes
  app.get(api.stats.get.path, (_req, res) => {
    const uptime = botStats.startTime ? Date.now() - botStats.startTime : 0;
    res.json({
      status: botStats.status,
      uptime,
      serverCount: botStats.serverCount,
      ping: botStats.ping,
    });
  });

  app.get(api.logs.list.path, async (_req, res) => {
    const logs = await storage.getLogs();
    res.json(logs);
  });

  app.post(api.logs.create.path, async (req, res) => {
    try {
      const logData = insertBotLogSchema.parse(req.body);
      const log = await storage.createLog(logData);
      res.status(201).json(log);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json(error.errors);
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  return httpServer;
}
