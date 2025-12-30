import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const botLogs = pgTable("bot_logs", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // 'info', 'error', 'command'
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBotLogSchema = createInsertSchema(botLogs).omit({ 
  id: true, 
  createdAt: true 
});

export type InsertBotLog = z.infer<typeof insertBotLogSchema>;
export type BotLog = typeof botLogs.$inferSelect;

export interface BotStats {
  status: string;
  uptime: number;
  serverCount: number;
  ping: number;
}
