import { db } from "./db";
import { botLogs, type InsertBotLog, type BotLog } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getLogs(): Promise<BotLog[]>;
  createLog(log: InsertBotLog): Promise<BotLog>;
}

export class DatabaseStorage implements IStorage {
  async getLogs(): Promise<BotLog[]> {
    return await db.select().from(botLogs).orderBy(desc(botLogs.createdAt)).limit(50);
  }

  async createLog(insertLog: InsertBotLog): Promise<BotLog> {
    const [log] = await db.insert(botLogs).values(insertLog).returning();
    return log;
  }
}

export const storage = new DatabaseStorage();
