import { Client, GatewayIntentBits, Events } from "discord.js";
import { storage } from "./storage";

// Global bot instance
export let client: Client;

export const botStats = {
  status: "offline",
  uptime: 0,
  serverCount: 0,
  ping: 0,
  startTime: 0,
};

export async function startBot() {
  if (!process.env.DISCORD_TOKEN) {
    console.error("DISCORD_TOKEN is not set!");
    await storage.createLog({
      type: "error",
      message: "DISCORD_TOKEN environment variable is missing. Please add it to Secrets.",
    });
    return;
  }

  client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
  });

  client.once(Events.ClientReady, async (c) => {
    console.log(`Ready! Logged in as ${c.user.tag}`);
    botStats.status = "online";
    botStats.startTime = Date.now();
    botStats.serverCount = c.guilds.cache.size;

    await storage.createLog({
      type: "info",
      message: `Bot started as ${c.user.tag}`,
    });
  });

  client.on(Events.MessageCreate, async (message) => {
    if (message.author.bot) return;

    if (message.content === "!ping") {
      const sent = await message.reply({ content: "Pong!" });
      botStats.ping = sent.createdTimestamp - message.createdTimestamp;
      
      await storage.createLog({
        type: "command",
        message: `User ${message.author.tag} used !ping in ${message.guild?.name}`,
      });
    }
  });

  client.on(Events.Error, async (error) => {
    console.error("Discord Client Error:", error);
    await storage.createLog({
      type: "error",
      message: error.message,
    });
  });

  try {
    await client.login(process.env.DISCORD_TOKEN);
  } catch (error: any) {
    console.error("Failed to login:", error);
    botStats.status = "error";
    await storage.createLog({
      type: "error",
      message: `Login failed: ${error.message}`,
    });
  }
}
